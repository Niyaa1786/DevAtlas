<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import axios from 'axios'
import {
  AlertCircle,
  CheckCircle2,
  FlaskConical,
  Loader2,
  Play,
  ShieldAlert,
  Square,
} from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import CodeBlock from '@/components/CodeBlock.vue'
import {
  fetchPlaygroundData,
  formatApiError,
  type PlaygroundResult,
} from '@/api/playgroundApi'
import type { PlaygroundResource, Post, Todo, User } from '@/schemas/playground'

const resources: { id: PlaygroundResource; label: string; desc: string }[] = [
  { id: 'users', label: 'Users', desc: 'Danh sách người dùng' },
  { id: 'posts', label: 'Posts', desc: 'Bài viết' },
  { id: 'todos', label: 'Todos', desc: 'Việc cần làm' },
]

const selectedResource = ref<PlaygroundResource>('users')
const limit = ref<number>(5)
const userIdFilter = ref<string>('')
const simulateInvalid = ref(false)

const isLoading = ref(false)
const errorMessage = ref<string | null>(null)
const result = ref<PlaygroundResult | null>(null)
let activeController: AbortController | null = null

const schemaSnippets: Record<PlaygroundResource, string> = {
  users: `const UserSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  username: z.string().min(1),
  email: z.email(),
})`,
  posts: `const PostSchema = z.object({
  id: z.number().int().positive(),
  userId: z.number().int().positive(),
  title: z.string().min(1),
  body: z.string().min(1),
})`,
  todos: `const TodoSchema = z.object({
  id: z.number().int().positive(),
  userId: z.number().int().positive(),
  title: z.string().min(1),
  completed: z.boolean(),
})`,
}

const rawJsonText = computed(() =>
  result.value ? JSON.stringify(result.value.rawData, null, 2) : '',
)

const userRows = computed(() =>
  result.value?.resource === 'users' && result.value.valid
    ? (result.value.rawData as User[])
    : [],
)
const postRows = computed(() =>
  result.value?.resource === 'posts' && result.value.valid
    ? (result.value.rawData as Post[])
    : [],
)
const todoRows = computed(() =>
  result.value?.resource === 'todos' && result.value.valid
    ? (result.value.rawData as Todo[])
    : [],
)

async function runRequest() {
  activeController?.abort()
  const controller = new AbortController()
  activeController = controller

  isLoading.value = true
  errorMessage.value = null

  const parsedUserId = Number(userIdFilter.value)
  const validUserId =
    selectedResource.value !== 'users' && Number.isInteger(parsedUserId) && parsedUserId > 0
      ? parsedUserId
      : undefined

  try {
    result.value = await fetchPlaygroundData({
      resource: selectedResource.value,
      limit: Math.min(Math.max(limit.value, 1), 15),
      userId: validUserId,
      simulateInvalid: simulateInvalid.value,
      signal: controller.signal,
    })
  } catch (err) {
    if (!axios.isCancel(err)) {
      result.value = null
    }
    errorMessage.value = formatApiError(err)
  } finally {
    if (activeController === controller) {
      activeController = null
      isLoading.value = false
    }
  }
}

function cancelRequest() {
  activeController?.abort()
}

onUnmounted(() => {
  activeController?.abort()
})
</script>

