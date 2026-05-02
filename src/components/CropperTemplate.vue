<script setup lang="ts">
defineProps<{
  src: string;
}>();
</script>

<template>
  <cropper-canvas background>
    <cropper-image
      :src="src"
      rotatable
      scalable
      skewable
      translatable
    ></cropper-image>
    <cropper-shade hidden></cropper-shade>
    <cropper-handle action="select" plain></cropper-handle>
    <cropper-selection
      initial-coverage="0.5"
      movable
      resizable
      aspect-ratio="1"
    >
      <cropper-grid role="grid" bordered covered></cropper-grid>
      <cropper-crosshair centered></cropper-crosshair>
      <cropper-handle
        action="move"
        theme-color="rgba(255, 255, 255, 0.35)"
      ></cropper-handle>
      <cropper-handle action="n-resize"></cropper-handle>
      <cropper-handle action="e-resize"></cropper-handle>
      <cropper-handle action="s-resize"></cropper-handle>
      <cropper-handle action="w-resize"></cropper-handle>
      <cropper-handle action="ne-resize"></cropper-handle>
      <cropper-handle action="nw-resize"></cropper-handle>
      <cropper-handle action="se-resize"></cropper-handle>
      <cropper-handle action="sw-resize"></cropper-handle>
    </cropper-selection>
  </cropper-canvas>
</template>

<style scoped>
cropper-canvas {
  width: 100%;
  height: 500px;
}

cropper-selection {
  border-radius: 50%;
  outline: rgba(0, 0, 0, 0.5) solid 9999px;
}
</style>
