<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HomeChar from "@/components/HomeChar.vue";
import Carousel from "@/components/Carousel.vue";
import TechStack from "@/components/TechStack.vue";

gsap.registerPlugin(ScrollTrigger);
const bgFire = "https://ik.imagekit.io/cji82ds3u/illustrator/bgapiv2.webp";

const letterStyles = [
  "-rotate-6",
  "-translate-y-2 scale-110 rotate-2",
  "rotate-6 scale-105",
  "-rotate-3 translate-y-1",
];

const widyLetters = ["W", "I", "D", "Y"];
const widyLetterRefs = ref<HTMLElement[]>([]);
let gsapCtx: gsap.Context | null = null;

const fireSectionRef = ref<HTMLElement | null>(null);
const fireBgRef = ref<HTMLElement | null>(null);

onMounted(() => {
  if (fireSectionRef.value) {
    gsapCtx = gsap.context(() => {
      if (fireBgRef.value) {
        gsap.fromTo(
          fireBgRef.value,
          { yPercent: -50 },
          {
            yPercent: -30,
            ease: "none",
            scrollTrigger: {
              trigger: fireSectionRef.value,
              start: "top top",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      if (widyLetterRefs.value.length) {
        widyLetterRefs.value.forEach((el) => {
          if (!el) return;
          gsap.to(el, {
            x: () => gsap.utils.random(-260, 260),
            y: () => gsap.utils.random(-220, 220),
            rotation: () => gsap.utils.random(-120, 120),
            scale: () => gsap.utils.random(0.6, 1.45),
            opacity: 0,
            ease: "none",
            scrollTrigger: {
              trigger: fireSectionRef.value,
              start: "top top",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });
      }
    }, fireSectionRef.value);
  }
});

onUnmounted(() => {
  gsapCtx?.revert();
});
</script>

<template>
  <div class="home-full-bleed overflow-x-clip">
    <section ref="fireSectionRef" class="relative h-screen w-full">
      <div
        ref="fireBgRef"
        class="pointer-events-none -translate-y-1/2 absolute inset-x-0 top-0 h-[200vh] w-full will-change-transform"
      >
        <!-- [DIUBAH] object-cover object-center agar di smartphone tetap penuh di tengah & tidak gepeng -->
        <img
          :src="bgFire"
          alt="fire-background"
          class="h-full w-full object-cover object-center lg:object-fill translate-y-[5%] lg:translate-y-0"
        />
      </div>

      <!-- [TAMBAHAN] Teks besar WIDY di tengah hero section -->
      <div
        class="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-4"
        aria-label="WIDY"
      >
        <h1
          class="flex items-center justify-center gap-2 font-montserrat text-[clamp(5.5rem,20vw,16rem)] font-black leading-none tracking-tight sm:gap-4"
        >
          <span
            v-for="(letter, index) in widyLetters"
            :key="index"
            :ref="
              (el) => {
                if (el) widyLetterRefs[index] = el as HTMLElement;
              }
            "
            :class="[
              'widy-letter font-lilita pointer-events-auto inline-block select-none will-change-transform',
              letterStyles[index],
            ]"
          >
            {{ letter }}
          </span>
        </h1>
      </div>
    </section>

    <!-- ==================== SEKILAS KEAHLIAN ==================== -->
    <section class="relative h-[120vh] w-full">
      <!-- Overlay Card Keahlian (pointer-events-none agar HomeChar & Carousel tetap bisa berinteraksi) -->
      <section
        class="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4"
      >
        <div
          class="home-3d pointer-events-auto relative z-10 flex w-full max-w-xs flex-col gap-3 rounded-3xl bg-foreground p-4 text-background sm:max-w-sm sm:p-5"
        >
          <!-- Illustrator -->
          <RouterLink
            to="/illustrator"
            class="group flex items-center gap-3.5 rounded-2xl p-2 transition-colors hover:bg-background/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-accent"
          >
            <span
              class="home-3d home-3d-dark home-3d-sm inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background text-secondary-accent transition-transform duration-200 group-hover:-translate-y-0.5"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-6 w-6"
                aria-hidden="true"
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
            </span>

            <div class="flex flex-col">
              <span
                class="font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-background/60"
              >
                Vector &amp; Visual
              </span>
              <p
                class="mt-0.5 font-montserrat text-xl font-black leading-none text-background"
              >
                Illustrator
              </p>
            </div>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="ml-auto h-4 w-4 text-background/40 transition-all duration-200 group-hover:translate-x-1 group-hover:text-secondary-accent"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </RouterLink>

          <!-- Pemisah -->
          <div class="relative flex items-center px-1">
            <div class="grow border-t border-background/15"></div>
            <span
              class="mx-3 rounded-md bg-secondary-accent px-2 py-0.5 font-montserrat text-[11px] font-black text-background"
            >
              &amp;
            </span>
            <div class="grow border-t border-background/15"></div>
          </div>

          <!-- Front-End -->
          <RouterLink
            to="/Frontend"
            class="group flex flex-row-reverse items-center gap-3.5 rounded-2xl p-2 text-right transition-colors hover:bg-background/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-accent"
          >
            <span
              class="home-3d home-3d-dark home-3d-sm inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background text-secondary-accent transition-transform duration-200 group-hover:-translate-y-0.5"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-6 w-6"
                aria-hidden="true"
              >
                <polyline points="8 6 2 12 8 18" />
                <line x1="14" y1="4" x2="10" y2="20" />
                <polyline points="16 18 22 12 16 6" />
              </svg>
            </span>

            <div class="flex flex-col">
              <span
                class="font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-background/60"
              >
                Web Development
              </span>
              <p
                class="mt-0.5 font-montserrat text-xl font-black leading-none text-background"
              >
                Front-End
              </p>
            </div>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="mr-auto h-4 w-4 text-background/40 transition-all duration-200 group-hover:-translate-x-1 group-hover:text-secondary-accent"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </RouterLink>
        </div>
      </section>

      <!-- Layer Karakter & Carousel (bawaan) -->
      <HomeChar />
      <Carousel />
    </section>
  </div>

  <TechStack />
</template>

<style scoped>
/* Membuat wrapper Home penuh selebar monitor meski berada di dalam container max-w-* */
.home-full-bleed {
  width: 100vw;
  flex-shrink: 0;
  margin-left: calc(50% - 50vw);
}

.widy-letter {
  color: var(--color-secondary-accent);
  -webkit-text-stroke: 2.5px var(--color-foreground);
  paint-order: stroke fill;
  text-shadow:
    1px 1px 0 var(--color-foreground),
    2px 2px 0 var(--color-foreground),
    3px 3px 0 var(--color-foreground),
    4px 4px 0 var(--color-foreground),
    5px 5px 0 var(--color-foreground),
    6px 6px 0 var(--color-foreground),
    8px 12px 18px rgba(0, 0, 0, 0.45);
  transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

@media (min-width: 768px) {
  .widy-letter {
    -webkit-text-stroke: 3.5px var(--color-foreground);
    text-shadow:
      1px 1px 0 var(--color-foreground),
      2px 2px 0 var(--color-foreground),
      3px 3px 0 var(--color-foreground),
      4px 4px 0 var(--color-foreground),
      5px 5px 0 var(--color-foreground),
      6px 6px 0 var(--color-foreground),
      7px 7px 0 var(--color-foreground),
      8px 8px 0 var(--color-foreground),
      9px 9px 0 var(--color-foreground),
      10px 10px 0 var(--color-foreground),
      12px 18px 24px rgba(0, 0, 0, 0.575);
  }
}

.widy-letter:hover {
  transform: translateY(-6px);
}

/* Efek 3D keycap/balok selaras dengan Navbar & Footer */
.home-3d {
  --btn-depth: 5px;
  --btn-side: #c2bfb6;
  --btn-rim: rgba(255, 255, 255, 0.92);
  --btn-outline: var(--color-background);
  box-shadow:
    inset 0 2px 0 0 var(--btn-rim),
    0 var(--btn-depth) 0 0 var(--btn-side),
    0 0 0 2px var(--btn-outline),
    0 var(--btn-depth) 0 2px var(--btn-outline),
    0 calc(var(--btn-depth) + 8px) 18px -6px rgba(0, 0, 0, 0.45);
}

.home-3d-photo {
  box-shadow:
    0 4px 0 0 #0b0e13,
    0 0 0 2px var(--color-background),
    0 4px 0 2px var(--color-background);
}

.home-3d-accent {
  --btn-side: #2f74cc;
  --btn-rim: rgba(255, 255, 255, 0.52);
}

.home-3d-dark {
  --btn-side: #090b0f;
  --btn-rim: rgba(255, 255, 255, 0.16);
  --btn-outline: #090b0f;
}

.home-3d-sm {
  --btn-depth: 3px;
}

.home-3d-interactive {
  transition:
    transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 140ms cubic-bezier(0.2, 0.8, 0.2, 1),
    background-color 140ms ease,
    color 140ms ease;
}

.home-3d-interactive:hover {
  --btn-depth: 5px;
  transform: translateY(-2px);
}

.home-3d-interactive:active {
  --btn-depth: 1px;
  transform: translateY(2px);
  box-shadow:
    inset 0 2px 2px 0 rgba(24, 28, 35, 0.24),
    0 var(--btn-depth) 0 0 var(--btn-side),
    0 0 0 2px var(--btn-outline),
    0 var(--btn-depth) 0 2px var(--btn-outline),
    0 2px 6px -2px rgba(0, 0, 0, 0.4);
}
</style>
