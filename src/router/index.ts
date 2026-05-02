import { createRouter, createWebHistory } from "vue-router";
import PrivateLayout from "@/layouts/PrivateLayout.vue";
import PublicLayout from "@/layouts/PublicLayout.vue";
import { privateAuthRoutes, publicAuthRoutes } from "./auth";
import DashboardView from "@/view/DashboardView.vue";
import PublicHomeView from "@/view/PublicHomeView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: PublicLayout,
      children: [
        {
          path: "",
          name: "public-home",
          component: PublicHomeView,
        },
        ...publicAuthRoutes,
      ],
    },
    {
      path: "/app",
      component: PrivateLayout,
      children: [
        {
          path: "",
          name: "dashboard",
          component: DashboardView,
        },
        ...privateAuthRoutes,
      ],
    },
    {
      path: "/:pathMatch(.*)*",
      redirect: "/",
    },
  ],
});

export default router;
