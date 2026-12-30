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

const formatOrder = (index: number): string => {
  return String(index + 1).padStart(2, "0");
};

const selectProject = (index: number): void => {
  activeIndex.value = index;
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
  <section class="folder-shell" aria-label="Arsip Portofolio Project">
    <!-- Deretan Tab Label (Hanya Angka Urutan) -->
    <div class="folder-tabs" role="tablist" aria-label="Daftar nomor project">
      <button
        v-for="(project, index) in projects"
        :key="index"
        type="button"
        role="tab"
        class="folder-tab"
        :class="{ 'is-active': activeIndex === index }"
        :aria-selected="activeIndex === index"
        :aria-label="`Project ${formatOrder(index)}: ${project.title}`"
        aria-controls="folder-active-panel"
        @click="selectProject(index)"
      >
        <!-- [TAMBAHAN] Bentuk SVG tab folder melengkung halus -->
        <svg
          class="tab-bg"
          viewBox="0 0 120 42"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            class="tab-bg-shape"
            d="M 0,42 L 10,12 Q 14,2 25,2 L 95,2 Q 106,2 110,12 L 120,42 Z"
          />
          <path
            class="tab-bg-stroke"
            d="M 0,42 L 10,12 Q 14,2 25,2 L 95,2 Q 106,2 110,12 L 120,42"
            fill="none"
          />
        </svg>

        <span class="tab-number">{{ formatOrder(index) }}</span>
      </button>
    </div>

    <!-- Badan Folder Fisik -->
    <div class="folder-jacket">
      <div
        id="folder-active-panel"
        class="folder-body"
        role="tabpanel"
        :aria-label="
          activeProject
            ? `Detail project ${formatOrder(activeIndex)}`
            : 'Tidak ada project'
        "
      >
        <Transition name="sheet-swap" mode="out-in">
          <article v-if="activeProject" :key="activeIndex" class="folder-sheet">
            <!-- Header Folder: Metadata, Judul & Tautan -->
            <header class="sheet-header">
              <div class="header-main">
                <p class="sheet-meta">
                  FILE {{ formatOrder(activeIndex) }} /
                  {{ formatOrder(projects.length - 1) }}
                </p>
                <h2 class="sheet-title">{{ activeProject.title }}</h2>
                <p class="sheet-description">
                  {{ activeProject.description }}
                </p>
              </div>

              <div class="sheet-actions">
                <a
                  :href="activeProject.demoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="action-btn action-btn--primary"
                >
                  Live Demo
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  :href="activeProject.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="action-btn action-btn--secondary"
                >
                  Repository
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </header>

            <!-- Daftar Teknologi -->
            <div class="sheet-section">
              <h3 class="section-label">Teknologi</h3>
              <ul class="tech-list" aria-label="Teknologi yang digunakan">
                <li
                  v-for="(tech, techIndex) in activeProject.technologies"
                  :key="techIndex"
                  class="tech-badge"
                >
                  {{ tech }}
                </li>
              </ul>
            </div>

            <!-- Galeri Screenshot -->
            <div class="sheet-section">
              <div class="gallery-header">
                <h3 class="section-label">Screenshot</h3>
                <p class="desktop-hint">
                  Klik 2× pada gambar untuk membuka preview (desktop)
                </p>
              </div>

              <div class="screenshot-grid">
                <figure
                  v-for="(shot, shotIndex) in activeProject.screenshots"
                  :key="shotIndex"
                  class="screenshot-card"
                >
                  <div
                    class="screenshot-frame"
                    @dblclick="
                      handleScreenshotDblClick(shot, shotIndex, activeProject)
                    "
                  >
                    <img
                      :src="shot"
                      :alt="`Screenshot ${formatOrder(shotIndex)} dari ${activeProject.title}`"
                      class="screenshot-img"
                      draggable="false"
                    />
                  </div>
                  <figcaption class="screenshot-caption">
                    <span>FIG. {{ formatOrder(shotIndex) }}</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </article>

          <p v-else class="empty-state">
            Belum ada data project untuk ditampilkan.
          </p>
        </Transition>
      </div>
    </div>

    <!-- Modal Preview Gambar (Khusus Desktop, Drag dengan Mouse) -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div
          v-if="preview"
          class="preview-overlay"
          role="dialog"
          aria-modal="true"
          :aria-label="`Preview ${preview.alt}`"
        >
          <div class="preview-topbar">
            <div class="preview-info">
              <span class="preview-counter">
                {{ formatOrder(preview.shotIndex) }} /
                {{ formatOrder(preview.totalShots - 1) }}
              </span>
              <span class="preview-title">{{ preview.projectTitle }}</span>
            </div>

            <span class="preview-hint">
              Tahan &amp; geser mouse untuk menggeser gambar
            </span>

            <button
              type="button"
              class="preview-close-btn"
              @click="closePreview"
            >
              Close [Esc]
            </button>
          </div>

          <div class="preview-stage" @click.self="handleStageClick">
            <img
              :src="preview.src"
              :alt="preview.alt"
              class="preview-img"
              :class="{ 'is-dragging': isDragging }"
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

<style scoped>
.folder-shell {
  --paper: var(--color-foreground);
  --paper-inactive: color-mix(
    in srgb,
    var(--color-foreground) 62%,
    var(--color-primary)
  );
  --paper-back: var(--color-primary);
  --paper-tint: color-mix(
    in srgb,
    var(--color-foreground) 82%,
    var(--color-primary)
  );
  --ink: var(--color-background);
  --ink-secondary: var(--color-secondary);
  --ink-muted: var(--color-highlight);
  --line: color-mix(in srgb, var(--color-primary) 72%, var(--color-highlight));
  --accent: var(--color-secondary-accent);
  --shadow-ink: var(--color-footer);

  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 24px 16px 40px;
  color: var(--ink);
  font-family: var(--font-sans);
  box-sizing: border-box;
}

.folder-shell *,
.folder-shell *::before,
.folder-shell *::after {
  box-sizing: border-box;
}

/* ---------- Folder Tabs ---------- */
.folder-tabs {
  display: flex;
  align-items: flex-end;
  gap: 0;
  padding: 8px 20px 0;
  margin-bottom: -1px;
  position: relative;
  z-index: 2;
  overflow-x: auto;
  scrollbar-width: none;
}

.folder-tabs::-webkit-scrollbar {
  display: none;
}

.folder-tab {
  position: relative;
  flex: 0 0 auto;
  min-width: 96px;
  height: 38px;
  padding: 0 28px;
  margin-right: -12px;
  border: none;
  background: transparent;
  color: var(--ink-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.14em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 1;
  transition:
    color 0.16s ease,
    height 0.16s ease;
}

.tab-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.tab-bg-shape {
  fill: var(--paper-inactive);
  transition: fill 0.16s ease;
}

.tab-bg-stroke {
  stroke: var(--line);
  stroke-width: 1.5;
  vector-effect: non-scaling-stroke;
}

.folder-tab:hover:not(.is-active) {
  color: var(--ink);
  z-index: 2;
}

.folder-tab:hover:not(.is-active) .tab-bg-shape {
  fill: var(--paper-tint);
}

.folder-tab:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -3px;
}

.folder-tab.is-active {
  height: 44px;
  color: var(--ink);
  z-index: 4;
}

.folder-tab.is-active .tab-bg-shape {
  fill: var(--paper);
}

.folder-tab.is-active .tab-bg-stroke {
  stroke: var(--line);
}

.tab-number {
  position: relative;
  z-index: 1;
  display: inline-block;
  line-height: 1;
  padding-top: 2px;
}

/* ---------- Folder Jacket & Body ---------- */
.folder-jacket {
  position: relative;
  padding-top: 6px;
  background-color: var(--paper-back);
  border-radius: 12px;
  box-shadow:
    0 2px 0 color-mix(in srgb, var(--shadow-ink) 12%, transparent),
    0 20px 44px color-mix(in srgb, var(--shadow-ink) 28%, transparent);
}

.folder-body {
  position: relative;
  z-index: 1;
  background-color: var(--paper);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 28px;
  min-height: 440px;
}

.folder-sheet {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

/* ---------- Header ---------- */
.sheet-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--line);
}

