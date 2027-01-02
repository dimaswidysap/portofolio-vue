<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import gsap from "gsap";

const router = useRouter();
// [DIUBAH] Menggunakan 2 ref untuk lingkaran accent biru & foreground
const circleAccentRef = ref<HTMLElement | null>(null);
const circleForegroundRef = ref<HTMLElement | null>(null);
let isTransitioning = false;
let removeGuard: (() => void) | null = null;

onMounted(() => {
  removeGuard = router.beforeEach((to, from, next) => {
    // Abaikan saat pertama kali membuka website atau pindah ke route yang sama
    if (
      from.matched.length === 0 ||
      to.fullPath === from.fullPath ||
      !circleAccentRef.value ||
      !circleForegroundRef.value ||
      isTransitioning
    ) {
      next();
      return;
    }

    isTransitioning = true;

    // [DIUBAH] Timeline GSAP untuk 2 lingkaran berurutan
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set([circleAccentRef.value, circleForegroundRef.value], {
          autoAlpha: 0,
        });
        isTransitioning = false;
      },
    });

    // Pastikan keduanya mulai dari scale 0 & terlihat
    tl.set([circleAccentRef.value, circleForegroundRef.value], {
      scale: 0,
      autoAlpha: 1,
    })
      // Tahap 1: Lingkaran accent biru membesar lebih dulu
      .to(circleAccentRef.value, {
        scale: 1,
        duration: 0.45,
        ease: "power3.inOut",
      })
      // Diikuti lingkaran foreground
      .to(
        circleForegroundRef.value,
        {
          scale: 1,
          duration: 0.45,
          ease: "power3.inOut",
        },
        "<0.12",
      )
      // Tahap 2: Ganti halaman tepat saat layar tertutup penuh
      .call(() => {
        next();
      })
      // Jeda singkat agar DOM halaman baru selesai dirender
      .to({}, { duration: 0.1 })
      // Tahap 3: Lingkaran foreground mengecil lebih dulu
      .to(circleForegroundRef.value, {
        scale: 0,
        duration: 0.45,
        ease: "power3.inOut",
      })
      // Diikuti lingkaran accent biru
      .to(
        circleAccentRef.value,
        {
          scale: 0,
          duration: 0.45,
          ease: "power3.inOut",
        },
        "<0.12",
      );
  });
});

onUnmounted(() => {
  if (removeGuard) removeGuard();
});
</script>

<template>
  <div
    class="pointer-events-none fixed inset-0 z-9999 flex items-center justify-center overflow-hidden"
    aria-hidden="true"
  >
    <!-- [TAMBAHAN] Lingkaran 1: Accent Biru -->
    <div
      ref="circleAccentRef"
      class="absolute h-[150vmax] w-[150vmax] shrink-0 scale-0 rounded-full bg-secondary-accent opacity-0 will-change-transform"
    ></div>

    <!-- [TAMBAHAN] Lingkaran 2: Foreground (menyusul di depan accent biru) -->
    <div
      ref="circleForegroundRef"
      class="absolute h-[150vmax] w-[150vmax] shrink-0 scale-0 rounded-full bg-foreground opacity-0 will-change-transform"
    ></div>
  </div>
</template>
