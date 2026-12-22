<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import {
  aboutGalleryPhotos,
  type GalleryPhoto,
} from "@/constants/aboutGallery";

const lightboxIndex = ref<number | null>(null);
let previousOverflow = "";

const formatOrder = (index: number): string =>
  String(index + 1).padStart(2, "0");

const activePhoto = computed<GalleryPhoto | null>(() => {
  if (lightboxIndex.value === null) return null;
  return aboutGalleryPhotos[lightboxIndex.value] ?? null;
});

const openLightbox = (index: number): void => {
  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  lightboxIndex.value = index;
};

const closeLightbox = (): void => {
  lightboxIndex.value = null;
  document.body.style.overflow = previousOverflow;
};

const nextPhoto = (): void => {
  if (lightboxIndex.value === null || aboutGalleryPhotos.length === 0) return;
  lightboxIndex.value = (lightboxIndex.value + 1) % aboutGalleryPhotos.length;
};

const prevPhoto = (): void => {
  if (lightboxIndex.value === null || aboutGalleryPhotos.length === 0) return;
  lightboxIndex.value =
    (lightboxIndex.value - 1 + aboutGalleryPhotos.length) %
    aboutGalleryPhotos.length;
};

const handleKeydown = (event: KeyboardEvent): void => {
  if (lightboxIndex.value === null) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") nextPhoto();
  if (event.key === "ArrowLeft") prevPhoto();
};

const isWideSlot = (index: number): boolean =>
  index % 4 === 0 || index % 4 === 3;

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleKeydown);
  if (lightboxIndex.value !== null) {
    document.body.style.overflow = previousOverflow;
  }
});
</script>

