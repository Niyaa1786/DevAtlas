import type { Component } from 'vue'
import {
  BookOpen,
  Code2,
  FileCode2,
  Layers,
  ShieldCheck,
  Terminal,
  Wrench,
} from '@lucide/vue'

const iconMap: Record<string, Component> = {
  FileCode2,
  Layers,
  ShieldCheck,
  Code2,
  BookOpen,
  Terminal,
  Wrench,
}

export function resolveCourseIcon(name: string): Component {
  return iconMap[name] ?? BookOpen
}
