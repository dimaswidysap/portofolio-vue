<script setup lang="ts">
import { aboutEducation } from "@/constants/aboutEducation";

const formatOrder = (index: number): string =>
  String(index + 1).padStart(2, "0");
</script>

<template>
  <section
    id="pendidikan"
    class="scroll-mt-28 w-full"
    aria-labelledby="education-heading"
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
          03 / Pendidikan
        </p>
        <h2
          id="education-heading"
          class="font-lilita text-3xl tracking-wide text-foreground sm:text-4xl"
        >
          Riwayat Pendidikan
        </h2>
      </div>

      <p class="font-montserrat text-xs font-semibold text-primary">
        {{ formatOrder(aboutEducation.length - 1) }} Jenjang &amp; Jalur Belajar
      </p>
    </div>

    <!-- Vertical Vector Timeline -->
    <ol class="relative flex flex-col gap-6 pl-8 sm:pl-10">
      <!-- Garis sumbu vertikal -->
      <span
        aria-hidden="true"
        class="absolute bottom-3 left-[7px] top-3 w-0.5 bg-highlight sm:left-[9px]"
      ></span>

      <li v-for="(edu, index) in aboutEducation" :key="index" class="relative">
        <!-- Node vektor persegi -->
        <span
          aria-hidden="true"
          class="absolute -left-8 top-6 h-4 w-4 border-2 border-background sm:-left-10 sm:h-5 sm:w-5"
          :class="edu.isCurrent ? 'bg-secondary-accent' : 'bg-foreground'"
        ></span>

        <article
          class="edu-card grid grid-cols-1 gap-5 rounded-2xl border-2 bg-secondary p-5 sm:p-6 md:grid-cols-12 md:gap-6"
          :class="
            edu.isCurrent ? 'border-secondary-accent' : 'border-highlight/50'
          "
        >
          <!-- Kolom Periode & Jenjang -->
          <div class="flex flex-col gap-2 md:col-span-4 lg:col-span-3">
            <span
              class="inline-flex w-fit items-center rounded-md px-2.5 py-1 font-montserrat text-xs font-bold tracking-wider"
              :class="
                edu.isCurrent
                  ? 'bg-secondary-accent text-background'
                  : 'bg-background text-secondary-accent'
              "
            >
              {{ edu.period }}
            </span>

            <p
              class="font-montserrat text-xs font-bold uppercase tracking-[0.14em] text-primary"
            >
              {{ edu.level }}
            </p>
            <p class="font-poppins text-xs text-primary/80">
              {{ edu.location }}
            </p>
          </div>

          <!-- Kolom Detail Institusi -->
          <div
            class="border-t border-highlight/40 pt-4 md:col-span-8 md:border-l md:border-t-0 md:pl-6 md:pt-0 lg:col-span-9"
          >
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <h3
                class="font-montserrat text-lg font-extrabold text-foreground sm:text-xl"
              >
                {{ edu.institution }}
              </h3>
              <span
                class="font-montserrat text-[11px] font-bold tracking-widest text-primary/70"
              >
                #{{ formatOrder(index) }}
              </span>
            </div>

            <p
              class="mt-0.5 font-montserrat text-sm font-bold text-secondary-accent"
            >
              {{ edu.major }}
            </p>

            <p class="mt-3 font-poppins text-sm leading-relaxed text-primary">
              {{ edu.description }}
            </p>

            <ul
              class="mt-4 flex flex-wrap gap-2"
              :aria-label="`Materi utama di ${edu.institution}`"
            >
              <li
                v-for="(topic, topicIndex) in edu.highlights"
                :key="topicIndex"
                class="rounded-md border border-highlight/60 bg-background px-2.5 py-1 font-montserrat text-[11px] font-semibold text-foreground"
              >
                {{ topic }}
              </li>
            </ul>
          </div>
        </article>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.edu-card {
  box-shadow: 0 4px 0 0 var(--color-footer, #0e0e0f);
}
</style>
