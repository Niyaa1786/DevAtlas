import axios from 'axios'
import { z } from 'zod'
import {
  PostListSchema,
  TodoListSchema,
  UserListSchema,
  type PlaygroundResource,
} from '@/schemas/playground'

export const playgroundApi = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    Accept: 'application/json',
  },
})

export interface ValidationIssue {
  path: string
  message: string
  code: string
}

export interface PlaygroundResult {
  resource: PlaygroundResource
  requestUrl: string
  status: number
  durationMs: number
  rawData: unknown
  valid: boolean
  issues: ValidationIssue[]
  parsedCount: number
}

const schemaMap: Record<PlaygroundResource, z.ZodType<unknown[]>> = {
  users: UserListSchema,
  posts: PostListSchema,
  todos: TodoListSchema,
}

export async function fetchPlaygroundData(options: {
  resource: PlaygroundResource
  limit: number
  userId?: number
  simulateInvalid: boolean
  signal?: AbortSignal
}): Promise<PlaygroundResult> {
  const { resource, limit, userId, simulateInvalid, signal } = options
  const params: Record<string, number> = { _limit: limit }
  if (userId && userId > 0) {
    params.userId = userId
  }

  const startedAt = performance.now()
  const response = await playgroundApi.get<unknown>(`/${resource}`, {
    params,
    signal,
  })
  const durationMs = Math.round(performance.now() - startedAt)

  const queryString = new URLSearchParams(
    Object.entries(params).map(([k, v]) => [k, String(v)]),
  ).toString()
  const requestUrl = `${playgroundApi.defaults.baseURL}/${resource}?${queryString}`

  // Khi người học bật chế độ giả lập dữ liệu sai, cố tình biến đổi phần tử đầu tiên
  // để minh hoạ cách Zod phát hiện lỗi runtime.
  let payload: unknown = response.data
  if (simulateInvalid && Array.isArray(payload) && payload.length > 0) {
    const first = { ...(payload[0] as Record<string, unknown>) }
    if (resource === 'users') {
      first.email = 'khong-phai-email-hop-le'
      first.id = -1
    } else if (resource === 'posts') {
      first.title = ''
      first.userId = 'sai-kieu'
    } else {
      first.completed = 'yes'
    }
    payload = [first, ...payload.slice(1)]
  }

  const schema = schemaMap[resource]
  const parsed = schema.safeParse(payload)

  if (!parsed.success) {
    const issues: ValidationIssue[] = parsed.error.issues.map((issue) => ({
      path: issue.path.join('.') || '(root)',
      message: issue.message,
      code: issue.code,
    }))
    return {
      resource,
      requestUrl,
      status: response.status,
      durationMs,
      rawData: payload,
      valid: false,
      issues,
      parsedCount: 0,
    }
  }

  return {
    resource,
    requestUrl,
    status: response.status,
    durationMs,
    rawData: payload,
    valid: true,
    issues: [],
    parsedCount: parsed.data.length,
  }
}

export function formatApiError(err: unknown): string {
  if (axios.isCancel(err)) {
    return 'Request đã được huỷ.'
  }
  if (axios.isAxiosError(err)) {
    if (err.code === 'ECONNABORTED') {
      return 'Quá thời gian chờ (timeout 10 giây).'
    }
    if (err.response) {
      return `Máy chủ trả lỗi HTTP ${err.response.status}.`
    }
    return 'Không thể kết nối tới JSONPlaceholder. Kiểm tra kết nối mạng.'
  }
  if (err instanceof Error) {
    return err.message
  }
  return 'Đã xảy ra lỗi không xác định.'
}
