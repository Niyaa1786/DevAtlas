import { z } from 'zod'

export const UserSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().min(1),
  username: z.string().min(1),
  email: z.email(),
  phone: z.string().optional(),
  website: z.string().optional(),
  company: z
    .object({
      name: z.string(),
    })
    .optional(),
})

export const PostSchema = z.object({
  id: z.number().int().positive(),
  userId: z.number().int().positive(),
  title: z.string().min(1),
  body: z.string().min(1),
})

export const TodoSchema = z.object({
  id: z.number().int().positive(),
  userId: z.number().int().positive(),
  title: z.string().min(1),
  completed: z.boolean(),
})

export const UserListSchema = z.array(UserSchema)
export const PostListSchema = z.array(PostSchema)
export const TodoListSchema = z.array(TodoSchema)

export type User = z.infer<typeof UserSchema>
export type Post = z.infer<typeof PostSchema>
export type Todo = z.infer<typeof TodoSchema>

export type PlaygroundResource = 'users' | 'posts' | 'todos'
