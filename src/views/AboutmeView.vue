<script setup lang="ts">
import {
  markRaw,
  onBeforeUnmount,
  onMounted,
  ref,
  type Component,
  type ComponentPublicInstance,
} from "vue";
import AboutGallery from "@/components/AboutGallery.vue";
import AboutProfile from "@/components/AboutProfile.vue";
import AboutEducation from "@/components/AboutEducation.vue";
import AboutExperience from "@/components/AboutExperience.vue";
import AboutCertificates from "@/components/AboutCertificates.vue";

interface StackedSection {
  href: string;
  label: string;
  surfaceClass: string;
  borderClass: string;
  component: Component;
}

const stackedSections: StackedSection[] = [
  {
    href: "#galeri",
    label: "Galeri",
    surfaceClass: "bg-footer",
    borderClass: "border-t-2 border-highlight/70",
    component: markRaw(AboutGallery),
  },
  {
    href: "#profil",
    label: "Profil",
    surfaceClass: "bg-background",
    borderClass: "border-t-2 border-secondary-accent/80",
    component: markRaw(AboutProfile),
  },
  {
    href: "#pendidikan",
    label: "Pendidikan",
    surfaceClass: "bg-footer",
    borderClass: "border-t-2 border-highlight/70",
    component: markRaw(AboutEducation),
  },
  {
    href: "#pengalaman",
    label: "Pengalaman",
    surfaceClass: "bg-background",
    borderClass: "border-t-2 border-secondary-accent/80",
    component: markRaw(AboutExperience),
  },
  {
    href: "#sertifikat",
    label: "Sertifikat",
    surfaceClass: "bg-footer",
    borderClass: "border-t-2 border-highlight/70",
    component: markRaw(AboutCertificates),
  },
];

// Layer 0 = Masthead, Layer 1..5 = Galeri, Profil, Pendidikan, Pengalaman, Sertifikat
const TOTAL_LAYERS = stackedSections.length + 1;

const stickyTops = ref<number[]>(Array(TOTAL_LAYERS).fill(0));
const layerProgress = ref<number[]>(Array(TOTAL_LAYERS).fill(0));

const sentinelRefs: Array<HTMLElement | null> = Array(TOTAL_LAYERS).fill(null);
const wrapperRefs: Array<HTMLElement | null> = Array(TOTAL_LAYERS).fill(null);
const panelRefs: Array<HTMLElement | null> = Array(TOTAL_LAYERS).fill(null);

let rafId = 0;
let resizeObserver: ResizeObserver | null = null;
let reducedMotionQuery: MediaQueryList | null = null;
let prefersReducedMotion = false;

const asHtmlElement = (
  el: Element | ComponentPublicInstance | null,
): HTMLElement | null => (el instanceof HTMLElement ? el : null);

const setSentinelRef = (
  el: Element | ComponentPublicInstance | null,
  layerIndex: number,
): void => {
  sentinelRefs[layerIndex] = asHtmlElement(el);
};

const setWrapperRef = (
  el: Element | ComponentPublicInstance | null,
  layerIndex: number,
): void => {
  wrapperRefs[layerIndex] = asHtmlElement(el);
};

const setPanelRef = (
  el: Element | ComponentPublicInstance | null,
  layerIndex: number,
): void => {
  panelRefs[layerIndex] = asHtmlElement(el);
};

const formatOrder = (index: number): string =>
  String(index + 1).padStart(2, "0");

const getNavOffset = (): number => (window.innerWidth >= 768 ? 96 : 80);

const calculateStickyTops = (): void => {
  const vh = window.innerHeight || 800;
  const navOffset = getNavOffset();
  const nextTops = [...stickyTops.value];
  let changed = false;

  for (let i = 0; i < TOTAL_LAYERS; i++) {
    const panel = panelRefs[i];
    if (!panel) continue;

    const panelHeight = panel.offsetHeight;
    // Masthead sudah memiliki pt-24/pt-28 sehingga baseTop-nya 0
    const baseTop = i === 0 ? 0 : navOffset;
    const computedTop =
      panelHeight + baseTop <= vh ? baseTop : vh - panelHeight;

    if (Math.abs(nextTops[i] - computedTop) > 0.5) {
      nextTops[i] = computedTop;
      changed = true;
    }
  }

  if (changed) {
    stickyTops.value = nextTops;
  }
};

