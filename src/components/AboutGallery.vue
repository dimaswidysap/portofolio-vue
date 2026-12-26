<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import {
  aboutGalleryPhotos,
  type GalleryPhoto,
} from "@/constants/aboutGallery";

const lightboxIndex = ref<number | null>(null);
// Menyimpan rasio asli (naturalWidth / naturalHeight) per index gambar
const imageRatios = ref<Record<number, number>>({});
let previousOverflow = "";

const activePhoto = computed<GalleryPhoto | null>(() => {
  if (lightboxIndex.value === null) return null;
  return aboutGalleryPhotos[lightboxIndex.value] ?? null;
});

// Dipanggil otomatis saat gambar selesai dimuat
const onImageLoad = (index: number, event: Event): void => {
  const img = event.target as HTMLImageElement;
  if (img.naturalWidth > 0 && img.naturalHeight > 0) {
    const rawRatio = img.naturalWidth / img.naturalHeight;
    // Opsional: batasi agar gambar super lebar/tinggi tidak merusak layout
    imageRatios.value[index] = Number(rawRatio.toFixed(3));
  }
};

// Ambil rasio asli jika sudah termuat, fallback ke 0.8 (4/5)
const getCardStyle = (index: number) => {
  const ratio = imageRatios.value[index] ?? 0.8;
  return {
    "--hover-ratio": String(ratio),
  };
};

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
        <h2
          id="gallery-heading"
          class="font-lilita text-3xl tracking-wide text-foreground sm:text-4xl"
        >
          My moments
        </h2>
      </div>
    </div>

    <!-- Horizontal Gallery Strip -->
    <div
      class="gallery-strip flex w-full items-stretch gap-4 overflow-x-auto pb-2 sm:overflow-visible sm:pb-0"
    >
      <button
        v-for="(photo, index) in aboutGalleryPhotos"
        :key="index"
        type="button"
        class="gallery-card group relative cursor-zoom-in overflow-hidden rounded-2xl border-2 border-highlight/50 bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-accent"
        :style="getCardStyle(index)"
        :aria-label="`Perbesar foto ${photo.alt}`"
        @click="openLightbox(index)"
      >
        <img
          :src="photo.src"
          :alt="photo.alt"
          class="gallery-img h-full w-full object-cover"
          loading="lazy"
          @load="onImageLoad(index, $event)"
        />
      </button>
    </div>

    <!-- Modal Lightbox -->
    <Teleport to="body">
      <Transition name="about-fade">
        <div
          v-if="activePhoto && lightboxIndex !== null"
          class="fixed inset-0 z-50 flex flex-col bg-footer/95 px-5 pb-5 pt-24 text-foreground sm:px-8 sm:pb-8 sm:pt-28"
          role="dialog"
          aria-modal="true"
          :aria-label="`Preview foto ${activePhoto.alt}`"
          @click.self="closeLightbox"
        >
          <!-- Bar Atas -->
          <div
            class="flex items-center justify-end border-b border-secondary pb-4"
          >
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
.gallery-card {
  --card-h: 280px;
  height: var(--card-h);
  min-width: 90px;
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: 0%;
  transition:
    flex-grow 600ms cubic-bezier(0.22, 1, 0.36, 1),
    flex-basis 600ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 350ms ease;
  will-change: flex-grow, flex-basis;
}

/* Lebar hover otomatis mengikuti rasio asli gambar (--hover-ratio) */
.gallery-card:hover {
  flex-basis: calc(var(--card-h) * var(--hover-ratio, 0.8));
  flex-grow: 0;
  border-color: var(--color-secondary, currentColor);
}

.gallery-img {
  transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.gallery-card:hover .gallery-img {
  transform: scale(1.03);
}

@media (min-width: 640px) {
  .gallery-card {
    --card-h: 360px;
  }
}

@media (min-width: 1024px) {
  .gallery-card {
    --card-h: 420px;
  }
}

.gallery-strip {
  scrollbar-width: none;
}
.gallery-strip::-webkit-scrollbar {
  display: none;
}

.about-fade-enter-active,
.about-fade-leave-active {
  transition: opacity 200ms ease;
}

.about-fade-enter-from,
.about-fade-leave-to {
  opacity: 0;
}
</style>
