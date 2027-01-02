<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { projects, type Project } from "@/constants/project-website";

interface PreviewState {
  src: string;
  alt: string;
  projectTitle: string;
  shotIndex: number;
  totalShots: number;
}

const activeIndex = ref<number>(0);

const activeProject = computed<Project | undefined>(() => {
  return projects[activeIndex.value];
});

// [DIUBAH] Menghilangkan padding angka "0" di depan nomor folder
const formatOrder = (index: number): string => {
  return String(index + 1);
};

/* ---------- State & Interaksi Tumpukan Gambar (Deck) ---------- */
const activeShotIndex = ref<number>(0);
const isDeckDragging = ref<boolean>(false);
const deckDragX = ref<number>(0);

let deckStartX = 0;
let activePointerId: number | null = null;
const SWIPE_THRESHOLD = 60;

const totalActiveShots = computed<number>(() => {
  return activeProject.value?.screenshots.length ?? 0;
});

const selectProject = (index: number): void => {
  activeIndex.value = index;
  activeShotIndex.value = 0;
  deckDragX.value = 0;
  isDeckDragging.value = false;
};

const nextShot = (): void => {
  if (totalActiveShots.value <= 1) return;
  activeShotIndex.value = (activeShotIndex.value + 1) % totalActiveShots.value;
};

const prevShot = (): void => {
  if (totalActiveShots.value <= 1) return;
  activeShotIndex.value =
    (activeShotIndex.value - 1 + totalActiveShots.value) %
    totalActiveShots.value;
};

const selectShot = (index: number): void => {
  activeShotIndex.value = index;
};

const handleDeckPointerDown = (event: PointerEvent): void => {
  if (totalActiveShots.value <= 1) return;
  if (event.pointerType === "mouse" && event.button !== 0) return;

  activePointerId = event.pointerId;
  deckStartX = event.clientX;
  deckDragX.value = 0;
  isDeckDragging.value = true;

  const target = event.currentTarget as HTMLElement | null;
  target?.setPointerCapture?.(event.pointerId);
};

const handleDeckPointerMove = (event: PointerEvent): void => {
  if (!isDeckDragging.value || event.pointerId !== activePointerId) return;
  deckDragX.value = event.clientX - deckStartX;
};

const finishDeckDrag = (event: PointerEvent): void => {
  if (!isDeckDragging.value || event.pointerId !== activePointerId) return;

  const movedX = deckDragX.value;
  isDeckDragging.value = false;
  deckDragX.value = 0;
  activePointerId = null;

  if (movedX <= -SWIPE_THRESHOLD) {
    nextShot();
  } else if (movedX >= SWIPE_THRESHOLD) {
    prevShot();
  }
};

const getCardOffset = (index: number): number => {
  const total = totalActiveShots.value;
  if (total === 0) return 0;
  return (index - activeShotIndex.value + total) % total;
};

const getDeckCardStyle = (index: number) => {
  const offset = getCardOffset(index);

  if (offset === 0) {
    const rotate = deckDragX.value * 0.04;
    return {
      zIndex: 30,
      opacity: 1,
      transform: `translate3d(${deckDragX.value}px, 0px, 0) rotate(${rotate}deg) scale(1)`,
    };
  }

  if (offset === 1) {
    return {
      zIndex: 20,
      opacity: 0.92,
      transform: "translate3d(14px, 12px, 0) rotate(2.5deg) scale(0.96)",
    };
  }

  if (offset === 2) {
    return {
      zIndex: 10,
      opacity: 0.78,
      transform: "translate3d(26px, 22px, 0) rotate(5deg) scale(0.92)",
    };
  }

  return {
    zIndex: 0,
    opacity: 0,
    pointerEvents: "none" as const,
    transform: "translate3d(34px, 28px, 0) rotate(6deg) scale(0.88)",
  };
};

/* ---------- Desktop-Only Preview & Mouse Panning ---------- */
const preview = ref<PreviewState | null>(null);
const isDragging = ref<boolean>(false);
const panOffset = ref<{ x: number; y: number }>({ x: 0, y: 0 });

