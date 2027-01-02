<script setup lang="ts">
import Myrrh from "@/components/Myrrh.vue";
</script>

<template>
  <section
    class="relative flex w-full items-center justify-center px-4 py-16 sm:py-24"
    aria-label="Contact Warning Sign"
  >
    <div
      class="sign-plate rotate-3 mt-40 md:mt-10 relative w-full max-w-2xl overflow-hidden rounded-[3px] border-[3px] bg-[#e6b314] text-[#141414]"
    >
      <!-- Lapisan tekstur/kilau cat matte (cahaya dari kiri-atas mengikuti baut Myrrh) -->
      <div
        aria-hidden="true"
        class="sign-sheen pointer-events-none absolute inset-0 z-10"
      ></div>

      <!-- 4 Baut Myrrh (presisi di tengah tinggi strip h-12 atas & bawah) -->
      <Myrrh variant="phillips" :angle="24" class="top-0 left-0 z-30" />
      <Myrrh variant="hex" :angle="11" class="top-0 right-0 z-30" />
      <Myrrh variant="slot" :angle="-38" class="bottom-0 left-0 z-30" />
      <Myrrh variant="phillips" :angle="68" class="bottom-0 right-0 z-30" />

      <div class="hazard-tape h-12 w-full"></div>

      <div class="relative z-20 p-3 sm:p-4">
        <div class="px-4 py-7 text-center sm:px-8 sm:py-9">
          <h2
            class="font-montserrat text-[clamp(3.2rem,11vw,6.2rem)] font-black leading-[0.9] tracking-[-0.03em] text-[#141414] select-none"
          >
            CONTACT
          </h2>

          <!-- Strip Stempel Merah Bawah: get in touch -->
          <div class="mt-6 flex items-stretch justify-center">
            <div
              class="inline-flex bg-red-900 absolute w-full items-center justify-center px-6 py-2.5 text-foreground border-y-[3px] border-[#141414]"
            >
              <span
                class="font-montserrat text-foreground font-black sm:text-xl"
              >
                GET IN TOUCH
              </span>
            </div>
          </div>

          <!-- Kode Register Kecil di Bawah -->
        </div>
      </div>

      <div
        class="hazard-tape mt-10 h-12 w-full border-t-[3px] border-[#141414]"
      ></div>
    </div>
  </section>
</template>

<style scoped>
/* Ketebalan tepi plat & bayangan jatuh ke dinding */
.sign-plate {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.35),
    inset 0 -2px 0 rgba(0, 0, 0, 0.18),
    0 3px 0 0 #0d0d0d,
    0 18px 34px -10px rgba(0, 0, 0, 0.62);
}

/* Efek pencahayaan cat matte dari kiri-atas + sedikit vignette tepi */
.sign-sheen {
  background:
    radial-gradient(
      ellipse at 18% 12%,
      rgba(255, 250, 220, 0.22) 0%,
      transparent 52%
    ),
    radial-gradient(
      circle at 50% 50%,
      transparent 58%,
      rgba(0, 0, 0, 0.14) 100%
    );
}

/* Garis miring hitam-kuning khas pita garis polisi */
.hazard-tape {
  background-image: repeating-linear-gradient(
    -52deg,
    #141414 0px,
    #141414 18px,
    #e6b314 18px,
    #e6b314 36px
  );
}
</style>