.header-main {
  max-width: 680px;
}

.sheet-meta {
  margin: 0 0 8px;
  padding-left: 10px;
  border-left: 3px solid var(--accent);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink-muted);
}

.sheet-title {
  margin: 0 0 10px;
  font-size: clamp(1.5rem, 2.8vw, 2.15rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: var(--ink);
}

.sheet-description {
  margin: 0;
  font-size: 15px;
  line-height: 1.65;
  color: var(--ink-muted);
}

.sheet-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  flex-shrink: 0;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 6px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color 0.16s ease,
    color 0.16s ease,
    border-color 0.16s ease;
}

.action-btn--primary {
  background-color: var(--ink);
  color: var(--paper);
  border: 1px solid var(--ink);
}

.action-btn--primary:hover {
  background-color: var(--accent);
  border-color: var(--accent);
  color: var(--ink);
}

.action-btn--secondary {
  background-color: transparent;
  color: var(--ink-secondary);
  border: 1px solid var(--line);
}

.action-btn--secondary:hover {
  border-color: var(--ink-secondary);
  background-color: var(--paper-tint);
  color: var(--ink);
}

/* ---------- Sections ---------- */
.sheet-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-label {
  margin: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink-muted);
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.tech-badge {
  padding: 5px 11px;
  background-color: var(--paper-tint);
  border: 1px solid var(--line);
  border-radius: 4px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  color: var(--ink-secondary);
}

