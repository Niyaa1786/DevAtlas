<script setup lang="ts">
import { BookOpen, ExternalLink } from '@lucide/vue'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import type { DocLink } from '@/types/content'

defineProps<{
  docs: DocLink[]
}>()

function extractHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}
</script>

<template>
  <Card
    v-if="docs.length > 0"
    class="mt-10 rounded-[8px] border bg-surface"
  >
    <CardHeader class="pb-3">
      <div class="flex items-center gap-2">
        <BookOpen class="size-4 text-brand" />
        <CardTitle class="text-base font-semibold tracking-tight">
          Đối chiếu tài liệu chính chủ
        </CardTitle>
      </div>
      <CardDescription class="text-xs leading-relaxed">
        Mở trực tiếp tài liệu gốc để kiểm chứng cú pháp, hành vi và các cập nhật mới nhất.
      </CardDescription>
    </CardHeader>

    <CardContent class="grid gap-2 sm:grid-cols-2">
      <a
        v-for="doc in docs"
        :key="doc.url"
        :href="doc.url"
        target="_blank"
        rel="noopener noreferrer"
        class="group flex items-center justify-between gap-3 rounded-[6px] border bg-background px-3.5 py-2.5 transition-colors duration-150 hover:border-brand/50 hover:bg-card"
      >
        <div class="min-w-0">
          <p class="truncate text-sm font-medium text-foreground group-hover:text-brand">
            {{ doc.label }}
          </p>
          <p class="truncate font-mono text-[11px] text-muted-foreground">
            {{ extractHost(doc.url) }}
          </p>
        </div>
        <ExternalLink
          class="size-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-brand"
        />
      </a>
    </CardContent>
  </Card>
</template>
