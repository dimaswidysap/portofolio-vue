<script setup></script>
<template>
  <footer
    class="w-full overflow-hidden absolute left-0 h-160 bg-footer flex flex-col items-center pt-10 px-5"
  >
    <section class="absolute h-full w-full inset-0"></section>
    <section class="absolute h-full w-full inset-0 lg:flex">
      <span
        class="z-2 text-foreground text-sm absolute bottom-0 left-1/2 -translate-x-1/2 mb-10"
      >
        © 2027 Widy Saputra</span
      >
      <div
        class="w-[50%] md:w-[35%] lg:w-[20%] aspect-square absolute bottom-0 right-0 translate-x-1/9"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="w-full h-full text-background group-hover:scale-110 transition-transform"
        >
          <path
            d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"
          />
          <path
            d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"
          />
          <path d="m2.3 2.3 7.286 7.286" />
          <circle cx="11" cy="11" r="2" />
        </svg>
      </div>
      <div
        class="w-[50%] md:w-[35%] lg:w-[20%] aspect-square rotate-12 absolute bottom-0 left-0 -translate-x-1/9"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="w-full h-full text-background group-hover:scale-110 transition-transform"
        >
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
          <polyline points="16 18 22 12 16 6" />
        </svg>
      </div>
    </section>
  </footer>
</template>
