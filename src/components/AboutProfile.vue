<script setup lang="ts">
import { aboutProfile } from "@/constants/aboutProfile";
</script>

<template>
  <section
    id="profil"
    class="scroll-mt-28 w-full"
    aria-labelledby="profile-heading"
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
          02 / Profil
        </p>
        <h2
          id="profile-heading"
          class="font-lilita text-3xl tracking-wide text-foreground sm:text-4xl"
        >
          Tentang Diri Saya
        </h2>
      </div>

      <span
        class="inline-flex w-fit items-center gap-2 rounded-lg border border-highlight bg-secondary px-3 py-1 font-montserrat text-[11px] font-bold uppercase tracking-[0.14em] text-foreground"
      >
        <span
          class="inline-block h-2 w-2 rounded-full bg-secondary-accent"
          aria-hidden="true"
        ></span>
        {{ aboutProfile.status }}
      </span>
    </div>

    <!-- Artboard Profil (bg-foreground mengikuti gaya Hero HomeView) -->
    <div
      class="profile-artboard relative rounded-3xl bg-foreground p-6 text-background sm:p-8 lg:p-10"
    >
      <!-- Handle sudut artboard -->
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

      <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <!-- Kolom Kiri: Identitas & Data Singkat -->
        <aside class="flex flex-col justify-between gap-6 lg:col-span-4">
          <div>
            <p
              class="inline-flex rounded-md bg-background px-2.5 py-1 font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-secondary-accent"
            >
              {{ aboutProfile.tagline }}
            </p>
            <h3
              class="mt-3 font-lilita text-3xl leading-tight text-background sm:text-4xl"
            >
              {{ aboutProfile.fullName }}
            </h3>
            <p
              class="mt-1 font-montserrat text-xs font-bold uppercase tracking-[0.14em] text-highlight"
            >
              {{ aboutProfile.role }}
            </p>
          </div>

          <!-- Ringkasan Metadata -->
          <dl
            class="divide-y divide-background/15 border-y border-background/15"
          >
            <div
              v-for="(fact, index) in aboutProfile.facts"
              :key="index"
              class="flex flex-col gap-0.5 py-3"
            >
              <dt
                class="font-montserrat text-[10px] font-bold uppercase tracking-[0.18em] text-highlight"
              >
                {{ fact.label }}
              </dt>
              <dd class="font-poppins text-sm font-semibold text-background">
                {{ fact.value }}
              </dd>
            </div>
          </dl>
        </aside>

        <!-- Kolom Kanan: Narasi, Fokus Kerja, dan Tools -->
        <div
          class="flex flex-col justify-between gap-7 border-t border-background/15 pt-7 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
        >
          <div class="space-y-4">
            <p
              class="font-montserrat text-xl font-extrabold leading-snug text-background sm:text-2xl"
            >
              {{ aboutProfile.headline }}
            </p>

            <div
              class="space-y-3.5 font-poppins text-sm leading-relaxed text-background/80 sm:text-[15px]"
            >
              <p
                v-for="(paragraph, index) in aboutProfile.paragraphs"
                :key="index"
              >
                {{ paragraph }}
              </p>
            </div>
          </div>

          <!-- Dua Fokus Utama -->
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <article
              v-for="(area, index) in aboutProfile.focusAreas"
              :key="index"
              class="rounded-2xl border-2 border-background/15 bg-background/[0.04] p-4"
            >
              <p
                class="font-montserrat text-[10px] font-bold uppercase tracking-[0.18em] text-highlight"
              >
                0{{ index + 1 }} • Fokus
              </p>
              <h4
                class="mt-1 font-montserrat text-sm font-extrabold text-background"
              >
                {{ area.title }}
              </h4>
              <p
                class="mt-1.5 font-poppins text-xs leading-relaxed text-background/75"
              >
                {{ area.description }}
              </p>
            </article>
          </div>

          <!-- Perangkat & Teknologi Utama -->
          <div>
            <p
              class="mb-2.5 font-montserrat text-[10px] font-bold uppercase tracking-[0.18em] text-highlight"
            >
              Alat &amp; Teknologi Utama
            </p>
            <ul
              class="flex flex-wrap gap-2"
              aria-label="Daftar alat dan teknologi"
            >
              <li
                v-for="(tool, index) in aboutProfile.tools"
                :key="index"
                class="rounded-lg border-2 border-background bg-background px-3 py-1 font-montserrat text-[11px] font-bold tracking-wide text-foreground"
              >
                {{ tool }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.profile-artboard {
  --btn-depth: 5px;
  --btn-side: #c2bfb6;
  --btn-rim: rgba(255, 255, 255, 0.9);
  --btn-outline: var(--color-background, #181c23);
  box-shadow:
    inset 0 2px 0 0 var(--btn-rim),
    0 var(--btn-depth) 0 0 var(--btn-side),
    0 0 0 2px var(--btn-outline),
    0 var(--btn-depth) 0 2px var(--btn-outline),
    0 calc(var(--btn-depth) + 8px) 18px -6px rgba(0, 0, 0, 0.45);
}
</style>
