<script setup lang="ts">
import { RouterView, useRouter } from "vue-router";
import Brand from "@/components/Brand.vue";
import UserAvatar from "@/components/UserAvatar.vue";

const router = useRouter();

function goHome() {
  router.push("/");
}

function goLogin() {
  router.push("/login");
}

function goRegister() {
  router.push("/register");
}
</script>

<template>
  <v-app class="layout layout-public">
    <v-app-bar elevation="1" color="surface">
      <Brand @click="goHome" />
      <v-btn variant="text" prepend-icon="mdi-home" @click="goHome">Home</v-btn>
      <v-spacer />
      <v-menu>
        <template #activator="{ props }">
          <span v-bind="props" class="avatar-trigger">
            <UserAvatar />
          </span>
        </template>
        <v-list density="compact" min-width="180">
          <v-list-item
            prepend-icon="mdi-login"
            title="Login"
            @click="goLogin"
          />
          <v-list-item
            prepend-icon="mdi-account-plus"
            title="Registrar"
            @click="goRegister"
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
