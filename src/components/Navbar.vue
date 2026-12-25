<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { NAV_LINKS } from "@/constants/navLinks";
import identity from "@/constants/informasiUmum";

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
  <!-- pointer-events-none agar ruang antar-island di desktop tidak memblokir klik di belakangnya -->
  <header
    class="fixed inset-x-0 top-0 z-100 flex h-18 md:h-22 items-center justify-center px-3 pt-2 md:px-6 md:pt-3 pointer-events-none"
  >
    <section
      class="nav-3d relative pointer-events-auto lg:pointer-events-none flex h-12 max-lg:pb-[3px] w-full items-center justify-between rounded-xl bg-foreground px-2 lg:h-auto lg:bg-transparent lg:px-0 lg:shadow-none xl:grid xl:grid-cols-[1fr_auto_1fr]"
    >
      <!-- Brand Mark -->
      <RouterLink
        to="/"
        @click="closeMenu"
        class="nav-3d nav-3d-accent nav-3d-brand nav-3d-interactive pointer-events-auto inline-flex h-8 lg:h-11 items-center rounded-lg bg-secondary-accent px-3.5 font-lilita text-base lg:text-lg tracking-wide text-foreground [text-shadow:0_1.5px_0_rgba(24,28,35,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-accent xl:justify-self-start"
      >
        {{ identity.firstName }}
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
        class="nav-3d pointer-events-auto absolute right-0 top-full mt-3.5 min-w-48 rounded-xl bg-foreground px-4 py-4 text-background transition-all duration-200 ease-out lg:static lg:visible lg:mt-0 lg:flex lg:h-11 lg:min-w-0 lg:translate-y-0 lg:items-center lg:px-3 lg:py-0 lg:opacity-100 lg:pointer-events-auto lg:transition-none xl:justify-self-center"
      >
        <ul
          class="flex flex-col items-start gap-2.5 lg:flex-row lg:items-center lg:gap-1.5"
        >
          <li
            v-for="item in NAV_LINKS"
            :key="item.path"
            class="w-full lg:w-auto"
          >
            <RouterLink
              :to="item.path"
              @click="closeMenu"
              class="nav-3d-link inline-flex w-fit items-center rounded-lg px-3 py-1.5 lg:py-1 font-montserrat text-xs md:text-sm font-extrabold tracking-wide whitespace-nowrap transition-colors hover:bg-background/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-accent"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <!-- CTA & Hamburger -->
      <div
        class="pointer-events-auto flex items-center gap-2 xl:justify-self-end"
      >
        <a
          href="mailto:dimaswidysaputra41@mail.com"
          class="nav-3d nav-3d-email nav-3d-interactive hidden md:inline-flex h-8 lg:h-11 items-center rounded-lg lg:rounded-xl bg-background lg:bg-foreground px-3.5 font-montserrat text-xs xl:text-sm font-extrabold tracking-tight text-secondary-accent lg:text-[#2f74cc] whitespace-nowrap lg:hover:bg-secondary-accent lg:hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-accent"
        >
          {{ identity.email }}
        </a>

        <a
          href="mailto:saputrawidy08@mail.com?subject=Book%20a%20Call"
          class="nav-3d nav-3d-accent nav-3d-sm nav-3d-interactive inline-flex md:hidden h-8 items-center rounded-lg bg-secondary-accent px-3 font-montserrat text-xs font-extrabold text-foreground [text-shadow:0_1px_0_rgba(24,28,35,0.45)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-accent"
        >
          Book a Call
        </a>

        <!-- Tombol Hamburger 4-dot morph ke X (tetap tertekan saat menu terbuka) -->
        <button
          ref="hamburgerBtnRef"
          type="button"
          @click="toggleMenu"
          :data-pressed="isMenuOpen"
          aria-label="Toggle Menu"
          aria-controls="mobile-nav"
          :aria-expanded="isMenuOpen"
          class="nav-3d nav-3d-dark nav-3d-sm nav-3d-interactive flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-accent lg:hidden"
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

