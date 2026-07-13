import { defineRouter } from '#q-app'
import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory
} from 'vue-router'

import routes from './routes'

export default defineRouter(() => {
  const createHistory = import.meta.env.SSR
    ? createMemoryHistory
    : import.meta.env.VITE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory

  const Router = createRouter({
    routes,
    history: createHistory(import.meta.env.VITE_ROUTER_BASE),
    scrollBehavior: () => ({ left: 0, top: 0 })
  })

  Router.beforeEach((to) => {
    const token = localStorage.getItem('token')

    if (to.meta.requiresAuth && !token) {
      return '/login'
    }

    return true
  })

  return Router
})