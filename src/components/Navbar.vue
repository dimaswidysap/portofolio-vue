<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { NAV_LINKS } from "@/constants/navLinks";

const isMenuOpen = ref(false);
const navMenuRef = ref<HTMLElement | null>(null);
const hamburgerBtnRef = ref<HTMLElement | null>(null);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};

const handleClickOutside = (event: MouseEvent) => {
  if (!isMenuOpen.value) return;

  const target = event.target as Node;
  const isClickInsideMenu = navMenuRef.value?.contains(target);
  const isClickOnButton = hamburgerBtnRef.value?.contains(target);

  if (!isClickInsideMenu && !isClickOnButton) {
    closeMenu();
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

<template>
  <header
    class="w-full text-[70%] md:text-[90%] lg:text-[100%] flex justify-center p-2 items-center h-16 md:h-20 fixed z-100 top-0 left-0"
  >
    <section
      class="flex bg-foreground lg:bg-transparent px-1 lg:px-0 justify-between w-full items-center h-full rounded-2xl shadow-2xl lg:shadow-none"
    >
      <div class="bg-secondary-accent rounded-xl">
        <p class="py-2 px-1.5 font-black">Widy</p>
      </div>

      <!-- Navigasi Mobile & Desktop -->
      <div
        ref="navMenuRef"
        :class="isMenuOpen ? 'translate-x-0' : 'translate-x-[120%]'"
        class="absolute lg:translate-x-0 transition-transform duration-300 ease-in-out top-full mt-2 lg:mt-0 bg-foreground lg:shadow-2xl right-0 mx-2 py-2 px-10 rounded-xl lg:static md:w-max"
      >
        <ul class="gap-3 flex flex-col lg:flex-row items-center">
          <li v-for="item in NAV_LINKS" :key="item.path">
            <RouterLink
              :to="item.path"
              @click="closeMenu"
              exact-active-class="text-secondary-accent"
              class="hover:text-secondary-accent font-black font-montserrat transition"
            >
              {{ item.label }}
            </RouterLink>
          </li>
        </ul>
      </div>

      <div class="flex h-full items-center gap-2">
        <div>
          <a
            class="hidden md:flex bg-foreground py-2 px-1.5 font-black rounded-xl text-secondary-accent lg:shadow-2xl"
            href=""
            >dimaswidysaputra41@mail.com</a
          >
          <a
            href=""
            class="md:hidden bg-secondary-accent py-1 px-2 text-foreground rounded-xl font-bold"
            >Book a Call</a
          >
        </div>

        <!-- Tombol Hamburger / Close Menu -->
        <button
          ref="hamburgerBtnRef"
          type="button"
          @click="toggleMenu"
          aria-label="Toggle Menu"
          class="h-[80%] lg:hidden aspect-square bg-background rounded-full flex justify-center items-center flex-col cursor-pointer transition-all duration-300"
          :class="isMenuOpen ? 'gap-1.5' : 'gap-0.5'"
        >
          <!-- Baris Atas -->
          <span
            class="inline-flex w-full h-1.5 justify-center items-center transition-all duration-300"
            :class="isMenuOpen ? 'gap-2' : 'gap-1'"
          >
            <span
              class="inline-flex h-full bg-secondary-accent rounded-full transition-all duration-300"
              :class="isMenuOpen ? 'w-2.5 rotate-45' : 'aspect-square'"
            ></span>
            <span
              class="inline-flex h-full bg-secondary-accent rounded-full transition-all duration-300"
              :class="isMenuOpen ? 'w-2.5 -rotate-45' : 'aspect-square'"
            ></span>
          </span>

          <!-- Baris Bawah -->
          <span
            class="inline-flex w-full h-1.5 justify-center items-center transition-all duration-300"
            :class="isMenuOpen ? 'gap-2' : 'gap-1'"
          >
            <span
              class="inline-flex h-full bg-secondary-accent rounded-full transition-all duration-300"
              :class="isMenuOpen ? 'w-2.5 -rotate-45' : 'aspect-square'"
            ></span>
            <span
              class="inline-flex h-full bg-secondary-accent rounded-full transition-all duration-300"
              :class="isMenuOpen ? 'w-2.5 rotate-45' : 'aspect-square'"
            ></span>
          </span>
        </button>
      </div>
    </section>
  </header>
</template>
