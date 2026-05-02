import type { RouteRecordRaw } from "vue-router";

import LoginView from "@/auth/view/LoginView.vue";
import RegisterView from "@/auth/view/RegisterView.vue";
import UserSettingsView from "@/auth/view/UserSettingsView.vue";

export const publicAuthRoutes: RouteRecordRaw[] = [
  {
    path: "login",
    name: "login",
    component: LoginView,
  },
  {
    path: "register",
    name: "register",
    component: RegisterView,
  },
];

export const privateAuthRoutes: RouteRecordRaw[] = [
  {
    path: "settings",
    name: "user-settings",
    component: UserSettingsView,
  },
];
