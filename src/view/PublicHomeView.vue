<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();
</script>

<template>
  <section class="grid">
    <v-card>
      <v-card-title>Bem-vindo</v-card-title>
      <v-card-text>
        <p>Esta e a area publica para visitantes.</p>
        <div class="actions">
          <v-btn
            color="primary"
            prepend-icon="mdi-login"
            @click="router.push('/login')"
          >
            Entrar
          </v-btn>
          <v-btn
            color="secondary"
            prepend-icon="mdi-account-plus"
            @click="router.push('/register')"
          >
            Criar conta
          </v-btn>
        </div>
      </v-card-text>
    </v-card>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  gap: 1rem;
}

.actions {
  margin-top: 1rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
</style>