const updateOverlapProgress = (): void => {
  const vh = window.innerHeight || 800;
  const nextProgress = [...layerProgress.value];
  let changed = false;

  for (let i = 0; i < TOTAL_LAYERS - 1; i++) {
    if (prefersReducedMotion) {
      if (nextProgress[i] !== 0) {
        nextProgress[i] = 0;
        changed = true;
      }
      continue;
    }

    const currWrapper = wrapperRefs[i];
    const nextWrapper = wrapperRefs[i + 1];
    if (!currWrapper || !nextWrapper) continue;

    const currRect = currWrapper.getBoundingClientRect();
    const nextRect = nextWrapper.getBoundingClientRect();

    const startY = Math.min(vh, currRect.bottom);
    const endY = Math.max(stickyTops.value[i + 1] ?? 0, 0);
    const span = Math.max(startY - endY, 1);

    const raw = (startY - nextRect.top) / span;
    const clamped = Math.min(Math.max(raw, 0), 1);

    if (Math.abs(nextProgress[i] - clamped) > 0.0005) {
      nextProgress[i] = clamped;
      changed = true;
    }
  }

  if (nextProgress[TOTAL_LAYERS - 1] !== 0) {
    nextProgress[TOTAL_LAYERS - 1] = 0;
    changed = true;
  }

  if (changed) {
    layerProgress.value = nextProgress;
  }
};

const flushFrame = (): void => {
  rafId = 0;
  updateOverlapProgress();
};

const scheduleUpdate = (): void => {
  if (!rafId) {
    rafId = requestAnimationFrame(flushFrame);
  }
};

const handleResize = (): void => {
  calculateStickyTops();
  scheduleUpdate();
};

const handleMotionPreference = (event: MediaQueryListEvent): void => {
  prefersReducedMotion = event.matches;
  scheduleUpdate();
};

const scrollToSection = (layerIndex: number): void => {
  const sentinel = sentinelRefs[layerIndex];
  if (!sentinel) return;
  sentinel.scrollIntoView({ behavior: "smooth", block: "start" });
};

const getCardStyle = (layerIndex: number) => ({
  top: `${stickyTops.value[layerIndex] ?? 0}px`,
  zIndex: layerIndex,
});

