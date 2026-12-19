<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, Moon, Search, Sun } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import Sidebar from '@/components/Sidebar.vue'
import SearchCommand from '@/components/SearchCommand.vue'
import { useTheme } from '@/composables/useTheme'

const route = useRoute()
const { isDark, toggleDark } = useTheme()

const searchOpen = ref(false)
const mobileOpen = ref(false)

const navItems = [
  { label: 'Frontend', to: '/frontend', match: '/frontend' },
  { label: 'Cheatsheet', to: '/cheatsheet', match: '/cheatsheet' },
  { label: 'Playground', to: '/playground', match: '/playground' },
]

function isActive(match: string) {
  return route.path === match || route.path.startsWith(`${match}/`)
}

const themeLabel = computed(() => (isDark.value ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'))

function handleKeydown(event: KeyboardEvent) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    searchOpen.value = !searchOpen.value
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header
    class="sticky top-0 z-40 h-14 w-full border-b bg-background/85 backdrop-blur-md"
  >
    <div class="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
      <!-- Left: Mobile trigger + Logo + Nav -->
      <div class="flex items-center gap-3 md:gap-6">
        <Sheet v-model:open="mobileOpen">
          <SheetTrigger as-child>
            <Button
              variant="ghost"
              size="icon"
              class="lg:hidden"
              aria-label="Mở menu điều hướng"
            >
              <Menu class="size-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" class="w-[280px] p-0">
            <SheetHeader class="border-b px-4 py-3 text-left">
              <SheetTitle class="text-base font-semibold tracking-tight">
                DevAtlas
              </SheetTitle>
            </SheetHeader>
            <Sidebar @navigate="mobileOpen = false" />
          </SheetContent>
        </Sheet>

        <RouterLink
          to="/"
          class="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-brand"
        >
          <span
            class="flex size-6 items-center justify-center rounded-[6px] bg-brand text-[11px] font-bold text-primary-foreground"
            aria-hidden="true"
          >
            D
          </span>
          <span>DevAtlas</span>
        </RouterLink>

        <nav class="hidden items-center gap-1 md:flex" aria-label="Điều hướng chính">
          <RouterLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="rounded-[6px] px-2.5 py-1.5 text-sm transition-colors duration-150"
            :class="
              isActive(item.match)
                ? 'font-medium text-brand'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            "
          >
            {{ item.label }}
          </RouterLink>
        </nav>
      </div>

      <!-- Right: Search + Theme Toggle -->
      <div class="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          class="h-8 w-8 justify-center px-0 text-muted-foreground sm:w-52 sm:justify-between sm:px-2.5"
          aria-label="Tìm kiếm (Ctrl+K)"
          @click="searchOpen = true"
        >
          <span class="flex items-center gap-2 text-xs font-normal">
            <Search class="size-3.5 shrink-0" />
            <span class="hidden sm:inline">Tìm kiếm...</span>
          </span>
          <kbd
            class="hidden rounded-[4px] border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-block"
          >
            Ctrl K
          </kbd>
        </Button>

        <Tooltip>
          <TooltipTrigger as-child>
            <Button
              variant="ghost"
              size="icon"
              class="size-8 text-muted-foreground hover:text-foreground"
              :aria-label="themeLabel"
              @click="toggleDark()"
            >
              <Sun v-if="isDark" class="size-4" />
              <Moon v-else class="size-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <span>{{ themeLabel }}</span>
          </TooltipContent>
        </Tooltip>
      </div>
    </div>

    <SearchCommand v-model:open="searchOpen" />
  </header>
</template>
