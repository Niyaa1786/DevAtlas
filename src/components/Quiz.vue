<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { CheckCircle2, RotateCcw, XCircle } from '@lucide/vue'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import type { QuizItem } from '@/types/content'

const props = defineProps<{
  items: QuizItem[]
}>()

// Trạng thái chấm tại chỗ, KHÔNG lưu localStorage hay gửi server (AGENT.md mục 4.5).
const selected = ref<Record<number, string>>({})
const checked = ref<Record<number, boolean>>({})

watch(
  () => props.items,
  () => {
    selected.value = {}
    checked.value = {}
  },
)

const answeredCount = computed(() =>
  Object.keys(checked.value).filter((key) => checked.value[Number(key)]).length,
)

const correctCount = computed(() =>
  props.items.reduce((acc, item, idx) => {
    if (!checked.value[idx]) return acc
    return Number(selected.value[idx]) === item.answer ? acc + 1 : acc
  }, 0),
)

function selectOption(qIdx: number, optIdx: string) {
  selected.value = { ...selected.value, [qIdx]: optIdx }
  if (checked.value[qIdx]) {
    checked.value = { ...checked.value, [qIdx]: false }
  }
}

function checkAnswer(qIdx: number) {
  if (selected.value[qIdx] === undefined) return
  checked.value = { ...checked.value, [qIdx]: true }
}

function isCorrect(qIdx: number): boolean {
  const item = props.items[qIdx]
  if (!item || selected.value[qIdx] === undefined) return false
  return Number(selected.value[qIdx]) === item.answer
}

function optionClasses(qIdx: number, oIdx: number): string {
  const isSelected = selected.value[qIdx] === String(oIdx)
  const isChecked = checked.value[qIdx]
  const item = props.items[qIdx]
  if (!item) return 'border-border'

  if (!isChecked) {
    return isSelected
      ? 'border-brand bg-brand-soft'
      : 'border-border hover:border-foreground/25 hover:bg-surface'
  }
  if (oIdx === item.answer) {
    return 'border-success bg-success-bg'
  }
  if (isSelected && oIdx !== item.answer) {
    return 'border-error bg-error-bg'
  }
  return 'border-border opacity-70'
}

function resetAll() {
  selected.value = {}
  checked.value = {}
}
</script>

<template>
  <div v-if="items.length > 0" class="my-5 space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
      <span>Chấm tại chỗ để tự kiểm tra — không lưu điểm hay tiến độ.</span>
      <div class="flex items-center gap-2">
        <Badge
          v-if="answeredCount > 0"
          variant="secondary"
          class="rounded-[4px] font-mono text-[11px]"
        >
          {{ correctCount }}/{{ items.length }} đúng
        </Badge>
        <Button
          v-if="Object.keys(selected).length > 0"
          type="button"
          variant="ghost"
          size="sm"
          class="h-7 gap-1 px-2 text-xs"
          @click="resetAll"
        >
          <RotateCcw class="size-3" />
          Làm lại
        </Button>
      </div>
    </div>

    <Card
      v-for="(item, qIdx) in items"
      :key="qIdx"
      class="rounded-[8px] border bg-card"
    >
      <CardHeader class="pb-3">
        <div class="flex items-center justify-between gap-2">
          <Badge variant="outline" class="rounded-[4px] font-mono text-[11px]">
            Câu {{ qIdx + 1 }}/{{ items.length }}
          </Badge>
          <span
            v-if="checked[qIdx]"
            class="inline-flex items-center gap-1 text-xs font-medium"
            :class="isCorrect(qIdx) ? 'text-success' : 'text-error'"
          >
            <CheckCircle2 v-if="isCorrect(qIdx)" class="size-3.5" />
            <XCircle v-else class="size-3.5" />
            {{ isCorrect(qIdx) ? 'Chính xác' : 'Chưa đúng' }}
          </span>
        </div>
        <CardTitle class="pt-1.5 text-[15px] leading-snug font-semibold">
          {{ item.question }}
        </CardTitle>
        <CardDescription class="sr-only">Chọn một đáp án</CardDescription>
      </CardHeader>

      <CardContent class="space-y-4">
        <RadioGroup
          :model-value="selected[qIdx]"
          class="space-y-2"
          @update:model-value="(val) => selectOption(qIdx, String(val))"
        >
          <label
            v-for="(option, oIdx) in item.options"
            :key="oIdx"
            :for="`quiz-${qIdx}-${oIdx}`"
            class="flex cursor-pointer items-start gap-3 rounded-[6px] border px-3.5 py-2.5 text-sm leading-snug transition-colors duration-150"
            :class="optionClasses(qIdx, oIdx)"
          >
            <RadioGroupItem
              :id="`quiz-${qIdx}-${oIdx}`"
              :value="String(oIdx)"
              class="mt-0.5 shrink-0"
            />
            <span class="flex-1 text-foreground">{{ option }}</span>
          </label>
        </RadioGroup>

        <div class="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            class="h-8 rounded-[6px] bg-brand text-xs text-primary-foreground hover:bg-brand/90"
            :disabled="selected[qIdx] === undefined || checked[qIdx]"
            @click="checkAnswer(qIdx)"
          >
            Kiểm tra đáp án
          </Button>
        </div>

        <Alert
          v-if="checked[qIdx]"
          class="rounded-[6px] border-l-[3px]"
          :class="
            isCorrect(qIdx)
              ? 'border-l-success bg-success-bg'
              : 'border-l-error bg-error-bg'
          "
        >
          <AlertDescription class="text-sm leading-relaxed text-foreground">
            <strong class="font-semibold">Giải thích:</strong> {{ item.explanation }}
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  </div>
</template>
