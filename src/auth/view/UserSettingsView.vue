<script setup lang="ts">
import { ref } from "vue";
import Cropped from "@/components/Cropped.vue";

type ValidatableForm = {
  validate: () => Promise<{ valid: boolean }>;
};

const mockUserContext = {
  currentPassword: "senha@123",
};

const name = ref("Usuario Logado");
const email = ref("usuario@exemplo.com");
const currentPassword = ref("");
const newPassword = ref("");
const confirmNewPassword = ref("");
const showCurrentPassword = ref(false);
const showNewPassword = ref(false);
const showConfirmPassword = ref(false);
const form = ref<ValidatableForm | null>(null);

const createRequiredRule = (fieldName: string) => (value: string) =>
  !!value || `O campo ${fieldName} e obrigatorio`;

const createCurrentPasswordMatchRule = (value: string) =>
  value === mockUserContext.currentPassword || "Senha atual invalida";

const createNewPasswordConfirmationRule = (value: string) =>
  value === newPassword.value || "As senhas nao coincidem";

const rules = {
  name: [createRequiredRule("nome")],
  email: [createRequiredRule("email")],
  currentPassword: [
    createRequiredRule("senha atual"),
    createCurrentPasswordMatchRule,
  ],
  newPassword: [],
  confirmNewPassword: [createNewPasswordConfirmationRule],
};

async function submitSettings() {
  const validationResult = await form.value?.validate();

  if (!validationResult?.valid) {
    return;
  }
}
</script>

<template>
  <div class="settings-container">
    <v-card class="settings-card" rounded="lg">
      <v-card-title>Configuracao do usuario</v-card-title>
      <v-card-text>
        <v-form ref="form" class="form" @submit.prevent="submitSettings">
          <div class="field-group my-4">
            <v-text-field
              :rules="rules.name"
              id="settings-name"
              v-model="name"
              label="Nome"
              placeholder="Seu nome"
              variant="outlined"
              density="comfortable"
              hide-details="auto"
            />
          </div>

          <div class="field-group my-4">
            <v-text-field
              :rules="rules.email"
              id="settings-email"
              v-model="email"
              label="E-mail"
              type="email"
              placeholder="voce@email.com"
              variant="outlined"
              density="comfortable"
              hide-details="auto"
            />
          </div>

          <div class="field-group my-4">
            <v-text-field
              :rules="rules.currentPassword"
              id="settings-current-password"
              v-model="currentPassword"
              label="Senha atual"
              :type="showCurrentPassword ? 'text' : 'password'"
              :append-inner-icon="
                showCurrentPassword ? 'mdi-eye-off' : 'mdi-eye'
              "
              variant="outlined"
              density="comfortable"
              hide-details="auto"
              @click:append-inner="showCurrentPassword = !showCurrentPassword"
            />
          </div>

          <div class="field-group my-4">
            <v-text-field
              :rules="rules.newPassword"
              id="settings-new-password"
              v-model="newPassword"
              label="Nova senha"
              :type="showNewPassword ? 'text' : 'password'"
              :append-inner-icon="showNewPassword ? 'mdi-eye-off' : 'mdi-eye'"
              variant="outlined"
              density="comfortable"
              hide-details="auto"
              @click:append-inner="showNewPassword = !showNewPassword"
            />
          </div>

          <div class="field-group my-4">
            <v-text-field
              :rules="rules.confirmNewPassword"
              id="settings-confirm-password"
              v-model="confirmNewPassword"
              label="Confirmacao da nova senha"
              :type="showConfirmPassword ? 'text' : 'password'"
              :append-inner-icon="
                showConfirmPassword ? 'mdi-eye-off' : 'mdi-eye'
              "
              variant="outlined"
              density="comfortable"
              hide-details="auto"
              @click:append-inner="showConfirmPassword = !showConfirmPassword"
            />
          </div>

          <v-btn type="submit" color="primary" prepend-icon="mdi-content-save">
            Salvar configuracoes
          </v-btn>
        </v-form>
      </v-card-text>
    </v-card>

    <Cropped />
  </div>
</template>

<style scoped>
.settings-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin: 0 auto;
  max-width: 1000px;
}

.settings-card {
  min-height: fit-content;
}

.form {
  display: grid;
  gap: 0.75rem;
}

.field-group {
  display: grid;
  gap: 0.5rem;
}

@media (max-width: 768px) {
  .settings-container {
    grid-template-columns: 1fr;
  }
}
</style>
