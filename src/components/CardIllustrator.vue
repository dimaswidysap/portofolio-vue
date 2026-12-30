<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RollingDoor from "./RollingDoor.vue";

gsap.registerPlugin(ScrollTrigger);

const artThree = "https://ik.imagekit.io/cji82ds3u/illustrator/mark.webp";
const artFour = "https://ik.imagekit.io/cji82ds3u/illustrator/zombie.png";
const artFive = "https://ik.imagekit.io/cji82ds3u/illustrator/ibukeraton.webp";
const artSix = "https://ik.imagekit.io/cji82ds3u/illustrator/garuda.png";

interface Artwork {
  title: string;
  subtitle: string;
  medium: string;
  year: string;
  src: string;
  alt: string;
}

const artworks: Artwork[] = [
  {
    title: "Mark VS Conquest",
    subtitle: "Viltrumite",
    medium: "Digital Illustration",
    year: "2027",
    src: artThree,
    alt: "Ilustrasi Mark VS Conquest",
  },
  {
    title: "Zombie",
    subtitle: "Skate",
    medium: "Digital Illustration",
    year: "2027",
    src: artFour,
    alt: "Ilustrasi Zombie",
  },
  {
    title: "Pecel",
    subtitle: "Makanan Tradisional",
    medium: "Digital Illustration",
    year: "2027",
    src: artFive,
    alt: "Ilustrasi Pecel",
  },
  {
    title: "Pancasila",
    subtitle: "Icon Negara Indoensia",
    medium: "Digital Illustration",
    year: "2027",
    src: artSix,
    alt: "Ilustrasi Pancasila",
  },
];

const hoveredIndex = ref<number | null>(null);
const lightboxIndex = ref<number | null>(null);

// Melacak status buka/tutup rolling door untuk setiap card
const openedDoors = ref<boolean[]>(artworks.map(() => false));
const cardRefs = ref<HTMLElement[]>([]);
let scrollTriggers: ScrollTrigger[] = [];

const formatIndex = (idx: number) => String(idx + 1).padStart(2, "0");

const openLightbox = (idx: number) => {
  lightboxIndex.value = idx;
};

const closeLightbox = () => {
  lightboxIndex.value = null;
};

const nextArtwork = () => {
  if (lightboxIndex.value === null) return;
  lightboxIndex.value = (lightboxIndex.value + 1) % artworks.length;
};

const prevArtwork = () => {
  if (lightboxIndex.value === null) return;
  lightboxIndex.value =
    (lightboxIndex.value - 1 + artworks.length) % artworks.length;
};

const handleKeydown = (e: KeyboardEvent) => {
  if (lightboxIndex.value === null) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") nextArtwork();
  if (e.key === "ArrowLeft") prevArtwork();
};

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);

  // Picu animasi rolling door saat masing-masing card masuk ke frame/viewport
  cardRefs.value.forEach((el, idx) => {
    if (!el) return;
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 80%", // Mulai terbuka saat bagian atas card mencapai 80% tinggi layar
      // [DIHAPUS] once: true
      onEnter: () => {
        openedDoors.value[idx] = true;
      },
      // [TAMBAHAN] Reset (tutup kembali) rolling door saat halaman di-scroll kembali ke atas
      onLeaveBack: () => {
        openedDoors.value[idx] = false;
      },
    });
    scrollTriggers.push(trigger);
  });
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
  scrollTriggers.forEach((st) => st.kill());
  scrollTriggers = [];
});
</script>

