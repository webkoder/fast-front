#!/usr/bin/env node
/**
 * Script de setup do projeto FF.
 * Execute com: node setup.js
 */

const fs = require('fs')
const path = require('path')

const root = __dirname

function mkdir(dir) {
  fs.mkdirSync(path.join(root, dir), { recursive: true })
}

function write(filePath, content, { overwrite = false } = {}) {
  const abs = path.join(root, filePath)
  fs.mkdirSync(path.dirname(abs), { recursive: true })
  if (!overwrite && fs.existsSync(abs)) {
    console.log(`  skipped (already exists): ${filePath}`)
    return
  }
  fs.writeFileSync(abs, content, 'utf8')
  console.log(`  created: ${filePath}`)
}

console.log('\n🚀 Criando estrutura do projeto FF...\n')

// ─── src/main.ts ────────────────────────────────────────────────────────────
write('src/main.ts', `import { createApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
import ToastService from 'primevue/toastservice'
import ConfirmationService from 'primevue/confirmationservice'
import 'primeicons/primeicons.css'

import App from './App.vue'
import router from './router'
import './assets/main.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      darkModeSelector: '.dark-mode'
    }
  }
})
app.use(ToastService)
app.use(ConfirmationService)

app.mount('#app')
`)

// ─── src/App.vue ─────────────────────────────────────────────────────────────
write('src/App.vue', `<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppNavbar from '@/components/AppNavbar.vue'
import Toast from 'primevue/toast'
</script>

<template>
  <AppNavbar />
  <main class="main-content">
    <RouterView />
  </main>
  <Toast />
</template>

<style scoped>
.main-content {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}
</style>
`)

// ─── src/router/index.ts ─────────────────────────────────────────────────────
write('src/router/index.ts', `import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/AboutView.vue')
    }
  ]
})

export default router
`)

// ─── src/stores/counter.ts ───────────────────────────────────────────────────
write('src/stores/counter.ts', `import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)

  const doubleCount = computed(() => count.value * 2)

  function increment() {
    count.value++
  }

  function decrement() {
    count.value--
  }

  function reset() {
    count.value = 0
  }

  return { count, doubleCount, increment, decrement, reset }
})
`)

// ─── src/views/HomeView.vue ───────────────────────────────────────────────────
write('src/views/HomeView.vue', `<script setup lang="ts">
import { useCounterStore } from '@/stores/counter'
import Button from 'primevue/button'
import Card from 'primevue/card'

const counter = useCounterStore()
</script>

<template>
  <div class="home">
    <h1>Bem-vindo ao FF App</h1>
    <Card class="counter-card">
      <template #title>Contador (Pinia)</template>
      <template #content>
        <p class="count-display">{{ counter.count }}</p>
        <p class="double-count">Dobro: {{ counter.doubleCount }}</p>
        <div class="button-group">
          <Button label="Decrementar" icon="pi pi-minus" severity="secondary" @click="counter.decrement" />
          <Button label="Resetar" icon="pi pi-refresh" severity="danger" @click="counter.reset" />
          <Button label="Incrementar" icon="pi pi-plus" @click="counter.increment" />
        </div>
      </template>
    </Card>
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

h1 {
  font-size: 2rem;
  font-weight: 700;
}

.counter-card {
  width: 100%;
  max-width: 480px;
}

.count-display {
  font-size: 3rem;
  font-weight: 700;
  text-align: center;
  margin: 1rem 0;
}

.double-count {
  text-align: center;
  color: var(--p-text-muted-color);
  margin-bottom: 1.5rem;
}

.button-group {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
}
</style>
`)

// ─── src/views/AboutView.vue ──────────────────────────────────────────────────
write('src/views/AboutView.vue', `<script setup lang="ts">
import Card from 'primevue/card'
import Tag from 'primevue/tag'

const technologies = [
  {
    name: 'Vue 3',
    version: '^3.4',
    icon: 'pi pi-code',
    description: 'Framework JavaScript progressivo para construção de interfaces de usuário.',
    tag: 'Frontend',
    severity: 'success'
  },
  {
    name: 'Vite',
    version: '^5.2',
    icon: 'pi pi-bolt',
    description: 'Ferramenta de build ultrarrápida para desenvolvimento frontend moderno.',
    tag: 'Build Tool',
    severity: 'info'
  },
  {
    name: 'PrimeVue',
    version: '^4.0',
    icon: 'pi pi-palette',
    description: 'Biblioteca de componentes UI rica e acessível para Vue 3.',
    tag: 'UI Library',
    severity: 'warn'
  },
  {
    name: 'Pinia',
    version: '^2.1',
    icon: 'pi pi-database',
    description: 'Gerenciamento de estado intuitivo e tipado para Vue.',
    tag: 'State Management',
    severity: 'danger'
  },
  {
    name: 'Vue Router',
    version: '^4.3',
    icon: 'pi pi-directions',
    description: 'Roteamento oficial para Single Page Applications em Vue.',
    tag: 'Router',
    severity: 'secondary'
  },
  {
    name: 'TypeScript',
    version: '^5.4',
    icon: 'pi pi-file-edit',
    description: 'Superset tipado de JavaScript para desenvolvimento mais seguro.',
    tag: 'Language',
    severity: 'contrast'
  }
]
</script>

<template>
  <div class="about">
    <h1>Sobre este projeto</h1>
    <div class="tech-grid">
      <Card v-for="tech in technologies" :key="tech.name">
        <template #header>
          <div class="card-header">
            <i :class="tech.icon" class="tech-icon" />
          </div>
        </template>
        <template #title>{{ tech.name }}</template>
        <template #subtitle>{{ tech.version }}</template>
        <template #content>
          <p>{{ tech.description }}</p>
          <Tag :value="tech.tag" :severity="tech.severity as any" />
        </template>
      </Card>
    </div>
  </div>
</template>

<style scoped>
.about {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

h1 {
  font-size: 2rem;
  font-weight: 700;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  width: 100%;
}

.card-header {
  display: flex;
  justify-content: center;
  padding: 1.5rem 0 0;
}

.tech-icon {
  font-size: 2rem;
  color: var(--p-primary-color);
}
</style>
`)

