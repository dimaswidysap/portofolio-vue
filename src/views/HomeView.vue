<script setup lang="ts">
// Uncomment baris di bawah jika foto profil 1:1 sudah siap dipasang
// import fotoProfil from "@/assets/images/foto-home.webp";
import HomeChar from "@/components/HomeChar.vue";
import Carousel from "@/components/Carousel.vue";
import IconSosmed from "@/constants/sosialMedia";

import TechStack from "@/components/TechStack.vue";

const name = ["W", "I", "D", "Y"];
const letterStyles = [
  "-rotate-6",
  "-translate-y-2 scale-110 rotate-2",
  "rotate-6 scale-105",
  "-rotate-3 translate-y-1",
];
</script>

<template>
  <div class="home-full-bleed overflow-x-clip">
    <section
      class="relative flex min-h-screen w-full flex-col justify-between px-4 pt-24 sm:px-6 md:pt-28 lg:px-8"
    >
      <!-- Artboard Hero Utama (lebar konten tetap max-w-6xl) -->
      <div class="relative z-10 mx-auto my-auto w-full max-w-6xl">
        <div
          class="home-3d relative rounded-3xl bg-foreground p-5 text-background sm:p-7 md:p-9 lg:p-11"
        >
          <!-- Aksen sudut artboard -->
          <span
            aria-hidden="true"
            class="absolute left-0 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 border-2 border-background bg-secondary-accent"
          ></span>
          <span
            aria-hidden="true"
            class="absolute right-0 top-0 h-3 w-3 translate-x-1/2 -translate-y-1/2 border-2 border-background bg-secondary-accent"
          ></span>
          <span
            aria-hidden="true"
            class="absolute bottom-0 left-0 h-3 w-3 -translate-x-1/2 translate-y-1/2 border-2 border-background bg-secondary-accent"
          ></span>
          <span
            aria-hidden="true"
            class="absolute bottom-0 right-0 h-3 w-3 translate-x-1/2 translate-y-1/2 border-2 border-background bg-secondary-accent"
          ></span>

          <div
            class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
          >
            <!-- Kolom Kiri: Identitas, Tagline & CTA -->
            <div class="flex flex-col items-start lg:col-span-7">
              <!-- Label Peran -->
              <div class="mb-5 flex flex-wrap items-center gap-2.5">
                <span
                  class="inline-flex items-center gap-2 rounded-lg border-2 border-background bg-background px-3 py-1 font-montserrat text-[11px] font-bold uppercase tracking-[0.16em] text-foreground"
                >
                  <span
                    aria-hidden="true"
                    class="inline-block h-2 w-2 bg-secondary-accent"
                  ></span>
                  Illustrator &amp; Front-End
                </span>

                <span
                  class="relative inline-flex rotate-2 items-center border-2 border-secondary-accent px-2.5 py-0.5 font-lilita text-sm tracking-wide text-background"
                >
                  2027
                  <span
                    aria-hidden="true"
                    class="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 bg-background"
                  ></span>
                  <span
                    aria-hidden="true"
                    class="absolute bottom-0 right-0 h-1.5 w-1.5 translate-x-1/2 translate-y-1/2 bg-background"
                  ></span>
                </span>
              </div>

              <!-- Tipografi Nama -->
              <h1 class="select-none font-lilita leading-none">
                <span class="flex flex-nowrap items-end gap-0.5 sm:gap-1.5">
                  <span
                    v-for="(char, index) in name"
                    :key="char"
                    class="widy-letter inline-block cursor-default text-[clamp(3.6rem,16vw,5.75rem)] lg:text-[clamp(4.5rem,7vw,6.75rem)]"
                    :class="letterStyles[index]"
                  >
                    {{ char }}
                  </span>
                </span>
                <span
                  class="mt-2 block font-montserrat text-xl font-black tracking-[0.28em] text-background sm:text-2xl md:text-3xl"
                >
                  SAPUTRA
                </span>
              </h1>

              <!-- Deskripsi Singkat -->
              <p
                class="mt-4 max-w-md font-poppins text-[12px] font-bold leading-relaxed text-background/80"
              >
                Merangkai ilustrasi karakter dan membangun antarmuka web yang
                rapi, responsif, dan berkarakter.
              </p>

              <!-- Tombol Aksi 3D -->
              <div class="mt-7 flex flex-wrap items-center gap-3">
                <RouterLink
                  to="/illustrator"
                  class="home-3d home-3d-accent home-3d-sm home-3d-interactive inline-flex h-11 items-center gap-2 rounded-xl bg-secondary-accent px-5 font-montserrat text-xs font-extrabold tracking-wide text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-accent sm:text-sm"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="h-4 w-4 shrink-0"
                    aria-hidden="true"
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
                  Lihat Ilustrasi
                </RouterLink>

                <RouterLink
                  to="/Frontend"
                  class="home-3d home-3d-dark home-3d-sm home-3d-interactive inline-flex h-11 items-center gap-2 rounded-xl bg-background px-5 font-montserrat text-xs font-extrabold tracking-wide text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary-accent sm:text-sm"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="h-4 w-4 shrink-0 text-secondary-accent"
                    aria-hidden="true"
                  >
                    <polyline points="8 6 2 12 8 18" />
                    <line x1="14" y1="4" x2="10" y2="20" />
                    <polyline points="16 18 22 12 16 6" />
                  </svg>
                  Proyek Web
                </RouterLink>
              </div>
            </div>

            <!-- Kolom Kanan: Slot Foto 1:1 + Bar Sosial Media -->
            <div
              class="flex w-full flex-col items-center gap-4 lg:col-span-5 lg:items-end"
            >
              <!-- Frame Foto Rasio 1:1 -->
              <figure
                class="relative aspect-square w-full max-w-[320px] sm:max-w-90 lg:max-w-97.5"
              >
                <!-- Container Foto 1:1 -->
                <div
                  class="home-3d-photo relative h-full w-full overflow-hidden rounded-2xl border-2 border-background bg-secondary"
                >
                  <!--
                    === SLOT FOTO PROFIL (1:1) ===
                    Hapus blok placeholder di bawah ini lalu uncomment tag <img>
                    dan baris import `fotoProfil` di <script setup>.
                  -->
                  <!--
                  <img
                    :src="fotoProfil"
                    alt="Foto Profil Widy Saputra"
                    class="h-full w-full object-cover object-center"
                  />
                  -->

                  <!-- Placeholder sementara agar slot 1:1 terlihat jelas -->
                  <div
                    class="relative flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
                  >
                    <!-- Garis bantu sudut (artboard guide) -->
                    <span
                      aria-hidden="true"
                      class="absolute inset-4 rounded-xl border-2 border-dashed border-highlight"
                    ></span>

                    <div
                      class="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-highlight bg-background text-secondary-accent"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="h-7 w-7"
                        aria-hidden="true"
                      >
                        <rect
                          width="18"
                          height="18"
                          x="3"
                          y="3"
                          rx="2"
                          ry="2"
                        />
                        <circle cx="9" cy="9" r="2" />
                        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                      </svg>
                    </div>

                    <div class="relative z-10 space-y-1">
                      <p
                        class="font-montserrat text-sm font-extrabold text-foreground"
                      >
                        Foto Profil
                      </p>
                      <p
                        class="inline-flex rounded-md bg-background px-2.5 py-0.5 font-montserrat text-[11px] font-bold tracking-widest text-secondary-accent"
                      >
                        RASIO 1 : 1
                      </p>
                    </div>
                  </div>
                </div>

                <!-- Handle sudut frame foto -->
                <span
                  aria-hidden="true"
                  class="absolute left-0 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 border-2 border-background bg-foreground"
                ></span>
                <span
                  aria-hidden="true"
                  class="absolute right-0 top-0 h-2.5 w-2.5 translate-x-1/2 -translate-y-1/2 border-2 border-background bg-foreground"
                ></span>
                <span
                  aria-hidden="true"
                  class="absolute bottom-0 left-0 h-2.5 w-2.5 -translate-x-1/2 translate-y-1/2 border-2 border-background bg-foreground"
                ></span>
                <span
                  aria-hidden="true"
                  class="absolute bottom-0 right-0 h-2.5 w-2.5 translate-x-1/2 translate-y-1/2 border-2 border-background bg-foreground"
                ></span>
              </figure>

              <!-- Dock Sosial Media (terpisah di bawah agar tidak menutupi foto) -->
              <div
                class="home-3d home-3d-accent home-3d-sm flex w-full max-w-[320px] items-center justify-center gap-2.5 rounded-2xl bg-secondary-accent px-3 py-2.5 sm:max-w-90 lg:max-w-97.5"
              >
                <a
                  v-for="(item, index) in IconSosmed"
                  :key="index"
                  :href="item.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="`Tautan media sosial ${index + 1}`"
                  class="home-3d home-3d-sm home-3d-interactive inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background hover:bg-background hover:text-secondary-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background [&>svg]:block [&>svg]:h-5 [&>svg]:w-5"
                  v-html="item.iconSvg"
                ></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Garis penghubung vertikal ke section Keahlian -->
      <div
        aria-hidden="true"
        class="relative z-0 mx-auto mt-6 flex flex-col items-center md:mt-8"
      >
        <span
          class="h-2.5 w-2.5 border-2 border-background bg-secondary-accent"
        ></span>
        <span class="h-10 w-0.5 bg-foreground md:h-14"></span>
      </div>
    </section>

    <!-- ==================== SEKILAS KEAHLIAN ==================== -->
    <section class="relative h-[120vh] w-full">
      <!-- Overlay Card Keahlian (pointer-events-none agar HomeChar & Carousel tetap bisa berinteraksi) -->
      <section
        class="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4"
      >
        <span
          aria-hidden="true"
          class="absolute left-1/2 top-0 h-1/2 w-0.5 -translate-x-1/2 bg-foreground"
        ></span>

        <div
          class="home-3d pointer-events-auto relative z-10 flex w-full max-w-xs flex-col gap-3 rounded-3xl bg-foreground p-4 text-background sm:max-w-sm sm:p-5"
        >
          <!-- Titik temu garis penghubung -->
          <span
            aria-hidden="true"
            class="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 border-2 border-background bg-secondary-accent"
          ></span>

          <!-- Illustrator -->
          <RouterLink
            to="/illustrator"
            class="group flex items-center gap-3.5 rounded-2xl p-2 transition-colors hover:bg-background/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-accent"
          >
            <span
              class="home-3d home-3d-dark home-3d-sm inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background text-secondary-accent transition-transform duration-200 group-hover:-translate-y-0.5"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-6 w-6"
                aria-hidden="true"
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
                class="font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-background/60"
              >
                Vector &amp; Visual
              </span>
              <p
                class="mt-0.5 font-montserrat text-xl font-black leading-none text-background"
              >
                Illustrator
              </p>
            </div>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="ml-auto h-4 w-4 text-background/40 transition-all duration-200 group-hover:translate-x-1 group-hover:text-secondary-accent"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </RouterLink>

          <!-- Pemisah -->
          <div class="relative flex items-center px-1">
            <div class="grow border-t border-background/15"></div>
            <span
              class="mx-3 rounded-md bg-secondary-accent px-2 py-0.5 font-montserrat text-[11px] font-black text-background"
            >
              &amp;
            </span>
            <div class="grow border-t border-background/15"></div>
          </div>

          <!-- Front-End -->
          <RouterLink
            to="/Frontend"
            class="group flex flex-row-reverse items-center gap-3.5 rounded-2xl p-2 text-right transition-colors hover:bg-background/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-accent"
          >
            <span
              class="home-3d home-3d-dark home-3d-sm inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background text-secondary-accent transition-transform duration-200 group-hover:-translate-y-0.5"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="h-6 w-6"
                aria-hidden="true"
              >
                <polyline points="8 6 2 12 8 18" />
                <line x1="14" y1="4" x2="10" y2="20" />
                <polyline points="16 18 22 12 16 6" />
              </svg>
            </span>

            <div class="flex flex-col">
              <span
                class="font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-background/60"
              >
                Web Development
              </span>
              <p
                class="mt-0.5 font-montserrat text-xl font-black leading-none text-background"
              >
                Front-End
              </p>
            </div>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="mr-auto h-4 w-4 text-background/40 transition-all duration-200 group-hover:-translate-x-1 group-hover:text-secondary-accent"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </RouterLink>
        </div>
      </section>

      <!-- Layer Karakter & Carousel (bawaan) -->
      <HomeChar />
      <Carousel />
    </section>
  </div>

  <TechStack />
