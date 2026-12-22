<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import {
  aboutCertificates,
  type CertificateItem,
} from "@/constants/aboutCertificates";

const ALL_CATEGORY = "Semua";
const selectedCategory = ref<string>(ALL_CATEGORY);
const lightboxIndex = ref<number | null>(null);
let previousOverflow = "";

const categories = computed<string[]>(() => {
  const unique = new Set(aboutCertificates.map((item) => item.category));
  return [ALL_CATEGORY, ...unique];
});

const filteredCertificates = computed<CertificateItem[]>(() => {
  if (selectedCategory.value === ALL_CATEGORY) return aboutCertificates;
  return aboutCertificates.filter(
    (item) => item.category === selectedCategory.value,
  );
});

const activeCertificate = computed<CertificateItem | null>(() => {
  if (lightboxIndex.value === null) return null;
  return filteredCertificates.value[lightboxIndex.value] ?? null;
});

const formatOrder = (index: number): string =>
  String(index + 1).padStart(2, "0");

const selectCategory = (category: string): void => {
  selectedCategory.value = category;
  if (lightboxIndex.value !== null) closeLightbox();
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

const nextCert = (): void => {
  const total = filteredCertificates.value.length;
  if (lightboxIndex.value === null || total === 0) return;
  lightboxIndex.value = (lightboxIndex.value + 1) % total;
};

const prevCert = (): void => {
  const total = filteredCertificates.value.length;
  if (lightboxIndex.value === null || total === 0) return;
  lightboxIndex.value = (lightboxIndex.value - 1 + total) % total;
};

const handleKeydown = (event: KeyboardEvent): void => {
  if (lightboxIndex.value === null) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") nextCert();
  if (event.key === "ArrowLeft") prevCert();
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
    id="sertifikat"
    class="scroll-mt-28 w-full"
    aria-labelledby="certificates-heading"
  >
    <!-- Header Section + Filter Kategori -->
    <div
      class="mb-8 flex flex-col gap-4 border-b-2 border-secondary pb-4 md:flex-row md:items-end md:justify-between"
    >
      <div>
        <p
          class="mb-2 inline-flex items-center gap-2 font-montserrat text-[11px] font-bold uppercase tracking-[0.2em] text-primary"
        >
          <span
            class="inline-block h-2 w-2 bg-secondary-accent"
            aria-hidden="true"
          ></span>
          04 / Sertifikat
        </p>
        <h2
          id="certificates-heading"
          class="font-lilita text-3xl tracking-wide text-foreground sm:text-4xl"
        >
          Lisensi &amp; Sertifikasi
        </h2>
      </div>

      <!-- Tab Filter Kategori -->
      <div
        class="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter kategori sertifikat"
      >
        <button
          v-for="(category, index) in categories"
          :key="index"
          type="button"
          :aria-pressed="selectedCategory === category"
          class="cursor-pointer rounded-lg border-2 px-3 py-1.5 font-montserrat text-[11px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-accent"
          :class="
            selectedCategory === category
              ? 'border-secondary-accent bg-secondary-accent text-background'
              : 'border-highlight/60 bg-secondary text-foreground hover:border-secondary-accent hover:text-secondary-accent'
          "
          @click="selectCategory(category)"
        >
          {{ category }}
        </button>
      </div>
    </div>

    <!-- Grid Kartu Sertifikat (kertas terang agar kontras dari bagian Pendidikan) -->
    <div
      v-if="filteredCertificates.length > 0"
      class="grid grid-cols-1 gap-6 md:grid-cols-2"
    >
      <article
        v-for="(cert, index) in filteredCertificates"
        :key="index"
        class="cert-card group flex flex-col overflow-hidden rounded-2xl bg-foreground text-background"
      >
        <!-- Thumbnail Sertifikat -->
        <button
          type="button"
          class="relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden border-b-2 border-background/15 bg-background/5 p-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-secondary-accent"
          :aria-label="`Perbesar sertifikat ${cert.title}`"
          @click="openLightbox(index)"
        >
          <img
            :src="cert.imageUrl"
            :alt="cert.alt"
            class="h-full w-full rounded-lg border border-background/15 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            loading="lazy"
          />
          <span
            class="absolute left-5 top-5 rounded-md bg-background/95 px-2 py-0.5 font-montserrat text-[10px] font-bold uppercase tracking-[0.16em] text-secondary-accent"
          >
            {{ formatOrder(index) }}
          </span>
        </button>

        <!-- Detail Sertifikat -->
        <div class="flex flex-1 flex-col justify-between gap-4 p-5">
          <div>
            <div class="mb-2 flex items-center justify-between gap-2">
              <span
                class="rounded-md bg-background px-2.5 py-0.5 font-montserrat text-[10px] font-bold uppercase tracking-[0.14em] text-secondary-accent"
              >
                {{ cert.category }}
              </span>
              <span class="font-montserrat text-xs font-bold text-highlight">
                {{ cert.year }}
              </span>
            </div>

            <h3
              class="font-montserrat text-lg font-extrabold leading-snug text-background"
            >
              {{ cert.title }}
            </h3>
            <p class="mt-1 font-poppins text-sm font-medium text-highlight">
              {{ cert.issuer }}
            </p>
            <p
              class="mt-2 font-mono text-[11px] tracking-wider text-background/60"
            >
              ID: {{ cert.credentialCode }}
            </p>
          </div>

          <div
            class="flex flex-wrap items-center gap-2.5 border-t border-background/15 pt-4"
          >
            <button
              type="button"
              class="cursor-pointer rounded-lg border-2 border-background bg-background px-3.5 py-2 font-montserrat text-[11px] font-bold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-secondary-accent hover:bg-secondary-accent hover:text-background"
              @click="openLightbox(index)"
            >
              Preview
            </button>

            <a
              :href="cert.credentialUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-lg border-2 border-background/25 px-3.5 py-2 font-montserrat text-[11px] font-bold uppercase tracking-[0.12em] text-background transition-colors hover:border-background"
            >
              Kredensial
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>
    </div>

    <p
      v-else
      class="rounded-2xl border-2 border-secondary bg-secondary/50 px-6 py-10 text-center font-poppins text-sm text-primary"
    >
      Belum ada sertifikat untuk kategori "{{ selectedCategory }}".
    </p>

    <!-- Modal Preview Sertifikat (pt-24 sm:pt-28 agar tidak tertutup navbar) -->
    <Teleport to="body">
      <Transition name="cert-fade">
        <div
          v-if="activeCertificate && lightboxIndex !== null"
          class="fixed inset-0 z-50 flex flex-col bg-footer/95 px-5 pb-5 pt-24 text-foreground sm:px-8 sm:pb-8 sm:pt-28"
          role="dialog"
          aria-modal="true"
          :aria-label="`Preview sertifikat ${activeCertificate.title}`"
          @click.self="closeLightbox"
        >
          <div
            class="flex items-center justify-between gap-4 border-b border-secondary pb-4"
          >
            <div class="flex min-w-0 items-baseline gap-3">
              <span
                class="shrink-0 font-montserrat text-xs font-bold tracking-widest text-secondary-accent"
              >
                {{ formatOrder(lightboxIndex) }} /
                {{ formatOrder(filteredCertificates.length - 1) }}
              </span>
              <span class="truncate font-lilita text-xl tracking-wide">
                {{ activeCertificate.title }}
              </span>
              <span
                class="hidden truncate font-poppins text-xs text-primary sm:inline"
              >
                — {{ activeCertificate.issuer }}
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

          <div
            class="relative flex min-h-0 flex-1 items-center justify-center py-6"
            @click.self="closeLightbox"
          >
            <img
              :src="activeCertificate.imageUrl"
              :alt="activeCertificate.alt"
              class="max-h-full max-w-full rounded-xl border-2 border-secondary object-contain"
            />
          </div>

          <div
            class="flex items-center justify-between gap-4 border-t border-secondary pt-4"
          >
            <button
              type="button"
              class="cursor-pointer rounded-lg border border-highlight bg-secondary px-3.5 py-1.5 font-montserrat text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:border-secondary-accent hover:text-secondary-accent"
              @click="prevCert"
            >
              ← Prev
            </button>

            <a
              :href="activeCertificate.credentialUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="hidden font-montserrat text-xs font-bold uppercase tracking-wider text-secondary-accent hover:underline sm:inline"
            >
              Buka Kredensial ↗
            </a>

            <button
              type="button"
              class="cursor-pointer rounded-lg border border-highlight bg-secondary px-3.5 py-1.5 font-montserrat text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:border-secondary-accent hover:text-secondary-accent"
              @click="nextCert"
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
.cert-card {
  box-shadow:
    0 4px 0 0 #c2bfb6,
    0 0 0 2px var(--color-background, #181c23),
    0 4px 0 2px var(--color-background, #181c23),
    0 12px 24px -8px rgba(0, 0, 0, 0.45);
}

.cert-fade-enter-active,
.cert-fade-leave-active {
  transition: opacity 180ms ease;
}

.cert-fade-enter-from,
.cert-fade-leave-to {
  opacity: 0;
}
</style>
