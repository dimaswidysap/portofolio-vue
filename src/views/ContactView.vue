<script setup lang="ts">
const styleBox =
  "inline-flex h-5 aspect-square bg-foreground absolute shadow-2xl rounded-full outline-2 outline-secondary-accent";
import RollingDoor from "@/components/RollingDoor.vue";
import PoliceWarningContact from "@/components/PoliceWarningContact.vue";

const tinggi = "h-160";
</script>
<template>
  <section :class="tinggi" class="w-full relative z-50">
    <PoliceWarningContact />
  </section>
  <section :class="tinggi" class="absolute w-full inset-0">
    <RollingDoor />
  </section>
</template>