const getPanelStyle = (layerIndex: number) => {
  const progress = prefersReducedMotion
    ? 0
    : (layerProgress.value[layerIndex] ?? 0);

  if (progress <= 0.001) {
    return {
      transform: "translate3d(0, 0, 0) scale(1)",
    };
  }

  const maxScaleDrop = layerIndex === 0 ? 0.03 : 0.04;
  const scale = 1 - progress * maxScaleDrop;
  const shiftY = -progress * 10;

  return {
    transform: `translate3d(0, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
  };
};

const getVeilOpacity = (layerIndex: number): number => {
  if (prefersReducedMotion) return 0;
  const progress = layerProgress.value[layerIndex] ?? 0;
  return Number((progress * 0.42).toFixed(3));
};

onMounted(() => {
  reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  prefersReducedMotion = reducedMotionQuery.matches;
  reducedMotionQuery.addEventListener("change", handleMotionPreference);

  if (typeof ResizeObserver !== "undefined") {
    resizeObserver = new ResizeObserver(() => {
      calculateStickyTops();
      scheduleUpdate();
    });

    panelRefs.forEach((panel) => {
      if (panel) resizeObserver?.observe(panel);
    });
  }

  calculateStickyTops();
  updateOverlapProgress();

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", handleResize, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", scheduleUpdate);
  window.removeEventListener("resize", handleResize);
  reducedMotionQuery?.removeEventListener("change", handleMotionPreference);
  resizeObserver?.disconnect();
  if (rafId) cancelAnimationFrame(rafId);
});
</script>

<template>
  <!-- Wrapper full-bleed tanpa overflow-hidden agar position: sticky tetap berjalan -->
  <div
    class="about-full-bleed relative isolate z-0 overflow-x-clip bg-background text-foreground"
  >
    <!-- Layer 0: Masthead Halaman -->
    <div
      :ref="(el) => setSentinelRef(el, 0)"
      class="h-0 w-full"
      aria-hidden="true"
    ></div>

    <div
      :ref="(el) => setWrapperRef(el, 0)"
      class="stack-card sticky w-full"
      :style="getCardStyle(0)"
    >
      <div
        :ref="(el) => setPanelRef(el, 0)"
        class="stack-panel relative w-full bg-background"
        :style="getPanelStyle(0)"
      >
        <header
          class="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-12 pt-24 sm:px-6 md:pb-16 md:pt-28 lg:flex-row lg:items-end lg:justify-between lg:px-8"
        >
          <div class="flex flex-col items-start gap-3">
            <p
              class="inline-flex items-center gap-2 font-montserrat text-xs font-bold uppercase tracking-[0.2em] text-primary"
            >
              <span
                class="inline-block h-2 w-2 bg-secondary-accent"
                aria-hidden="true"
              ></span>
              Arsip Personal • 2027
            </p>

            <h1
              class="font-lilita text-4xl leading-[1.08] tracking-wide text-foreground sm:text-5xl md:text-6xl"
            >
              Tentang
              <span
                class="relative ml-2 inline-flex rotate-[-1.5deg] border-2 border-secondary-accent px-3 py-0.5 text-secondary-accent"
              >
                Saya.
                <span
                  aria-hidden="true"
                  class="absolute left-0 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 bg-foreground"
                ></span>
                <span
                  aria-hidden="true"
                  class="absolute right-0 top-0 h-2.5 w-2.5 translate-x-1/2 -translate-y-1/2 bg-foreground"
                ></span>
                <span
                  aria-hidden="true"
                  class="absolute bottom-0 left-0 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 bg-foreground"
                ></span>
                <span
                  aria-hidden="true"
                  class="absolute bottom-0 right-0 h-2.5 w-2.5 translate-x-1/2 translate-y-1/2 bg-foreground"
                ></span>
              </span>
            </h1>

            <p
              class="max-w-xl font-poppins text-sm leading-relaxed text-primary"
            >
              Dokumentasi singkat, profil kreatif, perjalanan pendidikan,
              pengalaman kerja, serta kumpulan sertifikat yang pernah saya
              peroleh.
            </p>
          </div>

          <!-- Navigasi Lompat Antar Layer -->
          <nav aria-label="Navigasi bagian halaman Tentang Saya">
            <ul class="flex flex-wrap gap-2">
              <li v-for="(section, index) in stackedSections" :key="index">
                <a
                  :href="section.href"
                  class="inline-flex items-center gap-1.5 rounded-lg border-2 border-highlight/60 bg-secondary px-3 py-1.5 font-montserrat text-[11px] font-bold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-secondary-accent hover:text-secondary-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-accent"
                  @click.prevent="scrollToSection(index + 1)"
                >
                  <span class="text-secondary-accent">
                    {{ formatOrder(index) }}
                  </span>
                  {{ section.label }}
                </a>
              </li>
            </ul>
          </nav>
        </header>

        <!-- Veil gelap halus saat mulai tertutup Card 01 -->
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 z-20 bg-footer"
          :style="{ opacity: getVeilOpacity(0) }"
        ></div>
      </div>
    </div>

    <!-- Layer 1..5: Sticky Stacking Cards -->
    <template v-for="(section, index) in stackedSections" :key="index">
      <!-- Sentinel normal-flow untuk target scroll tombol navigasi -->
      <div
        :ref="(el) => setSentinelRef(el, index + 1)"
        class="h-0 w-full scroll-mt-20 md:scroll-mt-24"
        aria-hidden="true"
      ></div>

      <div
        :ref="(el) => setWrapperRef(el, index + 1)"
        class="stack-card sticky w-full"
        :style="getCardStyle(index + 1)"
      >
        <div
          :ref="(el) => setPanelRef(el, index + 1)"
          class="stack-panel relative w-full rounded-t-[1.75rem] shadow-[0_-22px_50px_rgba(14,14,15,0.65)] sm:rounded-t-[2.25rem]"
          :class="[section.surfaceClass, section.borderClass]"
          :style="getPanelStyle(index + 1)"
        >
          <!-- Strip Indeks Tepi Atas Card -->
          <div
            class="mx-auto flex w-full max-w-6xl items-center justify-between border-b border-secondary/70 px-4 py-3 sm:px-6 lg:px-8"
          >
            <div
              class="inline-flex items-center gap-2 font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-primary"
            >
              <span
                class="inline-block h-1.5 w-1.5 bg-secondary-accent"
                aria-hidden="true"
              ></span>
              <span> {{ formatOrder(index) }} — {{ section.label }} </span>
            </div>

            <span
              class="font-montserrat text-[10px] font-bold tracking-[0.18em] text-primary/60"
              aria-hidden="true"
            >
              LAYER {{ formatOrder(index) }} /
              {{ formatOrder(stackedSections.length - 1) }}
            </span>
          </div>

          <!-- Konten Komponen -->
          <div
            class="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8"
            :class="
              index === stackedSections.length - 1
                ? 'pb-20 sm:pb-28'
                : 'pb-16 sm:pb-24'
            "
          >
            <component :is="section.component" />
          </div>

          <!-- Veil gelap halus saat mulai tertutup card berikutnya -->
          <div
            v-if="index < stackedSections.length - 1"
            aria-hidden="true"
            class="pointer-events-none absolute inset-0 z-20 rounded-t-[inherit] bg-footer"
            :style="{ opacity: getVeilOpacity(index + 1) }"
          ></div>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
/* Full-bleed breakout agar lebar card mengikuti monitor */
.about-full-bleed {
  width: 100vw;
  flex-shrink: 0;
  margin-left: calc(50% - 50vw);
}

.stack-card {
  will-change: transform;
}

.stack-panel {
  transform-origin: center center;
  will-change: transform;
}

@media (prefers-reduced-motion: reduce) {
  .stack-panel {
    transform: none !important;
  }
}
</style>
