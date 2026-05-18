import DiretorDetalhes from '@/views/DiretorDetalhes.vue'
import DiretoresLista from '@/views/DiretoresLista.vue'
import FilmeDetalhes from '@/views/FilmeDetalhes.vue'
import FilmesLista from '@/views/FilmesLista.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/',                  redirect: '/filmes' },
  { path: '/filmes',            component: FilmesLista },
  { path: '/filmes/:id',        component: FilmeDetalhes },
  { path: '/diretores',         component: DiretoresLista },
  { path: '/diretores/:id',     component: DiretorDetalhes },
  ],
})

export default router
