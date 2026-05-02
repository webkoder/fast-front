<script setup lang="ts">
import Brand from "@/components/Brand.vue";
import { RouterView, useRouter } from "vue-router";

const router = useRouter();

function goPublicHome() {
  router.push("/");
}

function goSettings() {
  router.push("/app/settings");
}

function goLogin() {
  router.push("/login");
}
</script>

<template>
  <v-app class="layout layout-private">
    <v-app-bar elevation="1" color="surface">
      <Brand @click="goPublicHome" />
      <v-btn variant="text" prepend-icon="mdi-home" @click="goPublicHome"
        >Home</v-btn
      >
      <v-spacer />
      <v-menu>
        <template #activator="{ props }">
          <v-avatar
            v-bind="props"
            image="https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png"
            class="avatar-trigger"
          />
        </template>
        <v-list density="compact" min-width="220">
          <v-list-item
            prepend-icon="mdi-cog"
            title="Configuracoes"
            @click="goSettings"
          />
          <v-list-item
            prepend-icon="mdi-logout"
            title="Sair"
            @click="goLogin"
          />
        </v-list>
      </v-menu>
    </v-app-bar>

    <v-main>
      <RouterView />
    </v-main>
  </v-app>
</template>

<style scoped>
.avatar-trigger {
  cursor: pointer;
}
</style>
