<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";

type ValidatableForm = {
  validate: () => Promise<{ valid: boolean }>;
};

const email = ref("");
const password = ref("");
const showPassword = ref(false);
const router = useRouter();
const form = ref<ValidatableForm | null>(null);

async function submitLogin() {
  const validationResult = await form.value?.validate();

  if (!validationResult?.valid) {
    return;
  }

  console.log("Preenchido todos os campos");
  console.log("Email:", email.value);
  console.log("Senha:", password.value);
  router.push("/app");
}

const createRequiredRule = (fieldName: string) => (value: string) =>
  !!value || `O campo ${fieldName} é obrigatório`;

const rules = {
  email: [createRequiredRule("email")],
  password: [createRequiredRule("senha")],
};
</script>

<template>
  <v-card class="auth-card" rounded="lg">
    <v-card-title>Login</v-card-title>
    <v-card-text>
      <v-form ref="form" class="form" @submit.prevent="submitLogin">
        <div class="field-group field-highlight">
          <v-text-field
            :rules="rules.email"
            label="E-mail"
            id="login-email"
            v-model="email"
            type="email"
            placeholder="voce@email.com"
            variant="outlined"
            density="comfortable"
            hide-details="auto"
          />
        </div>

        <div class="field-group">
          <v-text-field
            :rules="rules.password"
            label="Senha"
            id="login-password"
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
            variant="outlined"
            density="comfortable"
            hide-details="auto"
            @click:append-inner="showPassword = !showPassword"
          />
        </div>

        <v-btn type="submit" color="primary" prepend-icon="mdi-login">
          Entrar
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

.field-group {
  display: grid;
  gap: 0.5rem;
}

.field-highlight {
  border: 1px solid #ffcdd2;
  padding: 0.75rem;
  border-radius: 8px;
}

.helper-text {
  color: rgba(var(--v-theme-on-surface), 0.7);
}
</style>
