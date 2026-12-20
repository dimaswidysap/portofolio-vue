import { createRouter, createWebHistory } from "vue-router";
import MainLayout from "@/layouts/MainLayout.vue";
import HomeView from "@/views/HomeView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: MainLayout,
      children: [
        {
          path: "",
          name: "home",
          component: HomeView,
        },
        {
          path: "illustrator",
          name: "illustrator",
          component: () => import("@/views/IllustratorView.vue"),
        },
        {
          path: "Frontend",
          name: "Frontend",
          component: () => import("@/views/FrontendView.vue"),
        },
        {
          path: "Aboutme",
          name: "About Me",
          component: () => import("@/views/AboutmeView.vue"),
        },
        {
          path: "Contact",
          name: "Contact",
          component: () => import("@/views/ContactView.vue"),
        },
      ],
    },
  ],
  scrollBehavior() {
    return { top: 0, left: 0 };
  },
});

export default router;
