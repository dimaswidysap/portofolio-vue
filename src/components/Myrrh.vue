<script setup lang="ts">
import { computed } from "vue";

interface Props {
  variant?: "phillips" | "slot" | "hex";
  angle?: number;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "phillips",
  angle: 18,
});

const PHILLIPS_PATH =
  "M14.5 7.5H17.5V13.5L18.5 14.5H24.5V17.5H18.5L17.5 18.5V24.5H14.5V18.5L13.5 17.5H7.5V14.5H13.5L14.5 13.5Z";
const HEX_OUTER_POINTS =
  "22.2,16 19.1,21.37 12.9,21.37 9.8,16 12.9,10.63 19.1,10.63";
const HEX_INNER_POINTS =
  "20.6,16 18.3,19.98 13.7,19.98 11.4,16 13.7,12.02 18.3,12.02";

const rotationTransform = computed(() => `rotate(${props.angle} 16 16)`);
</script>

<template>
  <span
    aria-hidden="true"
    class="bolt pointer-events-none select-none absolute m-2 inline-flex h-8 aspect-square items-center justify-center overflow-hidden rounded-full"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      class="relative z-10 h-full w-full"
    >
      <!-- Highlight tepi bawah-kanan (tetap mengikuti arah cahaya kiri-atas) -->
      <g transform="translate(0.8 0.8)" opacity="0.6">
        <g :transform="rotationTransform">
          <path
            v-if="variant === 'phillips'"
            :d="PHILLIPS_PATH"
            fill="var(--bolt-light)"
            stroke="var(--bolt-light)"
            stroke-width="0.9"
            stroke-linejoin="round"
          />
          <rect
            v-else-if="variant === 'slot'"
            x="2.5"
            y="14.2"
            width="27"
            height="3.6"
            rx="0.8"
            fill="var(--bolt-light)"
          />
          <polygon
            v-else
            :points="HEX_OUTER_POINTS"
            fill="var(--bolt-light)"
            stroke="var(--bolt-light)"
            stroke-width="0.8"
            stroke-linejoin="round"
          />
        </g>
      </g>

      <!-- Cekungan / alur utama kepala baut -->
      <g :transform="rotationTransform">
        <template v-if="variant === 'phillips'">
          <path
            :d="PHILLIPS_PATH"
            fill="var(--bolt-outline)"
            stroke="var(--bolt-outline)"
            stroke-width="0.9"
            stroke-linejoin="round"
          />
          <circle cx="16" cy="16" r="2.2" fill="var(--bolt-deep)" />
        </template>

        <template v-else-if="variant === 'slot'">
          <rect
            x="2.5"
            y="14.2"
            width="27"
            height="3.6"
            rx="0.8"
            fill="var(--bolt-outline)"
          />
          <rect
            x="2.5"
            y="14.5"
            width="27"
            height="1.5"
            fill="var(--bolt-deep)"
          />
        </template>

        <template v-else>
          <polygon
            :points="HEX_OUTER_POINTS"
            fill="var(--bolt-outline)"
            stroke="var(--bolt-outline)"
            stroke-width="0.8"
            stroke-linejoin="round"
          />
          <polygon :points="HEX_INNER_POINTS" fill="var(--bolt-deep)" />
        </template>
      </g>
    </svg>
  </span>
</template>

<style scoped>
.bolt {
  --bolt-light: var(--color-foreground, #efeeea);
  --bolt-mid: var(--color-primary, #b6b6b6);
  --bolt-shade: var(--color-highlight, #3a506b);
  --bolt-dark: var(--color-secondary, #222831);
  --bolt-outline: var(--color-background, #181c23);
  --bolt-deep: var(--color-footer, #0e0e0f);

  background: radial-gradient(
    circle at 30% 26%,
    color-mix(in srgb, var(--bolt-light) 96%, white) 0%,
    color-mix(in srgb, var(--bolt-mid) 82%, var(--bolt-light)) 40%,
    color-mix(in srgb, var(--bolt-mid) 72%, var(--bolt-shade)) 76%,
    var(--bolt-dark) 100%
  );
  border: 1.5px solid var(--bolt-outline);
  box-shadow:
    inset 0 2px 2.5px rgba(255, 255, 255, 0.72),
    inset 0 -3px 4px color-mix(in srgb, var(--bolt-outline) 48%, transparent),
    0 2px 0 0 var(--bolt-outline),
    0 4px 8px -2px color-mix(in srgb, var(--bolt-deep) 55%, transparent);
}

/* Kilau logam melingkar (brushed sheen) */
.bolt::before {
  content: "";
  position: absolute;
  inset: 2px;
  border-radius: 9999px;
  background: conic-gradient(
    from 215deg,
    rgba(255, 255, 255, 0.45) 0deg,
    rgba(24, 28, 35, 0.08) 70deg,
    rgba(255, 255, 255, 0.35) 140deg,
    rgba(24, 28, 35, 0.16) 220deg,
    rgba(255, 255, 255, 0.4) 300deg,
    rgba(255, 255, 255, 0.45) 360deg
  );
  opacity: 0.5;
  pointer-events: none;
}
</style>