/* ---------- Gallery ---------- */
.gallery-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.desktop-hint {
  margin: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 11px;
  color: var(--ink-muted);
}

.screenshot-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 18px;
}

.screenshot-card {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.screenshot-frame {
  aspect-ratio: 16 / 10;
  width: 100%;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 6px;
  background-color: var(--paper-tint);
  cursor: zoom-in;
  user-select: none;
  transition:
    border-color 0.18s ease,
    box-shadow 0.18s ease;
}

.screenshot-frame:hover {
  border-color: var(--accent);
  box-shadow: 0 8px 20px color-mix(in srgb, var(--shadow-ink) 16%, transparent);
}

.screenshot-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
  -webkit-user-drag: none;
  transition: transform 0.25s ease;
}

.screenshot-frame:hover .screenshot-img {
  transform: scale(1.025);
}

.screenshot-caption {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 10px;
  letter-spacing: 0.14em;
  color: var(--ink-muted);
}

.empty-state {
  margin: 0;
  padding: 40px 0;
  text-align: center;
  color: var(--ink-muted);
}

/* ---------- Desktop Preview Modal (Teleport ke body) ---------- */
.preview-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  background-color: color-mix(in srgb, var(--color-footer) 94%, transparent);
  color: var(--color-foreground);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.preview-topbar {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 24px;
  border-bottom: 1px solid
    color-mix(in srgb, var(--color-primary) 24%, transparent);
  background-color: color-mix(
    in srgb,
    var(--color-background) 96%,
    transparent
  );
}

.preview-info {
  display: flex;
  align-items: baseline;
  gap: 12px;
  min-width: 0;
}

.preview-counter {
  font-size: 12px;
  letter-spacing: 0.12em;
  color: var(--color-primary);
  flex-shrink: 0;
}

.preview-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-foreground);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.preview-hint {
  font-size: 11px;
  color: var(--color-primary);
  white-space: nowrap;
}

.preview-close-btn {
  flex-shrink: 0;
  padding: 7px 14px;
  border: 1px solid color-mix(in srgb, var(--color-primary) 55%, transparent);
  border-radius: 4px;
  background-color: var(--color-secondary);
  color: var(--color-foreground);
  font-family: inherit;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease;
}

.preview-close-btn:hover {
  background-color: var(--color-secondary-accent);
  color: var(--color-background);
  border-color: var(--color-secondary-accent);
}

.preview-stage {
  flex: 1;
  min-height: 0;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.preview-img {
  display: block;
  max-width: 90vw;
  height: auto;
  border: 1px solid color-mix(in srgb, var(--color-highlight) 55%, transparent);
  border-radius: 4px;
  box-shadow: 0 24px 60px
    color-mix(in srgb, var(--color-footer) 70%, transparent);
  cursor: grab;
  user-select: none;
  -webkit-user-drag: none;
  will-change: transform;
}

.preview-img.is-dragging {
  cursor: grabbing;
}

/* ---------- Transitions ---------- */
.sheet-swap-enter-active,
.sheet-swap-leave-active {
  transition:
    opacity 0.16s ease,
    transform 0.16s ease;
}

.sheet-swap-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.sheet-swap-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.18s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

/* ---------- Responsive (Mobile) ---------- */
@media (max-width: 767px) {
  .folder-shell {
    padding: 16px 12px 32px;
  }

  .folder-tabs {
    padding: 6px 12px 0;
  }

  .folder-tab {
    min-width: 78px;
    height: 36px;
    padding: 0 22px;
  }

  .folder-tab.is-active {
    height: 42px;
  }

  .folder-body {
    padding: 20px 16px;
  }

  .sheet-header {
    flex-direction: column;
    gap: 18px;
  }

  .sheet-actions {
    width: 100%;
  }

  .action-btn {
    flex: 1 1 auto;
    justify-content: center;
  }

  .desktop-hint {
    display: none;
  }

  .screenshot-frame {
    cursor: default;
  }
}
</style>
