<script setup lang="ts">
import charFirst from "@/assets/images/hellcatmobil.webp";
import charSecond from "@/assets/images/moonknight.webp";
</script>

<template>
  <section class="relative w-full h-screen md:h-[130vh] overflow-hidden">
    <!-- Section Text Marquee -->
    <section
      class="absolute md:hidden h-full w-full inset-0 pointer-events-none flex flex-col mt-32"
    >
      <!-- Marquee 1 (Bergerak ke Kiri) -->
      <div class="w-full overflow-hidden flex items-center">
        <div class="marquee-track flex whitespace-nowrap">
          <!-- Set Teks 1 -->
          <div class="flex items-center shrink-0">
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
          </div>
          <!-- Set Teks 2 (Duplikat untuk efek looping tanpa putus) -->
          <div class="flex items-center shrink-0" aria-hidden="true">
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
          </div>
        </div>
      </div>

      <!-- Marquee 2 (Bergerak ke Kanan / Berlawanan Arah) -->
      <div class="w-full overflow-hidden flex items-center mt-2">
        <div class="marquee-track-reverse flex whitespace-nowrap">
          <!-- Set Teks 1 -->
          <div class="flex items-center shrink-0">
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
          </div>
          <!-- Set Teks 2 (Duplikat untuk efek looping tanpa putus) -->
          <div class="flex items-center shrink-0" aria-hidden="true">
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
            <p
              class="text-7xl px-8 font-lilita font-black text-foreground tracking-tight"
            >
              PORTOFOLIO 2027
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Karakter Pertama -->
    <section class="absolute h-full w-full inset-0">
      <div class="relative h-full aspect-square">
        <span
          class="absolute hidden md:flex mt-32 text-[10pc] ml-10 lg:ml-4 font-lilita left-0 text-foreground"
          ><p
            class="px-2 lg:z-2 relative border-secondary-accent rotate-6 lg:rotate-2 border-2 inline-flex"
          >
            2027
            <span
              class="inline-flex h-5 aspect-square absolute bg-foreground top-0 left-0 -translate-1/2 -translate-y-1/2"
            ></span>
            <span
              class="inline-flex h-5 aspect-square absolute bg-foreground bottom-0 left-0 -translate-1/2 translate-y-1/2"
            ></span>
            <span
              class="inline-flex h-5 aspect-square absolute bg-foreground top-0 right-0 translate-1/2 -translate-y-1/2"
            ></span>
            <span
              class="inline-flex h-5 aspect-square absolute bg-foreground bottom-0 right-0 translate-1/2 translate-y-1/2"
            ></span></p
        ></span>
        <span
          class="absolute h-200 w-[20rem] bg-secondary top-1/4 rotate-55"
        ></span>
        <img
          :src="charFirst"
          alt="character"
          class="object-cover lg:relative lg:z-3 anim-char-first"
        />
      </div>
    </section>

    <!-- Karakter Kedua -->
    <section class="absolute inset-0 h-full w-full flex lg:justify-end">
      <div class="w-full lg:h-full lg:w-max aspect-square absolute bottom-0">
        <span
          class="inline-flex absolute h-full aspect-square lg:h-[70%] lg:bottom-0 lg:right-0 lg:-translate-x-1/4 bg-background/80 blur-2xl rounded-[40%]"
        >
        </span>
        <img
          :src="charSecond"
          alt="character"
          class="z-2 relative object-cover anim-char-second"
        />
      </div>
    </section>
  </section>
</template>

<style scoped>
/* Animasi Text Marquee ke Kiri */
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-scroll 30s linear infinite;
}

@keyframes marquee-scroll {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-50%);
  }
}

/* Animasi Text Marquee ke Kanan (Berlawanan) */
.marquee-track-reverse {
  display: flex;
  width: max-content;
  animation: marquee-scroll-reverse 30s linear infinite;
}

@keyframes marquee-scroll-reverse {
  0% {
    transform: translateX(-50%);
  }
  100% {
    transform: translateX(0%);
  }
}

/* Animasi karakter pertama (mengapung & sedikit zoom halus) */
.anim-char-first {
  animation: char-first-float 5s ease-in-out infinite;
}

@keyframes char-first-float {
  0%,
  100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-15px) scale(1);
  }
}

/* Animasi karakter kedua (mengapung berlawanan arah & miring halus) */
.anim-char-second {
  transform-origin: bottom center;
  animation: char-second-float 6s ease-in-out infinite;
}

@keyframes char-second-float {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-8px) rotate(1.2deg);
  }
}
</style>
