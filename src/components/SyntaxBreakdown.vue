<script setup lang="ts">
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import CodeBlock from '@/components/CodeBlock.vue'
import type { BreakdownRow } from '@/types/content'

withDefaults(
  defineProps<{
    headers?: string[]
    rows: BreakdownRow[]
    diagram?: string
    note?: string
  }>(),
  {
    headers: () => ['Phần', 'Ý nghĩa', 'Bắt buộc?', 'Kiểu'],
    diagram: undefined,
    note: undefined,
  },
)
</script>

<template>
  <div class="my-5 space-y-4">
    <div class="overflow-hidden rounded-[8px] border bg-card">
      <Table>
        <TableHeader class="bg-surface">
          <TableRow class="hover:bg-surface">
            <TableHead
              v-for="(header, idx) in headers"
              :key="idx"
              class="h-10 px-4 text-xs font-semibold tracking-wide text-muted-foreground"
            >
              {{ header }}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow
            v-for="(row, rowIdx) in rows"
            :key="rowIdx"
            class="align-top transition-colors hover:bg-surface/60"
          >
            <TableCell
              class="min-w-[150px] max-w-[240px] px-4 py-3.5 font-mono text-[13px] font-medium break-words text-foreground"

              v-html="row.part"
            />
            <TableCell
              class="px-4 py-3 text-sm leading-relaxed text-foreground [&_code]:rounded-[4px] [&_code]:border [&_code]:bg-surface [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em]"
              v-html="row.meaning"
            />
            <TableCell
              v-if="headers.length >= 3"
              class="px-4 py-3 text-sm text-muted-foreground [&_code]:rounded-[4px] [&_code]:border [&_code]:bg-surface [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em]"
              v-html="row.required"
            />
            <TableCell
              v-if="headers.length >= 4"
              class="px-4 py-3 text-sm text-muted-foreground [&_code]:rounded-[4px] [&_code]:border [&_code]:bg-surface [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em]"
              v-html="row.type"
            />
          </TableRow>
        </TableBody>
      </Table>
    </div>

    <p v-if="note" class="text-sm leading-relaxed text-muted-foreground">
      {{ note }}
    </p>

    <CodeBlock
      v-if="diagram"
      :code="diagram"
      :is-diagram="true"
      title="Đọc từ trái sang phải"
    />
  </div>
</template>