<template>
  <section
    id="galeri"
    class="scroll-mt-28 w-full"
    aria-labelledby="gallery-heading"
  >
    <!-- Header Section -->
    <div
      class="mb-8 flex flex-col gap-3 border-b-2 border-secondary pb-4 sm:flex-row sm:items-end sm:justify-between"
    >
      <div>
        <p
          class="mb-2 inline-flex items-center gap-2 font-montserrat text-[11px] font-bold uppercase tracking-[0.2em] text-primary"
        >
          <span
            class="inline-block h-2 w-2 bg-secondary-accent"
            aria-hidden="true"
          ></span>
          01 / Galeri Foto
        </p>
        <h2
          id="gallery-heading"
          class="font-lilita text-3xl tracking-wide text-foreground sm:text-4xl"
        >
          Potongan Keseharian &amp; Proses
        </h2>
      </div>

      <p class="font-montserrat text-xs font-semibold text-primary">
        {{ formatOrder(aboutGalleryPhotos.length - 1) }} Dokumentasi • Klik foto
        untuk perbesar
      </p>
    </div>

    <!-- Asymmetric Editorial Contact Sheet -->
    <div class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
      <figure
        v-for="(photo, index) in aboutGalleryPhotos"
        :key="index"
        class="group relative flex flex-col overflow-hidden rounded-2xl border-2 border-highlight/50 bg-secondary transition-colors duration-200 hover:border-secondary-accent"
        :class="isWideSlot(index) ? 'lg:col-span-7' : 'lg:col-span-5'"
      >
        <!-- Handle sudut saat hover -->
        <span
          aria-hidden="true"
          class="pointer-events-none absolute left-0 top-0 z-10 h-2.5 w-2.5 bg-secondary-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        ></span>
        <span
          aria-hidden="true"
          class="pointer-events-none absolute right-0 top-0 z-10 h-2.5 w-2.5 bg-secondary-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        ></span>

        <button
          type="button"
          class="relative w-full flex-1 cursor-zoom-in overflow-hidden bg-background text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-secondary-accent"
          :class="
            isWideSlot(index)
              ? 'aspect-[16/10]'
              : 'aspect-[4/3] lg:aspect-auto lg:min-h-[260px]'
          "
          :aria-label="`Perbesar foto ${photo.title}`"
          @click="openLightbox(index)"
        >
          <img
            :src="photo.src"
            :alt="photo.alt"
            class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            loading="lazy"
          />

          <span
            class="absolute left-3 top-3 rounded-md border border-highlight/60 bg-background/90 px-2 py-0.5 font-montserrat text-[10px] font-bold uppercase tracking-[0.16em] text-secondary-accent"
          >
            FIG. {{ formatOrder(index) }}
          </span>

          <span
            class="absolute bottom-3 right-3 rounded-md border border-secondary-accent bg-background/95 px-2.5 py-1 font-montserrat text-[10px] font-bold uppercase tracking-[0.14em] text-foreground opacity-0 translate-y-1 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100"
          >
            Lihat ↗
          </span>
        </button>

        <figcaption
          class="flex items-start justify-between gap-4 border-t-2 border-background bg-secondary px-4 py-3.5"
        >
          <div class="min-w-0">
            <h3
              class="truncate font-montserrat text-sm font-bold text-foreground"
            >
              {{ photo.title }}
            </h3>
            <p class="mt-0.5 font-poppins text-xs leading-relaxed text-primary">
              {{ photo.caption }}
            </p>
          </div>
          <span
            class="shrink-0 rounded-md bg-background px-2 py-1 font-montserrat text-[10px] font-bold tracking-wider text-secondary-accent"
          >
            {{ photo.year }}
          </span>
        </figcaption>
      </figure>
    </div>

    <!-- Modal Lightbox (pt-24 sm:pt-28 agar tidak tertutup navbar) -->
    <Teleport to="body">
      <Transition name="about-fade">
        <div
          v-if="activePhoto && lightboxIndex !== null"
          class="fixed inset-0 z-50 flex flex-col bg-footer/95 px-5 pb-5 pt-24 text-foreground sm:px-8 sm:pb-8 sm:pt-28"
          role="dialog"
          aria-modal="true"
          :aria-label="`Preview foto ${activePhoto.title}`"
          @click.self="closeLightbox"
        >
          <!-- Bar Atas -->
          <div
            class="flex items-center justify-between gap-4 border-b border-secondary pb-4"
          >
            <div class="flex min-w-0 items-baseline gap-3">
              <span
                class="shrink-0 font-montserrat text-xs font-bold tracking-widest text-secondary-accent"
              >
                {{ formatOrder(lightboxIndex) }} /
                {{ formatOrder(aboutGalleryPhotos.length - 1) }}
              </span>
              <span class="truncate font-lilita text-xl tracking-wide">
                {{ activePhoto.title }}
              </span>
              <span
                class="hidden truncate font-poppins text-xs text-primary sm:inline"
              >
                — {{ activePhoto.location }} ({{ activePhoto.year }})
              </span>
            </div>

            <button
              type="button"
              class="shrink-0 cursor-pointer rounded-lg border border-highlight bg-secondary px-3 py-1.5 font-montserrat text-[11px] font-bold uppercase tracking-widest text-foreground transition-colors hover:border-secondary-accent hover:text-secondary-accent"
              @click="closeLightbox"
            >
              Close [Esc]
            </button>
          </div>

          <!-- Area Foto -->
          <div
            class="relative flex min-h-0 flex-1 items-center justify-center py-6"
            @click.self="closeLightbox"
          >
            <img
              :src="activePhoto.src"
              :alt="activePhoto.alt"
              class="max-h-full max-w-full rounded-xl border-2 border-secondary object-contain"
            />
          </div>

          <!-- Bar Bawah -->
          <div
            class="flex items-center justify-between gap-4 border-t border-secondary pt-4"
          >
            <button
              type="button"
              class="cursor-pointer rounded-lg border border-highlight bg-secondary px-3.5 py-1.5 font-montserrat text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:border-secondary-accent hover:text-secondary-accent"
              @click="prevPhoto"
            >
              ← Prev
            </button>

            <p
              class="hidden text-center font-poppins text-xs text-primary sm:block"
            >
              {{ activePhoto.caption }}
            </p>

            <button
              type="button"
              class="cursor-pointer rounded-lg border border-highlight bg-secondary px-3.5 py-1.5 font-montserrat text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:border-secondary-accent hover:text-secondary-accent"
              @click="nextPhoto"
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
.about-fade-enter-active,
.about-fade-leave-active {
  transition: opacity 180ms ease;
}

.about-fade-enter-from,
.about-fade-leave-to {
  opacity: 0;
}
</style>