</template>

<style scoped>
/* Membuat wrapper Home penuh selebar monitor meski berada di dalam container max-w-* */
.home-full-bleed {
  width: 100vw;
  flex-shrink: 0;
  margin-left: calc(50% - 50vw);
}

/* Tipografi display 3D untuk "WIDY" */
.widy-letter {
  color: var(--color-secondary-accent);
  -webkit-text-stroke: 2.5px var(--color-background);
  paint-order: stroke fill;
  text-shadow: 3px 4px 0 var(--color-background);
  transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

@media (min-width: 768px) {
  .widy-letter {
    -webkit-text-stroke: 3px var(--color-background);
    text-shadow: 4px 5px 0 var(--color-background);
  }
}

.widy-letter:hover {
  transform: translateY(-6px);
}

/* Efek 3D keycap/balok selaras dengan Navbar & Footer */
.home-3d {
  --btn-depth: 5px;
  --btn-side: #c2bfb6;
  --btn-rim: rgba(255, 255, 255, 0.92);
  --btn-outline: var(--color-background);
  box-shadow:
    inset 0 2px 0 0 var(--btn-rim),
    0 var(--btn-depth) 0 0 var(--btn-side),
    0 0 0 2px var(--btn-outline),
    0 var(--btn-depth) 0 2px var(--btn-outline),
    0 calc(var(--btn-depth) + 8px) 18px -6px rgba(0, 0, 0, 0.45);
}

.home-3d-photo {
  box-shadow:
    0 4px 0 0 #0b0e13,
    0 0 0 2px var(--color-background),
    0 4px 0 2px var(--color-background);
}

.home-3d-accent {
  --btn-side: #2f74cc;
  --btn-rim: rgba(255, 255, 255, 0.52);
}

.home-3d-dark {
  --btn-side: #090b0f;
  --btn-rim: rgba(255, 255, 255, 0.16);
  --btn-outline: #090b0f;
}

.home-3d-sm {
  --btn-depth: 3px;
}

.home-3d-interactive {
  transition:
    transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 140ms cubic-bezier(0.2, 0.8, 0.2, 1),
    background-color 140ms ease,
    color 140ms ease;
}

.home-3d-interactive:hover {
  --btn-depth: 5px;
  transform: translateY(-2px);
}

.home-3d-interactive:active {
  --btn-depth: 1px;
  transform: translateY(2px);
  box-shadow:
    inset 0 2px 2px 0 rgba(24, 28, 35, 0.24),
    0 var(--btn-depth) 0 0 var(--btn-side),
    0 0 0 2px var(--btn-outline),
    0 var(--btn-depth) 0 2px var(--btn-outline),
    0 2px 6px -2px rgba(0, 0, 0, 0.4);
}
</style>
