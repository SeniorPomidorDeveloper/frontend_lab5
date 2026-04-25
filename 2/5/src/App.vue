<script setup>
import Clicker from './components/Clicker.vue';
</script>

<template>
  <main class="page">
    <h1>Задание 5</h1>
    <div class="grid">
      <Clicker v-for="n in 100" :key="n" />
    </div>
  </main>
</template>