// ─── src/components/AppNavbar.vue ────────────────────────────────────────────
write('src/components/AppNavbar.vue', `<script setup lang="ts">
import { RouterLink } from 'vue-router'
import Menubar from 'primevue/menubar'
import type { MenuItem } from 'primevue/menuitem'

const items: MenuItem[] = [
  {
    label: 'Início',
    icon: 'pi pi-home',
    route: '/'
  },
  {
    label: 'Sobre',
    icon: 'pi pi-info-circle',
    route: '/about'
  }
]
</script>

<template>
  <Menubar :model="items">
    <template #start>
      <span class="app-logo">
        <i class="pi pi-bolt" />
        FF App
      </span>
    </template>
    <template #item="{ item, props }">
      <RouterLink v-if="item.route" :to="item.route" v-bind="props.action">
        <span :class="item.icon" />
        <span>{{ item.label }}</span>
      </RouterLink>
      <a v-else v-bind="props.action">
        <span :class="item.icon" />
        <span>{{ item.label }}</span>
      </a>
    </template>
  </Menubar>
</template>

<style scoped>
.app-logo {
  font-size: 1.25rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding-right: 1rem;
  color: var(--p-primary-color);
}
</style>
`)

// ─── src/assets/main.css ─────────────────────────────────────────────────────
write('src/assets/main.css', `*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell,
    'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
`)

// ─── Dockerfile ──────────────────────────────────────────────────────────────
write('Dockerfile', `FROM node:20-alpine AS base
WORKDIR /app

FROM base AS deps
COPY package*.json ./
RUN npm ci

FROM base AS dev
COPY --from=deps /app/node_modules ./node_modules
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]

FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM nginx:alpine AS prod
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
`)

// ─── nginx.conf ──────────────────────────────────────────────────────────────
write('nginx.conf', `server {
  listen 80;
  root /usr/share/nginx/html;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }

  gzip on;
  gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
`)

// ─── docker-compose.yml ───────────────────────────────────────────────────────
write('docker-compose.yml', `services:
  app:
    build:
      context: .
      target: dev
    ports:
      - "5173:5173"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development
    command: npm run dev
`)

// ─── .devcontainer/devcontainer.json ─────────────────────────────────────────
write('.devcontainer/devcontainer.json', `{
  "name": "FF App – Dev Container",
  "dockerComposeFile": "../docker-compose.yml",
  "service": "app",
  "workspaceFolder": "/app",
  "shutdownAction": "stopCompose",
  "customizations": {
    "vscode": {
      "extensions": [
        "Vue.volar",
        "dbaeumer.vscode-eslint",
        "esbenp.prettier-vscode",
        "PKief.material-icon-theme",
        "christian-kohler.path-intellisense"
      ],
      "settings": {
        "editor.formatOnSave": true,
        "editor.defaultFormatter": "esbenp.prettier-vscode",
        "typescript.tsdk": "node_modules/typescript/lib",
        "vue.server.hybridMode": true
      }
    }
  },
  "forwardPorts": [5173],
  "postCreateCommand": "npm install"
}
`)

// ─── .vscode/extensions.json ─────────────────────────────────────────────────
write('.vscode/extensions.json', `{
  "recommendations": [
    "Vue.volar",
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "PKief.material-icon-theme"
  ]
}
`)

// ─── .vscode/settings.json ───────────────────────────────────────────────────
write('.vscode/settings.json', `{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "typescript.tsdk": "node_modules/typescript/lib",
  "vue.server.hybridMode": true
}
`)

// ─── README.md ────────────────────────────────────────────────────────────────
write('README.md', `# FF App

Aplicação frontend moderna construída com Vue 3, Vite, PrimeVue, Pinia e Vue Router.

## Stack

| Tecnologia | Versão | Função |
|---|---|---|
| Vue 3 | ^3.4 | Framework UI |
| Vite | ^5.2 | Build tool |
| PrimeVue | ^4.0 | Biblioteca de componentes |
| Pinia | ^2.1 | Gerenciamento de estado |
| Vue Router | ^4.3 | Roteamento SPA |
| TypeScript | ^5.4 | Tipagem estática |

## Primeiros passos

### Instalação local

\`\`\`bash
npm install
npm run dev
\`\`\`

### Com Docker

\`\`\`bash
docker compose up
\`\`\`

### Com Dev Container (VS Code)

1. Instale a extensão **Dev Containers** no VS Code
2. Abra a pasta do projeto
3. Execute **"Dev Containers: Reopen in Container"** na paleta de comandos

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| \`npm run dev\` | Inicia o servidor de desenvolvimento |
| \`npm run build\` | Gera o build de produção |
| \`npm run preview\` | Pré-visualiza o build de produção |
| \`npm run type-check\` | Verifica tipagem TypeScript |

## Estrutura do projeto

\`\`\`
src/
├── assets/         # Estilos globais e recursos estáticos
├── components/     # Componentes reutilizáveis
├── router/         # Configuração do Vue Router
├── stores/         # Stores Pinia
├── views/          # Páginas/views da aplicação
├── App.vue         # Componente raiz
└── main.ts         # Entry point da aplicação
\`\`\`
`)

console.log('\n✅ Estrutura criada com sucesso!')
console.log('\n📦 Próximos passos:')
console.log('   npm install')
console.log('   npm run dev\n')