let dragStartX = 0;
let dragStartY = 0;
let originOffsetX = 0;
let originOffsetY = 0;
let hasMovedDuringDrag = false;
let previousBodyOverflow = "";

const isDesktopViewport = (): boolean => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(min-width: 768px) and (hover: hover)").matches;
};

const handleScreenshotDblClick = (
  src: string,
  shotIndex: number,
  project: Project,
): void => {
  if (!isDesktopViewport()) return;

  previousBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";

  panOffset.value = { x: 0, y: 0 };
  preview.value = {
    src,
    alt: `Screenshot ${formatOrder(shotIndex)} untuk ${project.title}`,
    projectTitle: project.title,
    shotIndex,
    totalShots: project.screenshots.length,
  };
};

const handleMouseMove = (event: MouseEvent): void => {
  if (!isDragging.value) return;

  const deltaX = event.clientX - dragStartX;
  const deltaY = event.clientY - dragStartY;

  if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
    hasMovedDuringDrag = true;
  }

  panOffset.value = {
    x: originOffsetX + deltaX,
    y: originOffsetY + deltaY,
  };
};

const stopMouseDrag = (): void => {
  isDragging.value = false;
  window.removeEventListener("mousemove", handleMouseMove);
  window.removeEventListener("mouseup", stopMouseDrag);
};

const startMouseDrag = (event: MouseEvent): void => {
  if (event.button !== 0 || !preview.value) return;

  event.preventDefault();
  isDragging.value = true;
  hasMovedDuringDrag = false;
  dragStartX = event.clientX;
  dragStartY = event.clientY;
  originOffsetX = panOffset.value.x;
  originOffsetY = panOffset.value.y;

  window.addEventListener("mousemove", handleMouseMove);
  window.addEventListener("mouseup", stopMouseDrag);
};

const closePreview = (): void => {
  stopMouseDrag();
  preview.value = null;
  document.body.style.overflow = previousBodyOverflow;
};

const handleStageClick = (): void => {
  if (hasMovedDuringDrag) {
    hasMovedDuringDrag = false;
    return;
  }
  closePreview();
};

const handleKeydown = (event: KeyboardEvent): void => {
  if (event.key === "Escape" && preview.value !== null) {
    closePreview();
  }
};

const previewImageStyle = computed(() => ({
  transform: `translate3d(${panOffset.value.x}px, ${panOffset.value.y}px, 0)`,
}));

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleKeydown);
  stopMouseDrag();
  if (preview.value !== null) {
    document.body.style.overflow = previousBodyOverflow;
  }
});
</script>

