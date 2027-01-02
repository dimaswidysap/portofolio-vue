<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";

// Kumpulan foto percobaan dari Unsplash
const landscapePhotos = [
  "https://ik.imagekit.io/cji82ds3u/about%20me/bersama.jpeg",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
];

const portraitPhotos = [
  "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80",
];

const bgGlass =
  "bg-white/20 backdrop-blur-md border border-white/30 p-3 shadow-lg";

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
  <section class="absolute h-full w-full inset-0 p-5">
    <!-- aspect ratio video -->
    <figure
      :class="bgGlass"
      class="w-full scale-150 aspect-video rounded-4xl translate-y-16 rotate-2 md:scale-100 md:translate-y-32 lg:w-[55%] lg:translate-y-0"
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
    </figure>
    <!-- aspect ratio potrait -->
    <figure
      :class="bgGlass"
      class="w-[60%] aspect-9/16 absolute rounded-4xl mr-5 translate-y-20 -rotate-2 bottom-full right-0 md:w-[40%] md:translate-y-56 md:mr-20 lg:w-[25%] lg:top-0 lg:-translate-y-1/9"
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
    </figure>
  </section>
</template>
