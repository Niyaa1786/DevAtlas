<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { useClipboard } from '@vueuse/core'
import { ArrowUpRight, Check, Copy } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getLangLabel, highlightCode } from '@/lib/shiki'
import type { CheatsheetItem } from '@/types/content'

const props = defineProps<{
  item: CheatsheetItem
  track: string
  category: string
  courseSlug: string
}>()

const { copy, copied, isSupported } = useClipboard({
  source: () => props.item.code,
  copiedDuring: 1500,
})

const highlightedHtml = ref<string>('')
let renderToken = 0

function escapeFallback(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

const fallbackHtml = computed(
  () => `<pre class="shiki"><code>${escapeFallback(props.item.code.replace(/\n$/, ''))}</code></pre>`,
)

const langLabel = computed(() => getLangLabel(props.item.lang))

const lessonTo = computed(() =>
  props.item.lessonSlug
    ? `/${props.track}/${props.category}/${props.courseSlug}/${props.item.lessonSlug}`
    : null,
)

watch(
  () => [props.item.code, props.item.lang] as const,
  async ([code, lang]) => {
    const current = ++renderToken
    try {
      const html = await highlightCode(code, lang)
      if (current === renderToken) {
        highlightedHtml.value = html
      }
    } catch {
      if (current === renderToken) {
        highlightedHtml.value = fallbackHtml.value
      }
    }
  },
  { immediate: true },
)

async function handleCopy() {
  if (!isSupported.value) return
  await copy(props.item.code)
}
</script>

<template>
  <article class="flex h-full min-w-0 flex-col overflow-hidden rounded-[8px] border bg-card">
    <div class="flex items-start justify-between gap-3 border-b px-4 py-3">
      <div class="min-w-0 space-y-1">
        <h3 class="text-sm font-semibold leading-snug text-foreground">
          {{ item.title }}
        </h3>
        <p class="text-xs leading-relaxed text-muted-foreground">
          {{ item.description }}
        </p>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        class="h-7 shrink-0 gap-1.5 rounded-[6px] px-2 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        :aria-label="copied ? 'Đã copy snippet' : `Copy ${item.title}`"
        @click="handleCopy"
      >
        <Check v-if="copied" class="size-3.5 text-emerald-500" />
        <Copy v-else class="size-3.5" />
        <span>{{ copied ? 'Đã copy!' : 'Copy' }}</span>
      </Button>
    </div>

    <div class="flex-1 bg-code text-code-fg">
      <div class="flex items-center justify-between border-b border-code-border bg-code-header px-3.5 py-1.5">
        <span class="font-mono text-[10px] font-medium uppercase tracking-wider text-zinc-400">
          {{ langLabel }}
        </span>
      </div>
      <div
        class="code-block-body cheatsheet-code-block min-w-0 overflow-x-hidden"
        v-html="highlightedHtml || fallbackHtml"
      />
    </div>

    <div class="flex flex-wrap items-center justify-between gap-2 border-t bg-muted/30 px-4 py-2">
      <div class="flex flex-wrap items-center gap-1.5">
        <Badge
          v-for="tag in item.tags.slice(0, 3)"
          :key="tag"
          variant="secondary"
          class="h-5 rounded-[4px] px-1.5 text-[10px] font-normal text-muted-foreground"
        >
          {{ tag }}
        </Badge>
      </div>
      <RouterLink
        v-if="lessonTo"
        :to="lessonTo"
        class="inline-flex items-center gap-0.5 text-[11px] font-medium text-brand hover:underline"
      >
        <span>Xem bài</span>
        <ArrowUpRight class="size-3" />
      </RouterLink>
    </div>
  </article>
</template>
