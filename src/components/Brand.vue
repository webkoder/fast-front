<template>
  <div class="brand pa-3" @click="$emit('click')">
    <span>FF</span>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.brand {
  font-weight: bold;
  font-size: 1.5rem;
  cursor: pointer;
}
</style>
