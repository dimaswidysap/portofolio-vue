<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
const charFirst =
  "https://ik.imagekit.io/cji82ds3u/illustrator/hellcatmobil.webp";
const charSecond =
  "https://ik.imagekit.io/cji82ds3u/illustrator/moonknight.webp";
import CardIllustrator from "@/components/CardIllustrator.vue";

const bgText = "PORTOFOLIO 2027";
const bgTextStyle =
  "text-7xl px-8 font-lilita font-black text-foreground tracking-tight";

const wrapperRef = ref<HTMLElement | null>(null);
const heroRef = ref<HTMLElement | null>(null);
const scrollOffset = ref(0);
const progress = ref(0);

let rafId = 0;

const updateParallax = () => {
  rafId = 0;
  if (!wrapperRef.value || !heroRef.value) return;

  const rect = wrapperRef.value.getBoundingClientRect();
  const heroHeight = heroRef.value.offsetHeight || window.innerHeight;
  const clamped = Math.min(Math.max(0, -rect.top), heroHeight);

  scrollOffset.value = clamped;
  progress.value = heroHeight > 0 ? clamped / heroHeight : 0;
};

const onScroll = () => {
  if (!rafId) {
    rafId = requestAnimationFrame(updateParallax);
  }
};

const marqueeParallaxStyle = computed(() => ({
  transform: `translate3d(0, ${scrollOffset.value * 0.12}px, 0)`,
}));

const charFirstParallaxStyle = computed(() => ({
  transform: `translate3d(0, ${scrollOffset.value * 0.28}px, 0) scale(${1 - progress.value * 0.05})`,
}));

const charSecondParallaxStyle = computed(() => ({
  transform: `translate3d(0, ${scrollOffset.value * 0.16}px, 0) scale(${1 - progress.value * 0.03})`,
}));

onMounted(() => {
  updateParallax();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
  if (rafId) cancelAnimationFrame(rafId);
});
</script>

