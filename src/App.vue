<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'
import Navbar from '@/components/Navbar.vue'
import Sidebar from '@/components/Sidebar.vue'
import { useTheme } from '@/composables/useTheme'

const route = useRoute()
const { isDark } = useTheme()

// Trang Home dùng layout rộng rãi hơn; các trang docs/course/lesson dùng layout 3 cột.
const showDocsSidebar = computed(() => route.name !== 'home')
</script>

<template>
  <TooltipProvider :delay-duration="250">
    <div class="min-h-screen bg-background text-foreground">
      <Navbar />

      <div
        v-if="showDocsSidebar"
        class="mx-auto flex max-w-[1920px]"
      >
        <!-- Left Sidebar (Desktop: 260px sticky) -->
        <aside
          class="hidden w-[250px] shrink-0 border-r lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-3.5rem)] "
          aria-label="Sidebar khoá học"
        >
          <Sidebar />
        </aside>

        <!-- Center Content + Optional Right TOC (rendered by Lesson / Course views) -->
        <div class="min-w-0 flex-1">
          <RouterView />
        </div>
      </div>

      <main v-else class="min-h-[calc(100vh-3.5rem)]">
        <RouterView />
      </main>

      <Toaster
        position="bottom-right"
        :theme="isDark ? 'dark' : 'light'"
      />
    </div>
  </TooltipProvider>
</template>
