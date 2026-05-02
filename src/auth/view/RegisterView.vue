<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";

type ValidatableForm = {
  validate: () => Promise<{ valid: boolean }>;
};

const name = ref("");
const email = ref("");
const password = ref("");
const showPassword = ref(false);
const router = useRouter();
const confirmPassword = ref("");
const form = ref<ValidatableForm | null>(null);

async function submitRegister() {
  const validationResult = await form.value?.validate();

  if (!validationResult?.valid) {
    return;
  }

  router.push("/app");
}

const createRequiredRule = (fieldName: string) => (value: string) =>
  !!value || `O campo ${fieldName} é obrigatório`;

const createMatchPasswordRule = (value: string) =>
  value === password.value || "As senhas nao coincidem";

const rules = {
  name: [createRequiredRule("nome")],
  email: [createRequiredRule("email")],
  password: [createRequiredRule("senha")],
  confirmPassword: [
    createRequiredRule("confirmar senha"),
    createMatchPasswordRule,
  ],
};
</script>

<template>
  <v-card class="auth-card" rounded="lg">
    <v-card-title>Registro de usuario</v-card-title>
    <v-card-text>
      <v-form ref="form" class="form" @submit.prevent="submitRegister">
        <div class="field-group my-4">
          <v-text-field
            :rules="rules.name"
            label="Nome"
            id="register-name"
            v-model="name"
            placeholder="Seu nome"
            variant="outlined"
            density="comfortable"
            hide-details="auto"
          />
        </div>
        <div class="field-group my-4">
          <v-text-field
            :rules="rules.email"
            label="E-mail"
            id="register-email"
            v-model="email"
            type="email"
            placeholder="voce@email.com"
            variant="outlined"
            density="comfortable"
            hide-details="auto"
          />
        </div>

        <div class="field-group my-4">
          <v-text-field
            :rules="rules.password"
            label="Senha"
            id="register-password"
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
            variant="outlined"
            density="comfortable"
            hide-details="auto"
            @click:append-inner="showPassword = !showPassword"
          />
        </div>
        <div class="field-group my-4">
          <v-text-field
            :rules="rules.confirmPassword"
            label="Confirmar Senha"
            id="register-confirm-password"
            v-model="confirmPassword"
            :type="showPassword ? 'text' : 'password'"
            :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
            variant="outlined"
            density="comfortable"
            hide-details="auto"
            @click:append-inner="showPassword = !showPassword"
          />
        </div>

        <v-btn type="submit" color="primary" prepend-icon="mdi-account-plus">
          Criar conta
        </v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<style scoped>
.auth-card {
  max-width: 460px;
  margin: 0 auto;
}

.form {
  display: grid;
  gap: 0.75rem;
}
</style>