<style scoped>
@layer components {
  /* Dasar efek 3D keycap/balok: terbaca di background gelap maupun terang */
  .nav-3d {
    --btn-depth: 4px;
    --btn-side: #c2bfb6;
    --btn-rim: rgba(255, 255, 255, 0.92);
    --btn-outline: var(--color-background);
    box-shadow:
      inset 0 2px 0 0 var(--btn-rim),
      inset 0 -1px 0 0 rgba(24, 28, 35, 0.1),
      0 var(--btn-depth) 0 0 var(--btn-side),
      0 0 0 2px var(--btn-outline),
      0 var(--btn-depth) 0 2px var(--btn-outline),
      0 calc(var(--btn-depth) + 6px) 16px -4px rgba(0, 0, 0, 0.42);
  }

  .nav-3d-accent {
    --btn-side: #2f74cc;
    --btn-rim: rgba(255, 255, 255, 0.55);
  }

  .nav-3d-dark {
    --btn-side: #090b0f;
    --btn-rim: rgba(255, 255, 255, 0.18);
    --btn-outline: #090b0f;
  }

  .nav-3d-sm {
    --btn-depth: 3px;
  }

  /* Transisi tekan & angkat fisik (alas tombol tetap diam) */
  .nav-3d-interactive {
    transition:
      transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1),
      box-shadow 140ms cubic-bezier(0.2, 0.8, 0.2, 1),
      background-color 140ms ease,
      color 140ms ease;
  }

  .nav-3d-interactive:hover {
    --btn-depth: 6px;
    transform: translateY(-2px);
  }

  .nav-3d-interactive:active,
  .nav-3d-interactive[data-pressed="true"] {
    --btn-depth: 1px;
    transform: translateY(3px);
    box-shadow:
      inset 0 2px 2px 0 rgba(24, 28, 35, 0.22),
      0 var(--btn-depth) 0 0 var(--btn-side),
      0 0 0 2px var(--btn-outline),
      0 var(--btn-depth) 0 2px var(--btn-outline),
      0 2px 6px -2px rgba(0, 0, 0, 0.38);
  }

  .nav-3d-sm.nav-3d-interactive:hover {
    --btn-depth: 4px;
    transform: translateY(-1px);
  }

  .nav-3d-sm.nav-3d-interactive:active,
  .nav-3d-sm.nav-3d-interactive[data-pressed="true"] {
    --btn-depth: 1px;
    transform: translateY(2px);
  }

  /* Brand mark: 3px di mobile bar, naik jadi 4px di desktop island */
  .nav-3d-brand {
    --btn-depth: 3px;
  }

  .nav-3d-brand.nav-3d-interactive:hover {
    --btn-depth: 4px;
    transform: translateY(-1px);
  }

  .nav-3d-brand.nav-3d-interactive:active {
    --btn-depth: 1px;
    transform: translateY(2px);
  }

  /* Tombol email: gelap di dalam bar tablet, krem mandiri di desktop */
  .nav-3d-email {
    --btn-depth: 3px;
    --btn-side: #090b0f;
    --btn-rim: rgba(255, 255, 255, 0.18);
    --btn-outline: #090b0f;
  }

  .nav-3d-email.nav-3d-interactive:hover {
    --btn-depth: 4px;
    transform: translateY(-1px);
  }

  .nav-3d-email.nav-3d-interactive:active {
    --btn-depth: 1px;
    transform: translateY(2px);
  }

  @media (min-width: 64rem) {
    .nav-3d-brand {
      --btn-depth: 4px;
    }

    .nav-3d-brand.nav-3d-interactive:hover {
      --btn-depth: 6px;
      transform: translateY(-2px);
    }

    .nav-3d-brand.nav-3d-interactive:active {
      --btn-depth: 1px;
      transform: translateY(3px);
    }

    .nav-3d-email {
      --btn-depth: 4px;
      --btn-side: #c2bfb6;
      --btn-rim: rgba(255, 255, 255, 0.92);
      --btn-outline: var(--color-background);
    }

    .nav-3d-email.nav-3d-interactive:hover {
      --btn-depth: 6px;
      --btn-side: #2f74cc;
      --btn-rim: rgba(255, 255, 255, 0.55);
      --btn-outline: var(--color-background);
      transform: translateY(-2px);
    }

    .nav-3d-email.nav-3d-interactive:active {
      --btn-depth: 1px;
      transform: translateY(3px);
    }
  }

  /* Cap 3D mini untuk link navigasi yang aktif */
  .nav-3d-link[aria-current="page"] {
    background-color: var(--color-secondary-accent);
    color: var(--color-foreground);
    text-shadow: 0 1px 0 rgba(24, 28, 35, 0.45);
    box-shadow:
      inset 0 1.5px 0 0 rgba(255, 255, 255, 0.55),
      0 2px 0 0 #2f74cc,
      0 0 0 1.5px var(--color-background),
      0 2px 0 1.5px var(--color-background);
  }
}
</style>
