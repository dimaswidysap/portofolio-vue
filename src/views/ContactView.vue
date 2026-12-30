<script setup lang="ts">
const styleBox =
  "inline-flex h-5 aspect-square bg-foreground absolute shadow-2xl rounded-full outline-2 outline-secondary-accent";
import RollingDoor from "@/components/RollingDoor.vue";
</script>
<template>
  <section class="w-full relative flex justify-center items-center pt-44 pb-20">
    <div class="absolute inset-0 h-full w-full">
      <RollingDoor />
    </div>
    <h1
      class="relative z-20 text-7xl md:text-[7pc] lg:text-[8pc] font-black font-lilita text-secondary"
    >
      CONTACT
      <span
        class="absolute h-full w-full outline-2 rotate-2 outline-secondary-accent scale-110 inset-0"
      >
        <span
          :class="styleBox"
          class="-translate-x-1/2 -translate-y-1/2"
        ></span>
        <span
          :class="styleBox"
          class="right-0 translate-x-1/2 -translate-y-1/2"
        ></span>
        <span
          :class="styleBox"
          class="bottom-0 -translate-x-1/2 translate-y-1/2"
        ></span>
        <span
          :class="styleBox"
          class="right-0 bottom-0 translate-x-1/2 translate-y-1/2"
        ></span>
      </span>
    </h1>
    <p
      class="absolute z-20 font-black text-secondary-accent bg-secondary px-1.5 md:py-1.5 md:px-6 rounded-3xl"
    >
      GET IN TOUCH
    </p>
  </section>
</template>
