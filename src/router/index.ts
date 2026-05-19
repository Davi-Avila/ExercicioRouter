import DiretorDetalhes from '@/views/DiretorDetalhes.vue'
import DiretoresLista from '@/views/DiretoresLista.vue'
import FilmeDetalhes from '@/views/FilmeDetalhes.vue'
import FilmesLista from '@/views/FilmesLista.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'Home',
      path: '/filmes',
      component: FilmesLista
    },

    {
      name: 'DetalhesFilmes',
      path: '/filmes/:id',
      component: FilmeDetalhes
    },

    {
      name: 'ListaDiretores',
      path: '/diretores',
      component: DiretoresLista
    },

    {
      name: 'DiretorDetalhes',
      path: '/diretores/:id',
      component: DiretorDetalhes
    },
  ],
})

export default router
