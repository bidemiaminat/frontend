<template>
  <q-page class="q-pa-md">
    <h4>Products</h4>

    <div v-if="products.length === 0">
      No products found.
    </div>

    <q-list bordered separator v-else>
      <q-item v-for="product in products" :key="product.id">
        <q-item-section>
          <q-item-label>{{ product.name }}</q-item-label>
          <q-item-label caption>
            ₦{{ product.price }}
          </q-item-label>
        </q-item-section>

        <q-item-section side>
          <q-btn
            color="primary"
            label="Order"
            @click="orderProduct(product.id)"
          />
        </q-item-section>
      </q-item>
    </q-list>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from '../boot/axios'

const products = ref([])

const loadProducts = async () => {
  try {
    const res = await api.get('/products')
    products.value = res.data
  } catch (err) {
    console.error(err)
    alert('Failed to load products')
  }
}

const orderProduct = async (productId) => {
  try {
    const res = await api.post('/orders', {
      productIds: [productId]
    })

    alert(res.data.message)
  } catch (err) {
    console.error(err)
    alert('Order failed')
  }
}

onMounted(() => {
  loadProducts()
})
</script>