<script setup>
import Footer from "@/components/Footer.vue";
import Navbar from "@/components/Navbar.vue";
</script>
<template>
  <section class="w-full max-w-7xl m-auto">
    <Navbar />
    <RouterView />
    <Footer />
  </section>
</template>
