<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { NAV_LINKS } from "@/constants/navLinks";

const isMenuOpen = ref(false);
const navMenuRef = ref<HTMLElement | null>(null);
const hamburgerBtnRef = ref<HTMLElement | null>(null);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};

const handleClickOutside = (event: MouseEvent) => {
  if (!isMenuOpen.value) return;

  const target = event.target as Node;
  const isClickInsideMenu = navMenuRef.value?.contains(target);
  const isClickOnButton = hamburgerBtnRef.value?.contains(target);

  if (!isClickInsideMenu && !isClickOnButton) {
    closeMenu();
  }
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape" && isMenuOpen.value) {
    closeMenu();
    hamburgerBtnRef.value?.focus();
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
  document.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
  document.removeEventListener("keydown", handleKeydown);
});
</script>

<template>
  <!-- pointer-events-none agar area kosong antar-island di desktop tidak memblokir klik di belakangnya -->
  <header
    class="fixed inset-x-0 top-0 z-100 flex h-16 md:h-20 items-center justify-center px-3 pt-2 md:px-6 md:pt-3 pointer-events-none"
  >
    <section
      class="relative pointer-events-auto lg:pointer-events-none flex h-12 w-full items-center justify-between rounded-xl border-2 border-background bg-foreground px-1.5 shadow-[0_6px_18px_-6px_rgba(0,0,0,0.35)] lg:border-0 lg:bg-transparent lg:px-0 lg:shadow-none xl:grid xl:grid-cols-[1fr_auto_1fr]"
    >
      <!-- Brand Mark -->
      <RouterLink
        to="/"
        @click="closeMenu"
        class="pointer-events-auto inline-flex h-9 lg:h-11 items-center rounded-lg bg-secondary-accent px-3.5 font-lilita text-base lg:text-lg tracking-wide text-foreground transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-accent lg:border-2 lg:border-background lg:shadow-[0_6px_18px_-6px_rgba(0,0,0,0.35)] xl:justify-self-start"
      >
        Widy
      </RouterLink>

      <!-- Navigasi Mobile & Desktop -->
      <nav
        id="mobile-nav"
        ref="navMenuRef"
        aria-label="Navigasi utama"
        :class="
          isMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto visible'
            : 'opacity-0 -translate-y-2 pointer-events-none invisible'
        "
        class="pointer-events-auto absolute right-0 top-full mt-2 min-w-48 rounded-xl border-2 border-background bg-foreground px-5 py-4 text-background shadow-[0_10px_24px_-8px_rgba(0,0,0,0.38)] transition-all duration-200 ease-out lg:static lg:visible lg:mt-0 lg:flex lg:h-11 lg:min-w-0 lg:translate-y-0 lg:items-center lg:px-6 lg:py-0 lg:opacity-100 lg:pointer-events-auto lg:transition-none xl:justify-self-center"
      >
        <ul
          class="flex flex-col items-start gap-3 lg:flex-row lg:items-center lg:gap-6"
        >
          <li
            v-for="item in NAV_LINKS"
            :key="item.path"
            class="w-full lg:w-auto"
          >
            <RouterLink
              :to="item.path"
              @click="closeMenu"
              class="relative inline-flex w-full items-center py-1 font-montserrat text-xs md:text-sm font-extrabold tracking-wide whitespace-nowrap transition-colors hover:text-secondary-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-accent aria-[current=page]:text-secondary-accent after:content-[''] after:absolute after:left-0 lg:after:left-1/2 lg:after:-translate-x-1/2 after:-bottom-0.5 lg:after:-bottom-1 after:h-1.5 after:w-1.5 after:bg-secondary-accent after:opacity-0 aria-[current=page]:after:opacity-100 lg:w-auto lg:py-0"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <!-- CTA & Hamburger -->
      <div
        class="pointer-events-auto flex items-center gap-1.5 xl:justify-self-end"
      >
        <a
          href="mailto:dimaswidysaputra41@mail.com"
          class="hidden md:inline-flex h-9 lg:h-11 items-center rounded-lg lg:rounded-xl bg-background lg:bg-foreground px-3.5 font-montserrat text-xs xl:text-sm font-extrabold tracking-tight text-secondary-accent whitespace-nowrap transition-colors hover:bg-secondary-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-accent lg:border-2 lg:border-background lg:shadow-[0_6px_18px_-6px_rgba(0,0,0,0.35)]"
        >
          dimaswidysaputra41@mail.com
        </a>

        <a
          href="mailto:dimaswidysaputra41@mail.com?subject=Book%20a%20Call"
          class="inline-flex md:hidden h-9 items-center rounded-lg bg-secondary-accent px-3 font-montserrat text-xs font-extrabold text-foreground whitespace-nowrap transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-accent"
        >
          Book a Call
        </a>

        <!-- Tombol Hamburger 4-dot morph ke X simetris -->
        <button
          ref="hamburgerBtnRef"
          type="button"
          @click="toggleMenu"
          aria-label="Toggle Menu"
          aria-controls="mobile-nav"
          :aria-expanded="isMenuOpen"
          class="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-background transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-accent lg:hidden"
        >
          <span class="relative block h-4 w-4" aria-hidden="true">
            <span
              class="absolute left-1/2 top-1/2 rounded-full bg-secondary-accent transition-all duration-300 ease-out"
              :class="
                isMenuOpen
                  ? 'h-0.5 w-4 -translate-x-2 -translate-y-px rotate-45'
                  : 'h-1.5 w-1.5 -translate-x-2 -translate-y-2 rotate-0'
              "
            ></span>
            <span
              class="absolute left-1/2 top-1/2 rounded-full bg-secondary-accent transition-all duration-300 ease-out"
              :class="
                isMenuOpen
                  ? 'h-0.5 w-4 -translate-x-2 -translate-y-px -rotate-45'
                  : 'h-1.5 w-1.5 translate-x-0.5 -translate-y-2 rotate-0'
              "
            ></span>
            <span
              class="absolute left-1/2 top-1/2 rounded-full bg-secondary-accent transition-all duration-300 ease-out"
              :class="
                isMenuOpen
                  ? 'h-0.5 w-4 -translate-x-2 -translate-y-px -rotate-45'
                  : 'h-1.5 w-1.5 -translate-x-2 translate-y-0.5 rotate-0'
              "
            ></span>
            <span
              class="absolute left-1/2 top-1/2 rounded-full bg-secondary-accent transition-all duration-300 ease-out"
              :class="
                isMenuOpen
                  ? 'h-0.5 w-4 -translate-x-2 -translate-y-px rotate-45'
                  : 'h-1.5 w-1.5 translate-x-0.5 translate-y-0.5 rotate-0'
              "
            ></span>
          </span>
        </button>
      </div>
    </section>
  </header>
</template>