<template>
  <div class="mx-auto max-w-[960px] px-4 py-10 sm:px-6">
    <header class="space-y-2 border-b pb-6">
      <p class="text-xs font-semibold uppercase tracking-[0.06em] text-brand">Thử nghiệm</p>
      <h1 class="text-foreground">Playground (Axios + Zod)</h1>
      <p class="max-w-[680px] text-base text-muted-foreground">
        Gọi API thật từ <code>jsonplaceholder.typicode.com</code> bằng Axios, sau đó kiểm tra dữ liệu runtime bằng Zod v4.
      </p>
    </header>

    <!-- Controls -->
    <Card class="mt-6 rounded-[8px] shadow-none">
      <CardHeader class="pb-4">
        <CardTitle class="text-base">Cấu hình Request</CardTitle>
        <CardDescription>
          Chọn tài nguyên, giới hạn số bản ghi và thử bật chế độ giả lập dữ liệu sai để xem Zod bắt lỗi.
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-5">
        <!-- Resource selector -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="item in resources"
            :key="item.id"
            type="button"
            class="rounded-[6px] border px-3 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            :class="
              selectedResource === item.id
                ? 'border-brand bg-brand/10 text-brand'
                : 'bg-background text-muted-foreground hover:text-foreground'
            "
            @click="selectedResource = item.id"
          >
            {{ item.label }}
          </button>
        </div>

        <div class="grid gap-4 sm:grid-cols-3">
          <label class="space-y-1.5 text-sm">
            <span class="font-medium text-foreground">Số bản ghi (_limit)</span>
            <input
              v-model.number="limit"
              type="number"
              min="1"
              max="15"
              class="h-9 w-full rounded-[6px] border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>

          <label class="space-y-1.5 text-sm">
            <span class="font-medium text-foreground">Lọc userId (tuỳ chọn)</span>
            <input
              v-model="userIdFilter"
              type="number"
              min="1"
              max="10"
              placeholder="Ví dụ: 1"
              :disabled="selectedResource === 'users'"
              class="h-9 w-full rounded-[6px] border bg-background px-3 text-sm disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>

          <div class="flex items-end pb-1.5">
            <label class="flex cursor-pointer items-center gap-2 text-sm text-foreground">
              <input
                v-model="simulateInvalid"
                type="checkbox"
                class="size-4 accent-brand"
              />
              <span>Giả lập dữ liệu sai</span>
            </label>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2.5 pt-1">
          <Button :disabled="isLoading" class="gap-2" @click="runRequest">
            <Loader2 v-if="isLoading" class="size-4 animate-spin" />
            <Play v-else class="size-4" />
            <span>{{ isLoading ? 'Đang gửi...' : 'Gửi Request' }}</span>
          </Button>
          <Button
            v-if="isLoading"
            variant="outline"
            class="gap-2"
            @click="cancelRequest"
          >
            <Square class="size-3.5" />
            <span>Huỷ</span>
          </Button>
        </div>
      </CardContent>
    </Card>

    <!-- Schema preview -->
    <section class="mt-6">
      <p class="mb-2 text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
        Schema Zod đang dùng ({{ selectedResource }})
      </p>
      <CodeBlock :code="schemaSnippets[selectedResource]" lang="ts" title="src/schemas/playground.ts" />
    </section>

    <!-- Error state -->
    <Alert v-if="errorMessage" variant="destructive" class="mt-6 rounded-[8px]">
      <AlertCircle class="size-4" />
      <AlertTitle>Không hoàn tất được request</AlertTitle>
      <AlertDescription>{{ errorMessage }}</AlertDescription>
    </Alert>

    <!-- Empty state -->
    <Alert v-else-if="!result && !isLoading" class="mt-6 rounded-[8px]">
      <FlaskConical class="size-4" />
      <AlertTitle>Chưa có dữ liệu</AlertTitle>
      <AlertDescription>
        Nhấn <strong>Gửi Request</strong> để gọi API thật và xem kết quả xác thực từ Zod.
      </AlertDescription>
    </Alert>

    <!-- Loading skeleton -->
    <div v-else-if="isLoading && !result" class="mt-6 space-y-3">
      <div v-for="i in 3" :key="i" class="h-16 animate-pulse rounded-[8px] border bg-muted/40" />
    </div>

    <!-- Result -->
    <section v-if="result" class="mt-8 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border bg-card px-4 py-3 text-sm">
        <div class="flex min-w-0 items-center gap-2">
          <Badge variant="outline" class="font-mono text-xs">GET</Badge>
          <span class="truncate font-mono text-xs text-muted-foreground">{{ result.requestUrl }}</span>
        </div>
        <div class="flex items-center gap-2">
          <Badge variant="secondary" class="font-mono text-xs">HTTP {{ result.status }}</Badge>
          <Badge variant="outline" class="font-mono text-xs">{{ result.durationMs }} ms</Badge>
          <Badge
            v-if="result.valid"
            variant="outline"
            class="gap-1 border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          >
            <CheckCircle2 class="size-3" />
            <span>Zod hợp lệ ({{ result.parsedCount }})</span>
          </Badge>
          <Badge
            v-else
            variant="outline"
            class="gap-1 border-destructive/40 bg-destructive/10 text-destructive"
          >
            <ShieldAlert class="size-3" />
            <span>Zod lỗi ({{ result.issues.length }})</span>
          </Badge>
        </div>
      </div>

      <!-- Validation errors detail -->
      <Alert v-if="!result.valid" variant="destructive" class="rounded-[8px]">
        <ShieldAlert class="size-4" />
        <AlertTitle>Dữ liệu không khớp Schema</AlertTitle>
        <AlertDescription>
          <ul class="mt-2 list-inside list-disc space-y-1 font-mono text-xs">
            <li v-for="(issue, idx) in result.issues" :key="idx">
              <strong>{{ issue.path }}</strong>: {{ issue.message }} ({{ issue.code }})
            </li>
          </ul>
        </AlertDescription>
      </Alert>

      <Tabs default-value="preview" class="w-full">
        <TabsList>
          <TabsTrigger value="preview">Dữ liệu hiển thị</TabsTrigger>
          <TabsTrigger value="json">Raw JSON</TabsTrigger>
        </TabsList>

        <TabsContent value="preview" class="mt-4">
          <div v-if="!result.valid" class="rounded-[8px] border border-dashed p-6 text-center text-sm text-muted-foreground">
            Dữ liệu bị chặn hiển thị vì không vượt qua kiểm tra Zod. Mở tab <strong>Raw JSON</strong> để xem chi tiết payload gốc.
          </div>

          <!-- Users -->
          <div v-else-if="result.resource === 'users'" class="grid gap-3 sm:grid-cols-2">
            <Card v-for="user in userRows" :key="user.id" class="rounded-[8px] shadow-none">
              <CardHeader class="pb-2">
                <CardTitle class="text-sm">{{ user.name }}</CardTitle>
                <CardDescription class="font-mono text-xs">@{{ user.username }}</CardDescription>
              </CardHeader>
              <CardContent class="space-y-1 text-xs text-muted-foreground">
                <p>{{ user.email }}</p>
                <p v-if="user.company">{{ user.company.name }}</p>
              </CardContent>
            </Card>
          </div>

          <!-- Posts -->
          <div v-else-if="result.resource === 'posts'" class="space-y-3">
            <Card v-for="post in postRows" :key="post.id" class="rounded-[8px] shadow-none">
              <CardHeader class="pb-2">
                <div class="flex items-start justify-between gap-2">
                  <CardTitle class="text-sm">{{ post.title }}</CardTitle>
                  <Badge variant="outline" class="shrink-0 text-[10px]">User #{{ post.userId }}</Badge>
                </div>
              </CardHeader>
              <CardContent class="text-xs leading-relaxed text-muted-foreground">
                {{ post.body }}
              </CardContent>
            </Card>
          </div>

          <!-- Todos -->
          <ul v-else class="divide-y rounded-[8px] border bg-card">
            <li
              v-for="todo in todoRows"
              :key="todo.id"
              class="flex items-center justify-between gap-3 px-4 py-3 text-sm"
            >
              <span :class="todo.completed ? 'text-muted-foreground line-through' : 'text-foreground'">
                {{ todo.title }}
              </span>
              <Badge :variant="todo.completed ? 'secondary' : 'outline'" class="shrink-0 text-[10px]">
                {{ todo.completed ? 'Xong' : 'Đang làm' }}
              </Badge>
            </li>
          </ul>
        </TabsContent>

        <TabsContent value="json" class="mt-2">
          <CodeBlock :code="rawJsonText" lang="json" title="response.data" />
        </TabsContent>
      </Tabs>
    </section>
  </div>
</template>
