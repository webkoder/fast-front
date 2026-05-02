<script setup lang="ts">
import { ref } from "vue";

const clicks = ref(0);

function incrementClicks() {
  clicks.value += 1;
}
</script>

<template>
  <section class="grid">
    <v-card>
      <v-card-title>Painel do usuario</v-card-title>
      <v-card-text>
        <p>Voce esta autenticado na area logada.</p>
        <div class="counter-row">
          <span>Contador de cliques</span>
          <v-chip color="primary" variant="flat">{{ clicks }}</v-chip>
        </div>
        <v-btn color="primary" prepend-icon="mdi-plus" @click="incrementClicks">
          Somar clique
        </v-btn>
      </v-card-text>
    </v-card>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  gap: 1rem;
}

.counter-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 1rem 0;
}
</style>
