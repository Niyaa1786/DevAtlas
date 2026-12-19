<script setup lang="ts">
import { FlaskConical } from '@lucide/vue'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
</script>

<template>
  <div class="mx-auto max-w-[720px] px-4 py-10 sm:px-6">
    <header class="space-y-2 border-b pb-6">
      <p class="text-xs font-semibold uppercase tracking-[0.06em] text-brand">Thử nghiệm</p>
      <h1 class="text-foreground">Playground</h1>
      <p class="text-base text-muted-foreground">
        Thử gọi API thật với Axios và kiểm tra dữ liệu bằng Zod (JSONPlaceholder / DummyJSON).
      </p>
    </header>

    <Alert class="mt-8 rounded-[8px]">
      <FlaskConical class="size-4" />
      <AlertTitle>Sẽ triển khai ở Giai đoạn 4</AlertTitle>
      <AlertDescription>
        Trang Playground sẽ được xây dựng sau khi hoàn thành khung bài học và nội dung khoá học.
      </AlertDescription>
    </Alert>
  </div>
</template>
