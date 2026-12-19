<script setup lang="ts">
import fotoProfil from "@/assets/images/foto-home.webp";
import HomeChar from "@/components/HomeChar.vue";
import Carousel from "@/components/Carousel.vue";
import CircleBlur from "@/components/CircleBlur.vue";
import IconSosmed from "@/constants/sosialMedia";
const name = ["W", "I", "D", "Y"];
const styles = [
  " -rotate-6",
  "-translate-y-1 scale-140 animate-bounce",
  " rotate-6 scale-110",
  "rotate-12 -translate-x-3 translate-y-2 scale-110",
];
</script>
<template>
  <section class="w-full">
    <!-- tampilan hero mobile -->
    <section class="relative md:hidden w-full aspect-9/16">
      <!-- container foto (layer bawah)-->
      <figure class="w-full h-full">
        <img :src="fotoProfil" alt="Foto Profil" class="object-cover" />
      </figure>
      <!-- container text (layer atas) -->
      <section class="absolute h-full w-full inset-0 overflow-hidden">
        <span
          class="inline-flex absolute h-full w-[70%] bg-linear-to-r from-background/90 to-transparent"
        ></span>
        <div class="relative z-1 mt-32 ml-10">
          <span class="inline-flex">
            <p
              class="text-[5pc] text-foreground font-black drop-shadow-2xl"
              v-for="(item, index) in name"
              :key="index"
              :class="styles[index]"
            >
              {{ item }}
            </p>
          </span>
          <p
            class="text-foreground font-black translate-x-3 -translate-y-6 text-2xl"
          >
            SAPUTRA
          </p>
        </div>
      </section>
      <!--  -->
    </section>
    <!-- tampilan hero tablet -->
    <section
      class="relative hidden md:flex h-screen w-full justify-center items-end p-[15%] lg:p-[9%]"
    >
      <span class="absolute h-1/2 w-0.5 bg-foreground bottom-0"></span>
      <div
        class="relative h-full w-full bg-foreground rounded-4xl flex flex-col lg:flex-row"
      >
        <div
          class="relative overflow-hidden rounded-3xl w-full h-1/2 lg:w-1/2 lg:h-full flex justify-center items-center"
        >
          <span class="z-2 inline-flex font-lilita">
            <p
              class="text-[10pc] animate-none text-secondary-accent font-black"
              v-for="(item, index) in name"
              :key="index"
              :class="styles[index]"
            >
              {{ item }}
            </p>
          </span>
        </div>
        <div
          class="w-full h-1/2 lg:w-1/2 lg:h-full flex justify-center items-center"
        >
          <figure
            class="h-full w-full relative aspect-square flex justify-center"
          >
            <section
              class="py-2 mb-3 w-[90%] rounded-4xl flex justify-center items-center bottom-0 gap-1.5 bg-secondary-accent absolute"
            >
              <div
                v-for="(item, index) in IconSosmed"
                :key="index"
                class="h-10 rounded-full flex justify-center items-center bg-foreground aspect-square"
              >
                <!-- Render SVG string menggunakan v-html -->
                <a :href="item.href" target="_blank" v-html="item.iconSvg"></a>
              </div>
            </section>
          </figure>
        </div>
      </div>
    </section>
    <!-- tampilan sekilas keahlian -->
    <section class="h-screen w-full relative">
      <!-- teks (layer 1 atas ) -->
      <section class="h-full w-full absolute flex justify-center items-center">
        <span
          class="inline-flex z-2 h-1/2 w-0.5 bg-foreground absolute top-0"
        ></span>
        <div
          class="bg-foreground relative z-2 p-3 rounded-3xl flex flex-col gap-2 border border-white/10 shadow-xl"
        >
          <!-- Illustrator -->
          <div class="group flex items-center gap-3.5">
            <span
              class="h-10 aspect-square shrink-0 inline-flex bg-background rounded-2xl justify-center items-center border border-white/10 shadow-md group-hover:border-secondary-accent group-hover:shadow-secondary-accent/20 transition-all duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="w-7 h-7 text-secondary-accent group-hover:scale-110 transition-transform"
              >
                <path
                  d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"
                />
                <path
                  d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"
                />
                <path d="m2.3 2.3 7.286 7.286" />
                <circle cx="11" cy="11" r="2" />
              </svg>
            </span>
            <div class="flex flex-col">
              <span
                class="text-[10px] uppercase tracking-[0.2em] opacity-60 font-semibold"
              >
                Vector & Visual
              </span>
              <p class="text-xl font-black font-montserrat leading-none mt-0.5">
                Illustrator
              </p>
            </div>
          </div>

          <!-- Garis Pemisah dengan Badge Tengah -->
          <div class="relative flex items-center">
            <div class="grow border-t border-current opacity-15"></div>
            <span
              class="mx-3 text-xs font-bold tracking-widest uppercase text-secondary-accent"
            >
              &amp;
            </span>
            <div class="grow border-t border-current opacity-15"></div>
          </div>

          <!-- Front-End -->
          <div
            class="group flex flex-row-reverse items-center gap-3.5 text-right"
          >
            <span
              class="h-10 aspect-square shrink-0 inline-flex bg-background rounded-2xl justify-center items-center border border-white/10 shadow-md group-hover:border-secondary-accent group-hover:shadow-secondary-accent/20 transition-all duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="w-7 h-7 text-secondary-accent group-hover:scale-110 transition-transform"
              >
                <polyline points="8 6 2 12 8 18" />
                <line x1="14" y1="4" x2="10" y2="20" />
                <polyline points="16 18 22 12 16 6" />
              </svg>
            </span>
            <div class="flex flex-col">
              <span
                class="text-[9px] uppercase tracking-[0.2em] opacity-60 font-semibold"
              >
                Web Development
              </span>
              <p class="text-xl font-black font-montserrat leading-none mt-0.5">
                Front-End
              </p>
            </div>
          </div>
        </div>
      </section>
      <!-- layer karakter (layer 2) -->
      <HomeChar />
      <!-- layer Carousel -->
      <Carousel />
    </section>
  </section>
</template>
