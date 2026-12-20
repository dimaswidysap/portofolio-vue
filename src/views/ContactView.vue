<script setup lang="ts">
const styleBox = "inline-flex h-5 aspect-square bg-foreground absolute";
</script>
<template>
  <section class="w-full relative flex justify-center items-center pt-44 pb-20">
    <h1
      class="relative text-7xl md:text-[7pc] lg:text-[8pc] font-black font-lilita text-secondary"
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
    <p class="absolute font-black text-foreground">GET IN TOUCH</p>
  </section>
</template>
