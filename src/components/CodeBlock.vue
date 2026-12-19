<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useClipboard } from '@vueuse/core'
import { Check, Copy } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getLangLabel, highlightCode } from '@/lib/shiki'

const props = withDefaults(
  defineProps<{
    code: string
    lang?: string
    title?: string
    highlightPlaceholders?: boolean
    isDiagram?: boolean
  }>(),
  {
    lang: 'text',
    title: undefined,
    highlightPlaceholders: false,
    isDiagram: false,
  },
)

const { copy, copied, isSupported } = useClipboard({
  source: () => props.code,
  copiedDuring: 1500,
})

const highlightedHtml = ref<string>('')
let renderToken = 0

const headerLabel = computed(() => props.title ?? getLangLabel(props.lang, props.isDiagram))

function escapeFallback(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

const fallbackHtml = computed(
  () => `<pre class="shiki"><code>${escapeFallback(props.code.replace(/\n$/, ''))}</code></pre>`,
)

watch(
  () => [props.code, props.lang, props.highlightPlaceholders, props.isDiagram] as const,
  async ([code, lang, highlightPlaceholders, isDiagram]) => {
    const current = ++renderToken
    if (isDiagram) {
      highlightedHtml.value = fallbackHtml.value
      return
    }
    try {
      const html = await highlightCode(code, lang, { highlightPlaceholders })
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
  await copy(props.code)
}
</script>

<template>
  <div
    class="my-5 overflow-hidden rounded-[8px] border border-code-border bg-code text-code-fg"
  >
    <!-- Compact header bar -->
    <div
      class="flex h-9 items-center justify-between gap-2 border-b border-code-border bg-code-header px-3.5"
    >
      <div class="flex min-w-0 items-center gap-2">
        <span class="truncate font-mono text-[11px] font-medium tracking-wide text-zinc-400">
          {{ headerLabel }}
        </span>
        <Badge
          v-if="highlightPlaceholders"
          variant="outline"
          class="h-4 rounded-[4px] border-indigo-400/40 bg-indigo-500/10 px-1.5 text-[10px] font-medium text-indigo-300"
        >
          Template
        </Badge>
      </div>

      <Button
        v-if="!isDiagram"
        type="button"
        variant="ghost"
        size="sm"
        class="h-6 gap-1.5 rounded-[5px] px-2 text-[11px] font-medium text-zinc-400 transition-colors hover:bg-white/10 hover:text-zinc-100"
        :aria-label="copied ? 'Đã copy code' : 'Copy code'"
        @click="handleCopy"
      >
        <Check v-if="copied" class="size-3 text-emerald-400" />
        <Copy v-else class="size-3" />
        <span>{{ copied ? 'Đã copy!' : 'Copy' }}</span>
      </Button>
    </div>

    <!-- Scrollable code content -->
    <div
      class="code-block-body overflow-x-auto"
      :class="isDiagram ? 'tracking-normal' : ''"
      v-html="highlightedHtml || fallbackHtml"
    />
  </div>
</template>
