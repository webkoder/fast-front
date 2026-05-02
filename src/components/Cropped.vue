<script setup lang="ts">
import { ref } from "vue";
import Cropper from "cropperjs";

type ValidatableForm = {
  validate: () => Promise<{ valid: boolean }>;
};

const avatarFile = ref<File | null>(null);
const avatarPreview = ref("");
const avatarForm = ref<ValidatableForm | null>(null);
const showCropperDialog = ref(false);
const isCropperReady = ref(false);
const cropper = ref<Cropper | null>(null);
const cropperImageRef = ref<HTMLImageElement | null>(null);
const avatarRawImage = ref("");
const avatarFileInputRef = ref<HTMLInputElement | null>(null);

const createAvatarFileRule = (files: FileList | null) => {
  if (!files || files.length === 0) return true;
  const file = files[0];
  const validTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!validTypes.includes(file.type)) {
    return "Formato de imagem invalido. Use JPG, PNG ou WebP";
  }
  if (file.size > 5 * 1024 * 1024) {
    return "Arquivo muito grande. Maximo 5MB";
  }
  return true;
};

async function submitAvatarSettings() {
  const validationResult = await avatarForm.value?.validate();

  if (!validationResult?.valid) {
    return;
  }
}

function handleAvatarFileSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files && input.files[0]) {
    const fileValidationResult = createAvatarFileRule(input.files);
    if (fileValidationResult !== true) {
      input.value = "";
      return;
    }

    const file = input.files[0];
    avatarFile.value = file;
    isCropperReady.value = false;
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = String(e.target?.result || "");
      avatarRawImage.value = imageData;
      showCropperDialog.value = true;
    };
    reader.readAsDataURL(file);
  }
}

function openAvatarFilePicker() {
  avatarFileInputRef.value?.click();
}

function initializeCropper() {
  if (!cropperImageRef.value) {
    return;
  }

  isCropperReady.value = false;

  if (cropper.value) {
    cropper.value.destroy();
  }

  const template =
    "<cropper-canvas background>" +
    "<cropper-image rotatable scalable skewable translatable initialCenterSize='0.75'></cropper-image>" +
    "<cropper-shade hidden></cropper-shade>" +
    '<cropper-handle action="select" plain></cropper-handle>' +
    '<cropper-selection initial-coverage="0.75" movable resizable aspect-ratio="1">' +
    '<cropper-grid role="grid" bordered covered></cropper-grid>' +
    "<cropper-crosshair centered></cropper-crosshair>" +
    '<cropper-handle action="move" theme-color="rgba(255, 255, 255, 0.35)"></cropper-handle>' +
    '<cropper-handle action="n-resize"></cropper-handle>' +
    '<cropper-handle action="e-resize"></cropper-handle>' +
    '<cropper-handle action="s-resize"></cropper-handle>' +
    '<cropper-handle action="w-resize"></cropper-handle>' +
    '<cropper-handle action="ne-resize"></cropper-handle>' +
    '<cropper-handle action="nw-resize"></cropper-handle>' +
    '<cropper-handle action="se-resize"></cropper-handle>' +
    '<cropper-handle action="sw-resize"></cropper-handle>' +
    "</cropper-selection>" +
    "</cropper-canvas>";

  cropper.value = new Cropper(cropperImageRef.value, { template });
  cropper.value.getCropperImage()?.$ready(() => {
    isCropperReady.value = true;
  });
}

async function applyCrop() {
  if (!cropper.value || !isCropperReady.value) {
    return;
  }

  try {
    const selection = cropper.value.getCropperSelection();
    if (!selection) {
      return;
    }
    const squareCanvas = await selection.$toCanvas({
      width: 480,
      height: 480,
    });

    const size = 480;
    const circleCanvas = document.createElement("canvas");
    circleCanvas.width = size;
    circleCanvas.height = size;

    const context = circleCanvas.getContext("2d");
    if (!context) {
      return;
    }

    context.beginPath();
    context.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    context.closePath();
    context.clip();
    context.drawImage(squareCanvas, 0, 0, size, size);

    avatarPreview.value = circleCanvas.toDataURL("image/png");
  } catch (error) {
    console.error("Erro ao recortar avatar:", error);
    avatarPreview.value = avatarRawImage.value;
  } finally {
    isCropperReady.value = false;
    showCropperDialog.value = false;
    avatarRawImage.value = "";
    if (cropper.value) {
      cropper.value.destroy();
      cropper.value = null;
    }
  }
}

function cancelCrop() {
  isCropperReady.value = false;
  showCropperDialog.value = false;
  avatarRawImage.value = "";
  if (!avatarPreview.value) {
    avatarFile.value = null;
  }
  if (cropper.value) {
    cropper.value.destroy();
    cropper.value = null;
  }
}
</script>

<template>
  <v-card class="avatar-card" rounded="lg">
    <v-card-title>Avatar</v-card-title>
    <v-card-text>
      <v-form
        ref="avatarForm"
        class="form"
        @submit.prevent="submitAvatarSettings"
      >
        <div class="avatar-preview">
          <v-avatar v-if="avatarPreview" :image="avatarPreview" size="200" />
          <v-avatar v-else size="200">
            <v-icon size="80">mdi-account-circle</v-icon>
          </v-avatar>
        </div>

        <div class="field-group my-4">
          <input
            ref="avatarFileInputRef"
            id="avatar-file-input"
            type="file"
            accept="image/*"
            style="display: none"
            @change="handleAvatarFileSelected"
          />
          <v-btn
            color="secondary"
            prepend-icon="mdi-image-plus"
            @click="openAvatarFilePicker"
          >
            Selecionar imagem
          </v-btn>
          <small v-if="avatarFile" class="file-info">
            {{ avatarFile.name }}
          </small>
        </div>

        <v-btn
          type="submit"
          color="primary"
          prepend-icon="mdi-content-save"
          :disabled="!avatarPreview"
        >
          Salvar avatar
        </v-btn>
      </v-form>
    </v-card-text>
  </v-card>

  <v-dialog
    v-model="showCropperDialog"
    max-width="980"
    persistent
    eager
    @after-enter="initializeCropper"
  >
    <v-card rounded="lg">
      <v-card-title>Recortar Avatar</v-card-title>
      <v-card-text>
        <div class="cropper-container">
          <img
            ref="cropperImageRef"
            :src="avatarRawImage"
            alt="Crop preview"
            class="cropper-image"
          />
        </div>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn color="warning" variant="outlined" @click="cancelCrop">
          Cancelar
        </v-btn>
        <v-btn color="primary" :disabled="!isCropperReady" @click="applyCrop">
          Aplicar
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.form {
  display: grid;
  gap: 0.75rem;
}

.field-group {
  display: grid;
  gap: 0.5rem;
}

.avatar-preview {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  background-color: rgba(var(--v-theme-surface), 0.5);
  border-radius: 8px;
  margin-bottom: 1rem;
}

.file-info {
  display: block;
  margin-top: 0.5rem;
  color: rgba(var(--v-theme-on-surface), 0.7);
  word-break: break-word;
}

.cropper-container {
  position: relative;
  width: 100%;
  height: 500px;
}

.cropper-image {
  display: none;
}

:deep(cropper-canvas) {
  width: 100%;
  height: 500px;
}

:deep(cropper-selection) {
  border-radius: 50%;
  outline: rgba(0, 0, 0, 0.5) solid 9999px;
}
</style>
