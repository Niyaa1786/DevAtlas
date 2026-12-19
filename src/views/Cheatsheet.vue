<script setup lang="ts">
import { BookMarked } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
</script>

<template>
  <div class="mx-auto max-w-[720px] px-4 py-10 sm:px-6">
    <header class="space-y-2 border-b pb-6">
      <p class="text-xs font-semibold uppercase tracking-[0.06em] text-brand">Tra cứu nhanh</p>
      <h1 class="text-foreground">Cheatsheet</h1>
      <p class="text-base text-muted-foreground">
        Tổng hợp cú pháp ngắn gọn cho từng khoá học, kèm tìm kiếm và nút copy.
      </p>
    </header>

    <Alert class="mt-8 rounded-[8px]">
      <BookMarked class="size-4" />
      <AlertTitle>Sẽ triển khai ở Giai đoạn 4</AlertTitle>
      <AlertDescription>
        Trang Cheatsheet sẽ được kết nối dữ liệu từ <code>cheatsheet.ts</code> của từng khoá học ở
        Giai đoạn 4.
      </AlertDescription>
    </Alert>
  </div>
</template>