<template>
  <!-- Wrapper tanpa overflow-hidden agar sticky tetap bekerja -->
  <div ref="wrapperRef" class="illustrator-full-bleed relative">
    <!-- Hero display dibuat sticky di z-0 (lebar penuh monitor, stacking context terpisah) -->
    <section
      ref="heroRef"
      class="sticky top-0 z-0 h-[110vh] w-full lg:h-auto overflow-hidden"
    >
      <section
        class="absolute md:hidden h-full w-full inset-0 pointer-events-none flex flex-col mt-32 will-change-transform"
        :style="marqueeParallaxStyle"
      >
        <!-- Marquee 1 (Bergerak ke Kiri) -->
        <div class="w-full overflow-hidden flex items-center">
          <div class="marquee-track flex whitespace-nowrap">
            <!-- Set Teks 1 -->
            <div class="flex items-center shrink-0">
              <p :class="bgTextStyle">{{ bgText }}</p>
              <p :class="bgTextStyle">{{ bgText }}</p>
              <p :class="bgTextStyle">{{ bgText }}</p>
              <p :class="bgTextStyle">{{ bgText }}</p>
            </div>
            <!-- Set Teks 2 (Duplikat untuk efek looping tanpa putus) -->
            <div class="flex items-center shrink-0" aria-hidden="true">
              <p :class="bgTextStyle">{{ bgText }}</p>
              <p :class="bgTextStyle">{{ bgText }}</p>
              <p :class="bgTextStyle">{{ bgText }}</p>
              <p :class="bgTextStyle">{{ bgText }}</p>
            </div>
          </div>
        </div>

        <!-- Marquee 2 (Bergerak ke Kanan / Berlawanan Arah) -->
        <div class="w-full overflow-hidden flex items-center mt-2">
          <div class="marquee-track-reverse flex whitespace-nowrap">
            <!-- Set Teks 1 -->
            <div class="flex items-center shrink-0">
              <p :class="bgTextStyle">{{ bgText }}</p>
              <p :class="bgTextStyle">{{ bgText }}</p>
              <p :class="bgTextStyle">{{ bgText }}</p>
              <p :class="bgTextStyle">{{ bgText }}</p>
            </div>
            <!-- Set Teks 2 (Duplikat untuk efek looping tanpa putus) -->
            <div class="flex items-center shrink-0" aria-hidden="true">
              <p :class="bgTextStyle">{{ bgText }}</p>
              <p :class="bgTextStyle">{{ bgText }}</p>
              <p :class="bgTextStyle">{{ bgText }}</p>
              <p :class="bgTextStyle">{{ bgText }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Wrapper konten karakter (lebar & rasio tetap terkunci max-w-7xl) -->
      <div
        class="relative mx-auto h-full w-full max-w-7xl lg:aspect-16/10 lg:h-auto"
      >
        <!-- karakter pertama -->
        <section
          class="w-full h-full absolute inset-0 will-change-transform"
          :style="charFirstParallaxStyle"
        >
          <figure
            class="relative w-full lg:h-full lg:w-max aspect-square mt-20 lg:mt-0"
          >
            <span
              class="absolute hidden md:flex mt-10 text-[6pc] lg:translate-x-1/4 lg:mt-40 ml-10 lg:ml-4 font-lilita left-0 text-foreground"
              ><p
                class="px-2 lg:z-2 relative border-secondary-accent rotate-6 lg:rotate-2 border-2 inline-flex"
              >
                2027
                <span
                  class="inline-flex h-5 aspect-square absolute bg-foreground top-0 left-0 -translate-1/2 -translate-y-1/2"
                ></span>
                <span
                  class="inline-flex h-5 aspect-square absolute bg-foreground bottom-0 left-0 -translate-1/2 translate-y-1/2"
                ></span>
                <span
                  class="inline-flex h-5 aspect-square absolute bg-foreground top-0 right-0 translate-1/2 -translate-y-1/2"
                ></span>
                <span
                  class="inline-flex h-5 aspect-square absolute bg-foreground bottom-0 right-0 translate-1/2 translate-y-1/2"
                ></span></p
            ></span>
            <img
              :src="charFirst"
              alt="charFirst"
              class="object-cover scale-150 lg:scale-100 anim-char-first"
            />
          </figure>
        </section>

        <!-- karakter kedua -->
        <section
          class="w-full h-full absolute inset-0 flex justify-end items-end will-change-transform"
          :style="charSecondParallaxStyle"
        >
          <figure
            class="w-full lg:h-full lg:w-max aspect-square relative flex justify-center lg:justify-start lg:items-center"
          >
            <span
              class="inline-flex w-[70%] md:w-1/2 md:translate-y-1/5 aspect-square lg:translate-x-1/5 bg-background blur-2xl rounded-4xl rotate-45 absolute"
            ></span>
            <img
              :src="charSecond"
              alt="charSecond"
              class="relative z-1 object-cover anim-char-second"
            />
          </figure>
        </section>
      </div>

      <!-- Overlay gelap halus penuh selebar monitor saat mulai tertutup card -->
      <div
        class="absolute inset-0 z-3 pointer-events-none bg-black"
        :style="{ opacity: progress * 0.35 }"
      ></div>
    </section>

    <!-- Card naik dan menutupi hero -->
    <CardIllustrator />
  </div>
</template>

<style scoped>
/* Membuat area hero penuh selebar monitor meski berada di dalam wrapper max-w-* */
.illustrator-full-bleed {
  width: 100vw;
  flex-shrink: 0;
  margin-left: calc(50% - 50vw);
}

/* Animasi Text Marquee ke Kiri */
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-scroll 30s linear infinite;
}

@keyframes marquee-scroll {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-50%);
  }
}

/* Animasi Text Marquee ke Kanan (Berlawanan) */
.marquee-track-reverse {
  display: flex;
  width: max-content;
  animation: marquee-scroll-reverse 30s linear infinite;
}

@keyframes marquee-scroll-reverse {
  0% {
    transform: translateX(-50%);
  }
  100% {
    transform: translateX(0%);
  }
}

/* Animasi karakter pertama (mengapung & sedikit zoom halus) */
.anim-char-first {
  animation: char-first-float 5s ease-in-out infinite;
}

@keyframes char-first-float {
  0%,
  100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-15px) scale(1);
  }
}

/* Animasi karakter kedua (mengapung berlawanan arah & miring halus) */
.anim-char-second {
  transform-origin: bottom center;
  animation: char-second-float 6s ease-in-out infinite;
}

@keyframes char-second-float {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-8px) rotate(1.2deg);
  }
}
</style>