<template>
  <section
    class="mx-auto box-border w-full max-w-6xl px-3 pt-4 pb-8 font-sans text-background md:px-4 md:pt-6 md:pb-10"
    aria-label="Arsip Portofolio Project"
  >
    <div
      class="relative z-20 -mb-px flex items-end gap-0 overflow-x-auto px-3 pt-1.5 md:px-5 md:pt-2"
      role="tablist"
      aria-label="Daftar nomor project"
    >
      <button
        v-for="(project, index) in projects"
        :key="index"
        type="button"
        role="tab"
        class="group relative -mr-3 inline-flex min-w-20 flex-none cursor-pointer items-center justify-center border-0 bg-transparent px-5 font-lilita text-sm font-normal tracking-wider transition-all duration-150 ease-in-out focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary-accent md:min-w-24 md:px-7 md:text-base"
        :class="
          activeIndex === index
            ? 'z-30 h-10 text-background md:h-11'
            : 'z-10 h-9 text-highlight hover:z-20 hover:text-background md:h-10'
        "
        :aria-selected="activeIndex === index"
        :aria-label="`Project ${formatOrder(index)}: ${project.title}`"
        aria-controls="folder-active-panel"
        @click="selectProject(index)"
      >
        <svg
          class="pointer-events-none absolute inset-0 z-0 h-full w-full"
          viewBox="0 0 120 42"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            class="transition-colors duration-150 ease-in-out"
            :class="
              activeIndex === index
                ? 'fill-foreground'
                : 'fill-primary group-hover:fill-foreground/85'
            "
            d="M 0,42 L 10,12 Q 14,2 25,2 L 95,2 Q 106,2 110,12 L 120,42 Z"
          />
        </svg>

        <span class="relative z-10 inline-block pt-0.5 leading-none">
          {{ formatOrder(index) }}
        </span>
      </button>
    </div>

    <div class="relative rounded-xl shadow-2xl shadow-footer/30">
      <div
        id="folder-active-panel"
        class="relative z-10 min-h-110 rounded-xl bg-foreground px-4 py-5 md:p-7"
        role="tabpanel"
        :aria-label="
          activeProject
            ? `Detail project ${formatOrder(activeIndex)}`
            : 'Tidak ada project'
        "
      >
        <Transition
          mode="out-in"
          enter-active-class="transition-all duration-150 ease-in-out"
          leave-active-class="transition-all duration-150 ease-in-out"
          enter-from-class="translate-y-1.5 opacity-0"
          leave-to-class="-translate-y-1 opacity-0"
        >
          <article
            v-if="activeProject"
            :key="activeIndex"
            class="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10"
          >
            <div class="flex flex-col gap-6 lg:col-span-5">
              <header class="flex flex-col gap-3 pb-1">
                <h2
                  class="m-0 font-lilita text-[4pc] leading-tight font-normal tracking-wide text-background md:text-[5pc]"
                >
                  {{ activeProject.title }}
                </h2>
                <p
                  class="m-0 text-sm leading-relaxed text-highlight md:text-base"
                >
                  {{ activeProject.description }}
                </p>
              </header>

              <div class="flex flex-col gap-3">
                <h3
                  class="m-0 font-lilita text-sm font-normal tracking-wider text-highlight uppercase"
                >
                  Teknologi
                </h3>
                <ul
                  class="m-0 flex list-none flex-wrap gap-2 p-0"
                  aria-label="Teknologi yang digunakan"
                >
                  <li
                    v-for="(tech, techIndex) in activeProject.technologies"
                    :key="techIndex"
                    class="rounded bg-primary/25 px-3 py-1 font-sans text-xs font-medium text-secondary"
                  >
                    {{ tech }}
                  </li>
                </ul>
              </div>

              <div class="flex flex-wrap gap-2.5 pt-1">
                <a
                  :href="activeProject.demoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex flex-auto items-center justify-center gap-2 rounded-md border border-background bg-background px-4 py-2.5 font-lilita text-sm font-normal tracking-wider whitespace-nowrap text-foreground uppercase no-underline transition-colors duration-150 ease-in-out hover:border-secondary-accent hover:bg-secondary-accent hover:text-background sm:flex-initial"
                >
                  Live Demo
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  :href="activeProject.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex flex-auto items-center justify-center gap-2 rounded-md border border-primary bg-transparent px-4 py-2.5 font-lilita text-sm font-normal tracking-wider whitespace-nowrap text-secondary uppercase no-underline transition-colors duration-150 ease-in-out hover:border-secondary hover:bg-primary/25 hover:text-background sm:flex-initial"
                >
                  Repository
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div class="flex flex-col gap-4 lg:col-span-7">
              <div class="pr-7 pb-6">
                <div
                  class="relative aspect-16/10 w-full touch-pan-y select-none"
                  @pointerdown="handleDeckPointerDown"
                  @pointermove="handleDeckPointerMove"
                  @pointerup="finishDeckDrag"
                  @pointercancel="finishDeckDrag"
                >
                  <figure
                    v-for="(shot, shotIndex) in activeProject.screenshots"
                    :key="shotIndex"
                    class="absolute inset-0 m-0 overflow-hidden rounded-lg border border-primary bg-foreground shadow-lg will-change-transform"
                    :class="[
                      getCardOffset(shotIndex) === 0
                        ? isDeckDragging
                          ? 'cursor-grabbing'
                          : 'cursor-grab border-secondary-accent/70 shadow-xl'
                        : 'cursor-pointer transition-all duration-300 ease-out',
                      getCardOffset(shotIndex) === 0 && !isDeckDragging
                        ? 'transition-all duration-300 ease-out'
                        : '',
                    ]"
                    :style="getDeckCardStyle(shotIndex)"
                    @click="
                      getCardOffset(shotIndex) !== 0 && selectShot(shotIndex)
                    "
                    @dblclick="
                      getCardOffset(shotIndex) === 0 &&
                      handleScreenshotDblClick(shot, shotIndex, activeProject)
                    "
                  >
                    <img
                      :src="shot"
                      :alt="`Screenshot ${formatOrder(shotIndex)} dari ${activeProject.title}`"
                      class="block h-full w-full object-cover select-none"
                      draggable="false"
                    />
                  </figure>
                </div>
              </div>

              <div
                class="flex flex-wrap items-center justify-between gap-3 pt-1"
              >
                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    :disabled="totalActiveShots <= 1"
                    aria-label="Gambar sebelumnya"
                    class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-primary bg-transparent font-sans text-sm font-semibold text-secondary transition-colors duration-150 hover:border-secondary hover:bg-primary/25 hover:text-background disabled:cursor-not-allowed disabled:opacity-40"
                    @click="prevShot"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    :disabled="totalActiveShots <= 1"
                    aria-label="Gambar berikutnya"
                    class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-primary bg-transparent font-sans text-sm font-semibold text-secondary transition-colors duration-150 hover:border-secondary hover:bg-primary/25 hover:text-background disabled:cursor-not-allowed disabled:opacity-40"
                    @click="nextShot"
                  >
                    →
                  </button>
                </div>

                <div
                  v-if="totalActiveShots > 1"
                  class="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Pilih urutan screenshot"
                >
                  <button
                    v-for="(_, dotIndex) in activeProject.screenshots"
                    :key="dotIndex"
                    type="button"
                    :aria-label="`Tampilkan screenshot ${formatOrder(dotIndex)}`"
                    :aria-selected="activeShotIndex === dotIndex"
                    class="h-2 cursor-pointer rounded-full border-0 transition-all duration-200"
                    :class="
                      activeShotIndex === dotIndex
                        ? 'w-6 bg-secondary-accent'
                        : 'w-2 bg-primary hover:bg-highlight'
                    "
                    @click="selectShot(dotIndex)"
                  ></button>
                </div>
              </div>
            </div>
          </article>

          <p v-else class="m-0 py-10 text-center text-highlight">
            Belum ada data project untuk ditampilkan.
          </p>
        </Transition>
      </div>
    </div>

    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-200 ease-in-out"
        leave-active-class="transition-opacity duration-200 ease-in-out"
        enter-from-class="opacity-0"
        leave-to-class="opacity-0"
      >
        <div
          v-if="preview"
          class="fixed inset-0 z-200 flex flex-col bg-footer/95 font-sans text-foreground"
          role="dialog"
          aria-modal="true"
          :aria-label="`Preview ${preview.alt}`"
        >
          <div
            class="relative z-20 flex items-center justify-between gap-4 border-b border-primary/25 bg-background/95 px-6 py-3.5"
          >
            <div class="flex min-w-0 items-baseline gap-3">
              <span
                class="shrink-0 font-lilita text-sm tracking-wider text-primary"
              >
                {{ formatOrder(preview.shotIndex) }} /
                {{ formatOrder(preview.totalShots - 1) }}
              </span>
              <span
                class="truncate font-lilita text-base font-normal tracking-wide text-foreground"
              >
                {{ preview.projectTitle }}
              </span>
            </div>

            <button
              type="button"
              class="shrink-0 cursor-pointer rounded border border-primary/55 bg-secondary px-3.5 py-1.5 font-lilita text-xs font-normal tracking-wider text-foreground uppercase transition-colors duration-150 ease-in-out hover:border-secondary-accent hover:bg-secondary-accent hover:text-background"
              @click="closePreview"
            >
              Close [Esc]
            </button>
          </div>

          <div
            class="flex min-h-0 flex-1 items-center justify-center overflow-hidden p-6"
            @click.self="handleStageClick"
          >
            <img
              :src="preview.src"
              :alt="preview.alt"
              class="block h-auto max-w-full rounded border border-highlight/55 shadow-2xl shadow-footer/70 select-none will-change-transform"
              :class="isDragging ? 'cursor-grabbing' : 'cursor-grab'"
              :style="previewImageStyle"
              draggable="false"
              @mousedown="startMouseDrag"
            />
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
