const routes = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('../pages/IndexPage.vue')
      },
      {
        path: 'login',
        name: 'login',
        component: () => import('../pages/LoginPage.vue')
      },
      {
        path: 'register',
        name: 'register',
        component: () => import('../pages/RegisterPage.vue')
      },
      {
        path: 'products',
        name: 'products',
        component: () => import('../pages/ProductsPage.vue')
      },
      {
        path: 'cart',
        name: 'cart',
        meta: { requiresAuth: true },
        component: () => import('../pages/CartPage.vue')
      }
    ]
  },

  {
    path: '/:catchAll(.*)*',
    component: () => import('../pages/ErrorNotFound.vue')
  }
]

export default routes