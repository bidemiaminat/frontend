<template>
  <q-page class="flex flex-center">
    <div style="width: 350px">
      <q-card>
        <q-card-section>
          <div class="text-h6 text-center">Login</div>
        </q-card-section>

        <q-card-section>
          <q-input
            v-model="email"
            label="Email"
            type="email"
            outlined
          />

          <q-input
            v-model="password"
            label="Password"
            type="password"
            outlined
            class="q-mt-md"
          />

          <q-btn
            label="Login"
            color="primary"
            class="full-width q-mt-lg"
            @click="login"
          />
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Notify } from 'quasar'
import { api } from '../boot/axios'

const router = useRouter()

const email = ref('')
const password = ref('')

const login = async () => {
  try {
    const res = await api.post('/auth/login', {
      email: email.value,
      password: password.value
    })

    // Save the JWT token
    localStorage.setItem('token', res.data.access_token)

    // Show token in browser console (for testing)
    console.log('Token:', res.data.access_token)

    alert('Login successful!')
    // Go to products page
    router.push('/products')
  } catch (error) {
    console.error(error)

    alert(error.response?.data?.message || 'Login failed')
  }
}
</script>