<script setup lang="ts">
import { ref, onUnmounted } from "vue";
import { NAV_LINKS } from "@/constants/navLinks";

const EMAIL = "dimaswidysaputra41@mail.com";

// Isi href dengan URL akun asli kamu
const SOCIAL_LINKS = [
  { label: "Instagram", href: "#" },
  { label: "GitHub", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Behance", href: "#" },
];

const isCopied = ref(false);
let copyTimer: ReturnType<typeof setTimeout> | null = null;

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    isCopied.value = true;
    if (copyTimer) clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      isCopied.value = false;
    }, 2000);
  } catch {
    // Fallback jika browser memblokir clipboard API
    window.location.href = `mailto:${EMAIL}`;
  }
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

onUnmounted(() => {
  if (copyTimer) clearTimeout(copyTimer);
});
</script>

<template>
  <footer
    class="footer-full-bleed relative z-10 bg-footer border-t-2 border-secondary text-foreground"
  >
    <!-- Layer Watermark Dekoratif (Pen Tool & Code) -->
    <div
      aria-hidden="true"
      class="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
    >
      <!-- Code </> (kiri bawah) -->
      <div
        class="w-[52%] sm:w-[38%] md:w-[30%] lg:w-[22%] max-w-[340px] aspect-square rotate-12 absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 text-background transition-transform duration-500"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="w-full h-full"
        >
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
          <polyline points="16 18 22 12 16 6" />
        </svg>
      </div>

      <!-- Pen Tool (kanan bawah) -->
      <div
        class="w-[52%] sm:w-[38%] md:w-[30%] lg:w-[22%] max-w-[340px] aspect-square absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 text-background transition-transform duration-500"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="w-full h-full"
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
    </div>

    <!-- Konten Utama (lebar konten tetap max-w-7xl) -->
    <div
      class="relative z-10 mx-auto max-w-7xl px-5 pt-14 pb-8 md:px-8 md:pt-20"
    >
      <!-- CTA Atas -->
      <div
        class="flex flex-col gap-8 pb-12 border-b border-secondary lg:flex-row lg:items-end lg:justify-between md:pb-14"
      >
        <div class="max-w-2xl">
          <p
            class="mb-4 inline-flex items-center gap-2 font-montserrat text-xs font-bold uppercase tracking-[0.2em] text-primary"
          >
            <span
              class="inline-block h-2 w-2 bg-secondary-accent"
              aria-hidden="true"
            ></span>
            Illustrator &amp; Developer
          </p>

          <h2
            class="font-lilita text-4xl leading-[1.1] tracking-wide text-foreground sm:text-5xl md:text-6xl"
          >
            Punya ide seru?<br />
            Wujudkan
            <span
              class="relative mt-2 inline-flex border-2 border-secondary-accent px-3 py-0.5 text-secondary-accent rotate-[-1.5deg]"
            >
              bareng.
              <span
                class="absolute top-0 left-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 bg-foreground"
                aria-hidden="true"
              ></span>
              <span
                class="absolute bottom-0 left-0 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 bg-foreground"
                aria-hidden="true"
              ></span>
              <span
                class="absolute top-0 right-0 h-2.5 w-2.5 translate-x-1/2 -translate-y-1/2 bg-foreground"
                aria-hidden="true"
              ></span>
              <span
                class="absolute bottom-0 right-0 h-2.5 w-2.5 translate-x-1/2 translate-y-1/2 bg-foreground"
                aria-hidden="true"
              ></span>
            </span>
          </h2>
        </div>

        <!-- Tombol Aksi 3D -->
        <div
          class="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center"
        >
          <a
            :href="`mailto:${EMAIL}?subject=Book%20a%20Call`"
            class="footer-3d footer-3d-accent footer-3d-interactive inline-flex h-11 items-center gap-2 rounded-xl bg-secondary-accent px-5 font-montserrat text-sm font-extrabold text-foreground [text-shadow:0_1.5px_0_rgba(24,28,35,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-accent"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="h-4 w-4 shrink-0"
              aria-hidden="true"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            Book a Call
          </a>

          <button
            type="button"
            @click="copyEmail"
            class="footer-3d footer-3d-dark footer-3d-interactive inline-flex h-11 max-w-full cursor-pointer items-center gap-2.5 rounded-xl bg-secondary px-4 font-montserrat text-xs sm:text-sm font-bold text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-accent"
            :aria-label="isCopied ? 'Email tersalin' : `Salin email ${EMAIL}`"
          >
            <span class="truncate">{{
              isCopied ? "Email tersalin!" : EMAIL
            }}</span>
            <svg
              v-if="!isCopied"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="h-4 w-4 shrink-0 text-secondary-accent"
              aria-hidden="true"
            >
              <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
              <path
                d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"
              />
            </svg>
            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="h-4 w-4 shrink-0 text-secondary-accent"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Grid Tengah: Brand, Navigasi, Sosial -->
      <div
        class="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr]"
      >
        <!-- Brand -->
        <div class="flex flex-col items-start gap-4">
          <RouterLink
            to="/"
            class="footer-3d footer-3d-accent footer-3d-interactive inline-flex h-11 items-center rounded-xl bg-secondary-accent px-4 font-lilita text-xl tracking-wide text-foreground [text-shadow:0_1.5px_0_rgba(24,28,35,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-accent"
          >
            Widy
          </RouterLink>
          <p class="max-w-sm font-poppins text-sm leading-relaxed text-primary">
            Ruang karya ilustrasi dan pengembangan web oleh Widy Saputra.
          </p>
        </div>

        <!-- Navigasi (otomatis sinkron dengan Navbar) -->
        <div>
          <h3
            class="mb-4 font-montserrat text-xs font-bold uppercase tracking-[0.18em] text-primary"
          >
            Navigasi
          </h3>
          <ul class="flex flex-col gap-2.5">
            <li v-for="item in NAV_LINKS" :key="item.path">
              <RouterLink
                :to="item.path"
                class="group inline-flex items-center gap-2 font-montserrat text-sm font-bold text-foreground transition-colors hover:text-secondary-accent aria-[current=page]:text-secondary-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-accent"
              >
                <span
                  class="inline-block h-1.5 w-1.5 bg-highlight transition-colors group-hover:bg-secondary-accent group-aria-[current=page]:bg-secondary-accent"
                  aria-hidden="true"
                ></span>
                {{ item.label }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Sosial -->
        <div>
          <h3
            class="mb-4 font-montserrat text-xs font-bold uppercase tracking-[0.18em] text-primary"
          >
            Terhubung
          </h3>
          <div class="flex flex-wrap gap-2.5">
            <a
              v-for="social in SOCIAL_LINKS"
              :key="social.label"
              :href="social.href"
              :target="social.href.startsWith('http') ? '_blank' : undefined"
              :rel="
                social.href.startsWith('http')
                  ? 'noopener noreferrer'
                  : undefined
              "
              class="footer-3d footer-3d-dark footer-3d-sm footer-3d-interactive inline-flex h-10 items-center gap-1.5 rounded-lg bg-secondary px-3.5 font-montserrat text-xs font-extrabold text-foreground hover:text-secondary-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-accent"
            >
              {{ social.label }}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-3.5 w-3.5 text-secondary-accent"
                aria-hidden="true"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Bar Bawah -->
      <div
        class="flex flex-col-reverse items-center justify-between gap-4 border-t border-secondary pt-6 sm:flex-row"
      >
        <p class="font-poppins text-xs sm:text-sm text-primary">
          © 2027 Widy Saputra
        </p>

        <button
          type="button"
          @click="scrollToTop"
          aria-label="Kembali ke atas"
          class="footer-3d footer-3d-dark footer-3d-sm footer-3d-interactive inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-secondary px-3.5 font-montserrat text-xs font-extrabold text-foreground hover:text-secondary-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-accent"
        >
          Ke atas
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="h-3.5 w-3.5 text-secondary-accent"
            aria-hidden="true"
          >
            <path d="m5 12 7-7 7 7" />
            <path d="M12 19V5" />
          </svg>
        </button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* Membuat latar footer penuh selebar monitor meski berada di dalam wrapper max-w-* */
.footer-full-bleed {
  width: 100vw;
  flex-shrink: 0;
  margin-left: calc(50% - 50vw);
}

/* Efek 3D keycap disesuaikan khusus untuk latar gelap bg-footer (#0e0e0f) */
.footer-3d {
  --btn-depth: 4px;
  --btn-side: #11151b;
  --btn-rim: rgba(255, 255, 255, 0.14);
  --btn-outline: #050608;
  box-shadow:
    inset 0 1.5px 0 0 var(--btn-rim),
    0 var(--btn-depth) 0 0 var(--btn-side),
    0 0 0 2px var(--btn-outline),
    0 var(--btn-depth) 0 2px var(--btn-outline),
    0 calc(var(--btn-depth) + 6px) 14px -4px rgba(0, 0, 0, 0.55);
}

.footer-3d-accent {
  --btn-side: #2f74cc;
  --btn-rim: rgba(255, 255, 255, 0.5);
  --btn-outline: #050608;
}

.footer-3d-dark {
  --btn-side: #11151b;
  --btn-rim: rgba(255, 255, 255, 0.14);
  --btn-outline: #050608;
}

.footer-3d-sm {
  --btn-depth: 3px;
}

.footer-3d-interactive {
  transition:
    transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 140ms cubic-bezier(0.2, 0.8, 0.2, 1),
    color 140ms ease;
}

.footer-3d-interactive:hover {
  --btn-depth: 6px;
  transform: translateY(-2px);
}

.footer-3d-interactive:active {
  --btn-depth: 1px;
  transform: translateY(3px);
  box-shadow:
    inset 0 2px 2px 0 rgba(0, 0, 0, 0.35),
    0 var(--btn-depth) 0 0 var(--btn-side),
    0 0 0 2px var(--btn-outline),
    0 var(--btn-depth) 0 2px var(--btn-outline),
    0 2px 6px -2px rgba(0, 0, 0, 0.5);
}

.footer-3d-sm.footer-3d-interactive:hover {
  --btn-depth: 4px;
  transform: translateY(-1px);
}

.footer-3d-sm.footer-3d-interactive:active {
  --btn-depth: 1px;
  transform: translateY(2px);
}
</style>
