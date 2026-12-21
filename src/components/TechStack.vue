<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import Myrrh from "./Myrrh.vue";
import { techStack, type TechItem } from "@/constants/tech-stack.ts";
const box =
  "inline-flex h-2 aspect-square bg-foreground absolute rounded-full bg-secondary-accent";
const ROTATION_INTERVAL_MS = 2200;

const activeIndex = ref<number>(0);
let cycleTimer: ReturnType<typeof setInterval> | null = null;

const activeTech = computed<TechItem | undefined>(() => {
  return techStack[activeIndex.value];
});

const formatOrder = (index: number): string => {
  return String(index + 1).padStart(2, "0");
};

const nextTech = (): void => {
  if (techStack.length <= 1) return;
  activeIndex.value = (activeIndex.value + 1) % techStack.length;
};

const stopCycle = (): void => {
  if (cycleTimer !== null) {
    clearInterval(cycleTimer);
    cycleTimer = null;
  }
};

const startCycle = (): void => {
  stopCycle();
  if (techStack.length <= 1) return;

  cycleTimer = setInterval(nextTech, ROTATION_INTERVAL_MS);
};

onMounted(() => {
  startCycle();
});

onBeforeUnmount(() => {
  stopCycle();
});
</script>

<template>
  <section
    class="pt-40 md:pt-64 px-5 pb-10 w-full flex items-end justify-center relative"
  >
    <section
      class="relative z-2 h-55 w-full max-w-160 bg-secondary-accent outline-2 outline-secondary rounded-3xl overflow-hidden"
    >
      <Myrrh />
      <Myrrh class="right-0" />
      <Myrrh class="bottom-0" />
      <Myrrh class="bottom-0 right-0" />

      <section
        class="pointer-events-none select-none absolute inset-0 flex h-full w-full flex-col items-center justify-between px-14 py-4"
        aria-label="Teknologi yang digunakan"
      >
        <!-- Indeks atas -->
        <p
          v-if="techStack.length > 0"
          class="font-montserrat text-[10px] font-bold uppercase tracking-[0.22em] text-background/75"
        >
          {{ formatOrder(activeIndex) }} /
          {{ formatOrder(techStack.length - 1) }}
        </p>

        <!-- Area ikon & nama teknologi bergantian secara infinite -->
        <div class="flex w-full flex-1 items-center justify-center">
          <Transition
            appear
            name="tech-swap"
            mode="out-in"
            :duration="{ enter: 660, leave: 280 }"
          >
            <div
              v-if="activeTech"
              :key="activeIndex"
              class="flex flex-col items-center justify-center gap-2.5 text-center"
            >
              <!-- Ikon SVG (muncul pertama) -->
              <span
                class="tech-icon inline-flex h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem] items-center justify-center rounded-2xl border-2 border-secondary bg-foreground p-3.5 text-background shadow-[0_4px_0_0_var(--color-secondary)] [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
                v-html="activeTech.iconSvg"
              ></span>

              <!-- Nama teknologi (menyusul di bawah ikon) -->
              <p
                class="tech-name font-lilita text-xl sm:text-2xl md:text-3xl leading-none tracking-wide text-background"
              >
                {{ activeTech.name }}
              </p>
            </div>
          </Transition>
        </div>

        <!-- Indikator urutan (non-interaktif, hanya visual) -->
        <div
          v-if="techStack.length > 1"
          class="flex items-center justify-center gap-1.5"
          aria-hidden="true"
        >
          <span
            v-for="(_, index) in techStack"
            :key="index"
            class="h-1.5 rounded-full transition-all duration-300"
            :class="
              activeIndex === index
                ? 'w-5 bg-background'
                : 'w-1.5 bg-background/35'
            "
          ></span>
        </div>
      </section>

      <section
        class="absolute flex items-center justify-between px-3.5 h-full w-full inset-0 md:px-10"
      >
        <span
          class="inline-flex relative gap-0.5 flex-col items-center text-xl md:text-3xl font-lilita font-black"
          ><p>I'M GOOD</p>
          <p>AT</p>
          <span
            class="h-full w-full absolute inset-0 border-2 border-background scale-115 rotate-3"
          >
            <span :class="box" class="-translate-y-1/2 -translate-x-1/2"></span>
            <span
              :class="box"
              class="translate-y-1/2 -translate-x-1/2 bottom-0"
            ></span>
            <span
              :class="box"
              class="-translate-y-1/2 translate-x-1/2 right-0"
            ></span>
            <span
              :class="box"
              class="translate-y-1/2 translate-x-1/2 right-0 bottom-0"
            ></span>
          </span>
        </span>
        <span class="inline-flex justify-center items-center h-16 aspect-video">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 24"
            fill="currentColor"
            class="h-14 md:h-24 w-auto text-background"
            aria-hidden="true"
          >
            <!-- Kepala panah bold -->
            <path
              d="M12.2 3.6c.5-.5 1.3-.1 1.3.6V8h2c.6 0 1 .4 1 1v6c0 .6-.4 1-1 1h-2v3.8c0 .7-.8 1.1-1.3.6L3.1 12.7c-.4-.4-.4-1 0-1.4L12.2 3.6Z"
            />
            <!-- Segmen putus-putus -->
            <rect x="18.5" y="8" width="4.5" height="8" rx="1" />
            <rect x="25" y="8" width="4" height="8" rx="1" />
          </svg>
        </span>
      </section>
    </section>
  </section>
</template>

<style scoped>
/* Masuk berurutan: ikon muncul dulu (0ms), nama menyusul (260ms) */
.tech-swap-enter-active .tech-icon {
  animation: tech-icon-in 420ms cubic-bezier(0.22, 1.32, 0.36, 1) both;
}

.tech-swap-enter-active .tech-name {
  animation: tech-name-in 380ms cubic-bezier(0.16, 1, 0.3, 1) 260ms both;
}

/* Keluar ringkas sebelum teknologi berikutnya masuk */
.tech-swap-leave-active .tech-name {
  animation: tech-out 200ms ease-in both;
}

.tech-swap-leave-active .tech-icon {
  animation: tech-out 220ms ease-in 50ms both;
}

@keyframes tech-icon-in {
  0% {
    opacity: 0;
    transform: translateY(14px) scale(0.72);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes tech-name-in {
  0% {
    opacity: 0;
    transform: translateY(12px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes tech-out {
  0% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  100% {
    opacity: 0;
    transform: translateY(-10px) scale(0.94);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tech-swap-enter-active .tech-icon,
  .tech-swap-enter-active .tech-name,
  .tech-swap-leave-active .tech-icon,
  .tech-swap-leave-active .tech-name {
    animation-duration: 0.01ms !important;
    animation-delay: 0ms !important;
  }
}
</style>
