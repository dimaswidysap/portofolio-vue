<script setup lang="ts">
import badan from "@/assets/images/badan.webp";
import sayapKanan from "@/assets/images/sayapkanan.webp";
import sayapKiri from "@/assets/images/sayapkiri.webp";
import ekor from "@/assets/images/ekor.webp";

const char = [
  { src: ekor, class: "anim-ekor" },
  { src: sayapKanan, class: "anim-sayap-kanan" },
  { src: sayapKiri, class: "anim-sayap-kiri" },
  { src: badan, class: "anim-badan" },
];
</script>

<template>
  <section
    class="absolute overflow-hidden h-full w-full inset-0 flex justify-center items-end"
  >
    <figure
      class="relative h-1/2 aspect-video flex justify-center items-center scale-150 lg:scale-200 translate-y-1/5 rotate-3"
    >
      <div
        v-for="(item, index) in char"
        :key="index"
        class="absolute inset-0 h-full w-full"
      >
        <img
          :src="item.src"
          alt=""
          class="object-center object-cover"
          :class="item.class"
        />
      </div>
    </figure>
  </section>
</template>

<style scoped>
/* Efek badan mengapung / bernapas perlahan */
.anim-badan {
  animation: badan-float 4s ease-in-out infinite;
}

@keyframes badan-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}

/* Efek kepakan sayap kanan */
.anim-sayap-kanan {
  transform-origin: center center;
  animation: kepak-kanan 3.2s ease-in-out infinite;
}

@keyframes kepak-kanan {
  0%,
  100% {
    transform: rotate(0deg) translateY(0);
  }
  50% {
    transform: rotate(4deg) translateY(-4px);
  }
}

/* Efek kepakan sayap kiri */
.anim-sayap-kiri {
  transform-origin: center center;
  animation: kepak-kiri 3.2s ease-in-out infinite;
}

@keyframes kepak-kiri {
  0%,
  100% {
    transform: rotate(0deg) translateY(0);
  }
  50% {
    transform: rotate(-4deg) translateY(-4px);
  }
}

/* Efek ekor bergoyang halus */
.anim-ekor {
  transform-origin: center center;
  animation: ekor-goyang 4s ease-in-out infinite;
}

@keyframes ekor-goyang {
  0%,
  100% {
    transform: rotate(0deg) translateY(0);
  }
  50% {
    transform: rotate(-2.5deg) translateY(3px);
  }
}
</style>
