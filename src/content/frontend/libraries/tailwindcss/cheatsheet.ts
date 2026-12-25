import type { CourseCheatsheet } from '@/types/content'

const cheatsheet: CourseCheatsheet = {
  courseSlug: 'tailwindcss',
  track: 'frontend',
  category: 'libraries',
  title: 'Tailwind CSS v4 Cheatsheet',
  subtitle: 'Utility classes, layout Flex/Grid, responsive, dark mode và tuỳ biến @theme theo chuẩn v4.',
  sections: [
    {
      id: 'layout',
      title: 'Layout & Responsive',
      items: [
        {
          id: 'tw-flex-grid',
          title: 'Flexbox & Grid nhanh',
          description: 'Căn giữa, chia cột và giữ khoảng cách đều với gap.',
          lang: 'html',
          tags: ['flex', 'grid', 'gap'],
          lessonSlug: '05-flexbox-grid',
          code: `<div class="flex items-center justify-between gap-4">
  <span>Tiêu đề</span>
  <button>Lưu</button>
</div>

<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
  <article>Card 1</article>
  <article>Card 2</article>
</div>`,
        },
        {
          id: 'tw-responsive-states',
          title: 'Responsive & trạng thái',
          description: 'Mobile-first: viết class cơ bản trước, thêm sm:/md:/lg: cho màn lớn hơn.',
          lang: 'html',
          tags: ['responsive', 'hover', 'focus'],
          lessonSlug: '06-responsive',
          code: `<button
  class="w-full rounded-md bg-indigo-600 px-4 py-2 text-sm text-white
         transition-colors hover:bg-indigo-700
         focus-visible:outline-2 focus-visible:outline-offset-2
         disabled:opacity-50 sm:w-auto"
>
  Xác nhận
</button>`,
        },
      ],
    },
    {
      id: 'v4-features',
      title: 'Cấu hình Tailwind CSS v4',
      items: [
        {
          id: 'tw-dark-mode',
          title: 'Dark mode với @custom-variant',
          description: 'Trong v4, bật dark mode theo class .dark trực tiếp trong file CSS.',
          lang: 'css',
          tags: ['dark-mode', 'v4', '@custom-variant'],
          lessonSlug: '08-dark-mode',
          code: `@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

/* Dùng trong HTML */
/* class="bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100" */`,
        },
        {
          id: 'tw-theme-tokens',
          title: 'Tuỳ biến token với @theme',
          description: 'Thay thế tailwind.config.js bằng khai báo CSS-first trong v4.',
          lang: 'css',
          tags: ['@theme', 'tokens', 'v4'],
          lessonSlug: '12-adv-customize-theme',
          code: `@import "tailwindcss";

@theme {
  --color-brand: #4f46e5;
  --font-sans: "Geist Variable", Inter, system-ui, sans-serif;
}

/* Sinh tự động class: bg-brand, text-brand, font-sans */`,
        },
        {
          id: 'tw-custom-utility',
          title: 'Utility tự định nghĩa (@utility)',
          description: 'Tạo class tiện ích riêng hoạt động với hover:, dark:, sm:.',
          lang: 'css',
          tags: ['@utility', 'custom', 'v4'],
          lessonSlug: '13-adv-custom-utilities-plugins',
          code: `@utility container-docs {
  margin-inline: auto;
  max-width: 720px;
  padding-inline: 1.5rem;
}`,
        },
        {
          id: 'tw-arbitrary-var',
          title: 'Arbitrary values & CSS variable',
          description: 'Trong v4, truyền CSS variable trực tiếp bằng ngoặc tròn (--var).',
          lang: 'html',
          tags: ['arbitrary', 'css-var', 'v4'],
          lessonSlug: '15-adv-arbitrary-values',
          code: `<div class="max-w-[720px] bg-(--surface-muted) text-(--text-primary)">
  Nội dung dùng token động
</div>`,
        },
      ],
    },
  ],
}

export default cheatsheet
