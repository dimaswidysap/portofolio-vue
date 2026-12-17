<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";

// Kumpulan foto percobaan dari Unsplash
const landscapePhotos = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
];

const portraitPhotos = [
  "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
];

const currentLandscape = ref(0);
const currentPortrait = ref(0);
let timer: ReturnType<typeof setInterval> | null = null;

onMounted(() => {
  timer = setInterval(() => {
    currentLandscape.value =
      (currentLandscape.value + 1) % landscapePhotos.length;
    currentPortrait.value = (currentPortrait.value + 1) % portraitPhotos.length;
  }, 4000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<template>
  <section
    class="absolute h-full w-full inset-0 overflow-hidden p-10 flex gap-10 lg:justify-center"
  >
    <!-- Container 1: Landscape (16:9) -->
    <div
      class="h-1/2 aspect-video rounded-4xl bg-white/20 backdrop-blur-md border border-white/30 p-3 shadow-lg"
    >
      <div
        class="relative h-full w-full bg-background rounded-3xl overflow-hidden"
      >
        <img
          v-for="(photo, index) in landscapePhotos"
          :key="photo"
          :src="photo"
          alt="Showcase landscape"
          class="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out"
          :class="currentLandscape === index ? 'opacity-100' : 'opacity-0'"
        />
      </div>
    </div>

    <!-- Container 2: Portrait (9:16) -->
    <div
      class="hidden md:flex h-[60%] translate-y-16 aspect-9/16 scale-125 rounded-4xl bg-white/20 backdrop-blur-md border border-white/30 p-3 shadow-lg"
    >
      <div
        class="relative h-full w-full bg-background rounded-3xl overflow-hidden"
      >
        <img
          v-for="(photo, index) in portraitPhotos"
          :key="photo"
          :src="photo"
          alt="Showcase portrait"
          class="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out"
          :class="currentPortrait === index ? 'opacity-100' : 'opacity-0'"
        />
      </div>
    </div>
  </section>
</template>
