<script setup lang="ts">
import { aboutExperience } from "@/constants/aboutExperience";

const formatOrder = (index: number): string =>
  String(index + 1).padStart(2, "0");
</script>

<template>
  <section
    id="pengalaman"
    class="scroll-mt-28 w-full"
    aria-labelledby="experience-heading"
  >
    <!-- Header Section -->
    <div
      class="mb-8 flex flex-col gap-3 border-b-2 border-secondary pb-4 sm:flex-row sm:items-end sm:justify-between"
    >
      <div>
        <h2
          id="experience-heading"
          class="font-lilita text-3xl tracking-wide text-foreground sm:text-4xl"
        >
          Pengalaman Kerja
        </h2>
      </div>

      <p class="font-montserrat text-xs font-semibold text-primary">
        {{ formatOrder(aboutExperience.length - 1) }} Pengalaman &amp; Proyek
      </p>
    </div>

    <!-- Artboard Dossier Pengalaman Kerja -->
    <div
      class="exp-artboard relative rounded-3xl bg-foreground text-background"
    >
      <!-- Handle sudut artboard -->
      <span
        aria-hidden="true"
        class="absolute left-0 top-0 z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 border-2 border-background bg-secondary-accent"
      ></span>
      <span
        aria-hidden="true"
        class="absolute right-0 top-0 z-10 h-3 w-3 translate-x-1/2 -translate-y-1/2 border-2 border-background bg-secondary-accent"
      ></span>
      <span
        aria-hidden="true"
        class="absolute bottom-0 left-0 z-10 h-3 w-3 -translate-x-1/2 translate-y-1/2 border-2 border-background bg-secondary-accent"
      ></span>
      <span
        aria-hidden="true"
        class="absolute bottom-0 right-0 z-10 h-3 w-3 translate-x-1/2 translate-y-1/2 border-2 border-background bg-secondary-accent"
      ></span>

      <ol
        v-if="aboutExperience.length > 0"
        class="divide-y-2 divide-background/15"
      >
        <li
          v-for="(exp, index) in aboutExperience"
          :key="index"
          class="p-6 sm:p-8 lg:p-9"
        >
          <article class="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
            <!-- Kolom Kiri: Indeks, Periode & Tipe Pekerjaan -->
            <div class="flex flex-col gap-3 md:col-span-4">
              <div class="flex items-center gap-2.5">
                <span
                  class="font-montserrat text-[11px] font-bold uppercase tracking-[0.2em] text-highlight"
                >
                  EXP. {{ formatOrder(index) }}
                </span>
                <span
                  v-if="exp.isCurrent"
                  class="inline-flex items-center gap-1.5 rounded-md border border-background bg-secondary-accent px-2 py-0.5 font-montserrat text-[10px] font-extrabold uppercase tracking-[0.12em] text-background"
                >
                  <span
                    class="inline-block h-1.5 w-1.5 rounded-full bg-background"
                    aria-hidden="true"
                  ></span>
                  Aktif
                </span>
              </div>

              <span
                class="inline-flex w-fit items-center rounded-lg px-3 py-1 font-montserrat text-xs font-bold tracking-wider"
                :class="
                  exp.isCurrent
                    ? 'bg-background text-secondary-accent'
                    : 'border-2 border-background/20 bg-background/[0.06] text-background'
                "
              >
                {{ exp.period }}
              </span>

              <div class="flex flex-wrap items-center gap-2 pt-0.5">
                <span
                  class="rounded-md border border-highlight/50 px-2.5 py-0.5 font-montserrat text-[10px] font-bold uppercase tracking-[0.14em] text-highlight"
                >
                  {{ exp.employmentType }}
                </span>
              </div>

              <p class="font-poppins text-xs font-medium text-background/70">
                {{ exp.location }}
              </p>
            </div>

            <!-- Kolom Kanan: Posisi, Perusahaan, Pencapaian & Tools -->
            <div
              class="flex flex-col gap-4 border-t border-background/15 pt-5 md:col-span-8 md:border-l md:border-t-0 md:pl-8 md:pt-0"
            >
              <div>
                <h3
                  class="font-montserrat text-lg font-extrabold leading-snug text-background sm:text-xl"
                >
                  {{ exp.role }}
                </h3>
                <p
                  class="mt-1 font-montserrat text-sm font-bold text-highlight"
                >
                  {{ exp.company }}
                </p>
              </div>

              <p
                class="font-poppins text-sm leading-relaxed text-background/80"
              >
                {{ exp.summary }}
              </p>

              <!-- Poin Kontribusi / Tanggung Jawab -->
              <ul
                v-if="exp.achievements.length > 0"
                class="flex flex-col gap-2"
                :aria-label="`Kontribusi di ${exp.company}`"
              >
                <li
                  v-for="(item, achIndex) in exp.achievements"
                  :key="achIndex"
                  class="flex items-start gap-2.5 font-poppins text-xs leading-relaxed text-background/85 sm:text-sm"
                >
                  <span
                    class="mt-1.5 inline-block h-2 w-2 shrink-0 border border-background bg-secondary-accent"
                    aria-hidden="true"
                  ></span>
                  <span>{{ item }}</span>
                </li>
              </ul>

              <!-- Tools / Teknologi yang Dipakai -->
              <div
                v-if="exp.tools.length > 0"
                class="border-t border-background/15 pt-4"
              >
                <ul
                  class="flex flex-wrap gap-2"
                  :aria-label="`Teknologi yang digunakan di ${exp.company}`"
                >
                  <li
                    v-for="(tool, toolIndex) in exp.tools"
                    :key="toolIndex"
                    class="rounded-md border-2 border-background bg-background px-2.5 py-1 font-montserrat text-[11px] font-bold tracking-wide text-foreground"
                  >
                    {{ tool }}
                  </li>
                </ul>
              </div>
            </div>
          </article>
        </li>
      </ol>

      <p
        v-else
        class="px-6 py-10 text-center font-poppins text-sm text-highlight"
      >
        Belum ada data pengalaman kerja untuk ditampilkan.
      </p>
    </div>
  </section>
</template>

<style scoped>
.exp-artboard {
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