<template>
  <section
    class="card-illustrator-full-bleed relative z-10 min-h-screen bg-foreground text-background rounded-t-3xl shadow-[0_-20px_50px_rgba(0,0,0,0.12)] flex flex-col selection:bg-secondary selection:text-foreground overflow-x-hidden"
  >
    <!-- Wrapper Konten (lebar tetap terkunci max-w-7xl) -->
    <div
      class="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 sm:px-8 lg:px-14 py-10 lg:py-14"
    >
      <!-- Top Editorial Masthead -->
      <header
        class="w-full border-b border-background/15 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div class="flex flex-col gap-2">
          <div class="flex items-baseline gap-4 flex-wrap">
            <h1
              class="font-lilita text-5xl sm:text-7xl lg:text-8xl leading-[0.88] tracking-tight uppercase"
            >
              Portofolio
            </h1>

            <!-- Vector Bounding-Box Year Badge -->
            <span
              class="relative inline-flex items-center px-2.5 py-0.5 font-lilita text-2xl sm:text-3xl lg:text-4xl border border-secondary-accent -rotate-2 select-none"
            >
              2027
              <span
                class="w-1.5 h-1.5 bg-background absolute -top-1 -left-1"
                aria-hidden="true"
              ></span>
              <span
                class="w-1.5 h-1.5 bg-background absolute -top-1 -right-1"
                aria-hidden="true"
              ></span>
              <span
                class="w-1.5 h-1.5 bg-background absolute -bottom-1 -left-1"
                aria-hidden="true"
              ></span>
              <span
                class="w-1.5 h-1.5 bg-background absolute -bottom-1 -right-1"
                aria-hidden="true"
              ></span>
            </span>
          </div>
        </div>

        <div
          class="flex md:flex-col items-center md:items-end justify-between md:justify-end gap-1 font-mono text-xs text-background/60"
        >
          <p class="uppercase tracking-widest">Illustration Archive</p>
          <p class="text-[11px] text-background/45">
            Klik karya untuk inspeksi penuh
          </p>
        </div>
      </header>

      <!-- Main Asymmetric Showcase Grid -->
      <main
        class="w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 py-10 lg:py-12 items-start"
      >
        <article
          v-for="(item, idx) in artworks"
          :key="idx"
          :ref="
            (el) => {
              if (el) cardRefs[idx] = el as HTMLElement;
            }
          "
          :data-aos="idx % 2 === 0 ? 'fade-up-right' : 'fade-up-left'"
          :data-aos-delay="idx % 2 === 0 ? 0 : 150"
          data-aos-duration="800"
          class="flex flex-col gap-4 group"
          :class="idx % 2 === 0 ? 'lg:col-span-7' : 'lg:col-span-5 lg:mt-16'"
          @mouseenter="hoveredIndex = idx"
          @mouseleave="hoveredIndex = null"
        >
          <div
            class="flex items-baseline justify-between border-b border-background/15 pb-2.5 font-mono text-xs"
          >
            <div class="flex items-baseline gap-3">
              <span class="text-background/45">{{ formatIndex(idx) }}</span>
              <h2 class="font-lilita text-2xl sm:text-3xl tracking-wide">
                {{ item.title }}
              </h2>
            </div>
            <span
              class="text-[11px] uppercase tracking-wider text-background/55"
            >
              {{ item.medium }}
            </span>
          </div>

          <button
            type="button"
            @click="openLightbox(idx)"
            :aria-label="`Perbesar ilustrasi ${item.title}`"
            class="artwork-frame relative w-full bg-background/4 border border-background/15 overflow-hidden cursor-zoom-in text-left transition-colors duration-300 group-hover:border-secondary-accent"
            :class="idx % 2 === 0 ? 'aspect-4/3 sm:aspect-16/11' : 'aspect-4/5'"
          >
            <!-- Rolling Door Membungkus Seluruh Isi Frame -->
            <RollingDoor
              v-model="openedDoors[idx]"
              :open-height="0"
              :duration="1.1"
              :delay="idx % 2 === 0 ? 0.1 : 0.25"
            >
              <div
                class="relative w-full h-full p-4 sm:p-8 flex items-center justify-center"
              >
                <!-- Corner Anchor Handles -->
                <span
                  class="corner-handle -top-1 -left-1"
                  aria-hidden="true"
                ></span>
                <span
                  class="corner-handle -top-1 -right-1"
                  aria-hidden="true"
                ></span>
                <span
                  class="corner-handle -bottom-1 -left-1"
                  aria-hidden="true"
                ></span>
                <span
                  class="corner-handle -bottom-1 -right-1"
                  aria-hidden="true"
                ></span>

                <span
                  class="absolute top-3 left-3 font-mono text-[10px] tracking-widest text-background/35 uppercase"
                >
                  FIG. {{ formatIndex(idx) }}
                </span>
                <span
                  class="absolute bottom-3 right-3 font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 border border-background/20 bg-foreground/90 text-background/80 opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                >
                  Inspect ↗
                </span>

                <img
                  :src="item.src"
                  :alt="item.alt"
                  class="w-full h-full object-contain transition-all duration-500 ease-out group-hover:scale-[1.03]"
                  :class="{
                    'opacity-50': hoveredIndex !== null && hoveredIndex !== idx,
                  }"
                />
              </div>
            </RollingDoor>
          </button>

          <div
            class="flex items-center justify-between text-xs font-mono text-background/60"
          >
            <span>{{ item.subtitle }}</span>
            <span>{{ item.year }}</span>
          </div>
        </article>
      </main>

      <!-- Bottom Index Strip -->
      <footer
        class="w-full border-t border-background/15 pt-4 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-background/50"
      >
        <span>
          {{ String(artworks.length).padStart(2, "0") }} Works Exhibited
        </span>
        <div class="flex items-center gap-6">
          <button
            v-for="(item, idx) in artworks"
            :key="idx"
            type="button"
            @click="openLightbox(idx)"
            class="hover:text-background transition-colors cursor-pointer"
          >
            [{{ formatIndex(idx) }}] {{ item.title }}
          </button>
        </div>
      </footer>
    </div>

    <!-- Fullscreen Inspection Lightbox -->
    <Teleport to="body">
      <Transition name="lightbox-fade">
        <div
          v-if="lightboxIndex !== null"
          class="fixed inset-0 z-50 bg-foreground/95 text-background flex flex-col pt-24 sm:pt-28 px-5 sm:px-8 pb-5 sm:pb-8"
          role="dialog"
          aria-modal="true"
          @click.self="closeLightbox"
        >
          <!-- Lightbox Top Bar -->
          <div
            class="flex items-center justify-between border-b border-background/15 pb-4 font-mono text-xs"
          >
            <div class="flex items-baseline gap-3">
              <span class="text-background/45">
                {{ formatIndex(lightboxIndex) }} /
                {{ String(artworks.length).padStart(2, "0") }}
              </span>
              <span class="font-lilita text-xl tracking-wide">
                {{ artworks[lightboxIndex].title }}
              </span>
              <span class="hidden sm:inline text-background/55">
                — {{ artworks[lightboxIndex].subtitle }}
              </span>
            </div>

            <button
              type="button"
              @click="closeLightbox"
              class="px-3 py-1 border border-background/25 hover:border-background transition-colors uppercase tracking-widest cursor-pointer"
            >
              Close [Esc]
            </button>
          </div>

          <!-- Lightbox Artwork Viewport -->
          <div
            class="flex-1 min-h-0 flex items-center justify-center py-6 relative"
            @click.self="closeLightbox"
          >
            <img
              :src="artworks[lightboxIndex].src"
              :alt="artworks[lightboxIndex].alt"
              class="max-w-full max-h-full object-contain select-none"
            />
          </div>

          <!-- Lightbox Bottom Controls -->
          <div
            class="flex items-center justify-between border-t border-background/15 pt-4 font-mono text-xs uppercase tracking-widest"
          >
            <button
              type="button"
              @click="prevArtwork"
              class="px-3 py-1.5 border border-background/20 hover:border-background transition-colors cursor-pointer"
            >
              ← Prev
            </button>
            <span class="text-background/45 hidden sm:inline">
              Gunakan tombol panah keyboard untuk berpindah
            </span>
            <button
              type="button"
              @click="nextArtwork"
              class="px-3 py-1.5 border border-background/20 hover:border-background transition-colors cursor-pointer"
            >
              Next →
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
/* Membuat latar card penuh selebar monitor meski berada di dalam wrapper max-w-* */
.card-illustrator-full-bleed {
  width: 100vw;
  flex-shrink: 0;
  margin-left: calc(50% - 50vw);
}

.artwork-frame {
  background-image: radial-gradient(
    color-mix(in srgb, currentColor 14%, transparent) 1px,
    transparent 1px
  );
  background-size: 20px 20px;
}

.corner-handle {
  position: absolute;
  width: 8px;
  height: 8px;
  background-color: var(--color-background, currentColor);
  opacity: 0;
  transition: opacity 0.2s ease;
  pointer-events: none;
}

.group:hover .corner-handle {
  opacity: 1;
}

.lightbox-fade-enter-active,
.lightbox-fade-leave-active {
  transition: opacity 0.2s ease;
}

.lightbox-fade-enter-from,
.lightbox-fade-leave-to {
  opacity: 0;
}
</style>
