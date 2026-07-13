<template>
  <q-page class="flex flex-center">
    <div style="width: 400px">

      <h4 class="text-center">Register</h4>

      <q-input
        v-model="name"
        label="Full Name"
        outlined
        class="q-mb-md"
      />

      <q-input
        v-model="email"
        label="Email"
        type="email"
        outlined
        class="q-mb-md"
      />

      <q-input
        v-model="password"
        label="Password"
        type="password"
        outlined
        class="q-mb-md"
      />

      <q-input
  v-model="phone"
  label="Phone"
  outlined
  class="q-mb-md"
/>

      <q-btn
        label="Register"
        color="primary"
        class="full-width"
        @click="register"
      />

    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import api from '../services/api'

const name = ref('')
const email = ref('')
const password = ref('')
const phone = ref('')

const register = async () => {
  try {
    const response = await api.post('/auth/register', {
      name: name.value,
      email: email.value,
      password: password.value,
      phone: phone.value
    })

    console.log(response.data)
    alert('Registration successful!')

    name.value = ''
    email.value = ''
    password.value = ''
    phone.value = ''

  } catch (error) {
    console.error(error)

    if (error.response) {
      alert(error.response.data.message)
    } else {
      alert('Cannot connect to the backend.')
    }
  }
}
</script>