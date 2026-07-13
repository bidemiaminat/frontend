<template>
  <q-layout view="lHh Lpr lFf">

    <!--  HEADER (NAVIGATION GOES HERE) -->
    <q-header elevated>
      <q-toolbar>

       <q-btn flat to="/" label="Home" />
<q-btn flat to="/products" label="Products" />
<q-btn flat to="/cart" label="Cart" />
<q-btn flat to="/login" label="Login" />
<q-btn flat to="/register" label="Register" />
      </q-toolbar>
    </q-header>

    <!--  PAGE CONTENT -->
    <q-page-container>
      <router-view />
    </q-page-container>

  </q-layout>
</template>

<script setup>
</script>