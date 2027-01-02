<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, watch } from "vue";
import { useRoute } from "vue-router";
import Lenis from "lenis";
// [TAMBAHAN] Import komponen transisi lingkaran
import PageTransition from "@/components/PageTransition.vue";

const route = useRoute();

let lenis: Lenis | null = null;
let rafId: number | null = null;

const raf = (time: number) => {
  lenis?.raf(time);
  rafId = requestAnimationFrame(raf);
};

onMounted(() => {
  lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
  });

  rafId = requestAnimationFrame(raf);
});

watch(
  () => route.fullPath,
  async () => {
    await nextTick();
    if (route.hash && document.querySelector(route.hash)) {
      lenis?.scrollTo(route.hash);
    } else {
      lenis?.scrollTo(0, { immediate: true });
    }
  },
);

onUnmounted(() => {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
  }
  lenis?.destroy();
  lenis = null;
});
</script>

<template>
  <!-- [TAMBAHAN] Overlay transisi halaman lingkaran -->
  <PageTransition />

  <main class="bg-background overflow-clip">
    <RouterView />
  </main>
</template>
