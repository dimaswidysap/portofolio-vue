<template>
  <!-- Mengikuti penuh ukuran dan bentuk container induk -->
  <div ref="containerRef" class="relative w-full h-full overflow-hidden">
    <!-- Area Konten di Belakang Rolling Door (Slot) -->
    <div class="w-full h-full">
      <slot />
    </div>

    <!-- Bilah Besi Rolling Door (Overlay Penutup) -->
    <div
      ref="doorRef"
      class="absolute top-0 inset-x-0 z-20 h-full origin-top shadow-[0_12px_20px_rgba(0,0,0,0.45)] pointer-events-none"
    >
      <!-- Bayangan lengkungan gulungan di bagian atas -->
      <div
        class="absolute top-0 inset-x-0 h-5 bg-linear-to-b from-black/50 via-black/15 to-transparent pointer-events-none z-20"
      ></div>

      <!-- Tekstur Bilah Rolling Door (Slats) -->
      <div
        class="w-full h-full rolling-door-slats border-b-[5px] border-stone-600 relative"
      >
        <!-- Gagang / Kunci Tengah -->
        <div
          v-if="showLock"
          class="absolute left-1/2 -translate-x-1/2 top-[52%] w-16 h-2.5 bg-neutral-900 rounded-xs border border-neutral-600 shadow-[inset_0_1px_2px_rgba(255,255,255,0.2),0_2px_3px_rgba(0,0,0,0.5)] flex items-center justify-between px-1"
        >
          <div class="w-1.5 h-1.5 rounded-full bg-neutral-500"></div>
          <div class="w-6 h-0.5 bg-neutral-700 rounded"></div>
        </div>

        <!-- Plat Kecil Bawah -->
        <div
          v-if="showBottomPlate"
          class="absolute left-1/2 -translate-x-1/2 bottom-1 w-8 h-1.5 bg-stone-300/80 border border-stone-500/50 rounded-[1px]"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from "vue";
import gsap from "gsap";

const props = withDefaults(
  defineProps<{
    modelValue?: boolean;
    openHeight?: number;
    duration?: number;
    delay?: number;
    showLock?: boolean;
    showBottomPlate?: boolean;
  }>(),
  {
    modelValue: false,
    openHeight: 0,
    duration: 0.9,
    delay: 0,
    showLock: true,
    showBottomPlate: true,
  },
);

const doorRef = ref<HTMLElement | null>(null);

const animateDoor = (isOpen: boolean, immediate = false) => {
  if (!doorRef.value) return;

  const targetHeight = isOpen ? `${props.openHeight}%` : "100%";

  if (immediate) {
    gsap.set(doorRef.value, { height: targetHeight });
    return;
  }

  gsap.to(doorRef.value, {
    height: targetHeight,
    duration: props.duration,
    delay: isOpen ? props.delay : 0,
    ease: "power3.inOut",
  });
};

onMounted(() => {
  animateDoor(props.modelValue, true);
});

watch(
  () => props.modelValue,
  (isOpen) => {
    animateDoor(isOpen);
  },
);
</script>

<style scoped>
.rolling-door-slats {
  background-color: #d6cdc2;
  background-image: repeating-linear-gradient(
    to bottom,
    #e5dfd6 0px,
    #dfd8ce 4px,
    #c5bbb0 8px,
    #a89e93 10px,
    #f0ebe3 11px,
    #e5dfd6 14px
  );
}
</style>
