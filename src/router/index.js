import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Nosotros from '../views/Nosotros.vue'
import Altas from '../views/Altas.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/nosotros',
    name: 'nosotros',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "nosotros" */ '../views/Nosotros.vue')
  },

  {
     path: '/altas',
     name: 'altas',
     component: () => import ('../views/Altas.vue')
  }
]

const router = new VueRouter({
  routes
})

export default router
