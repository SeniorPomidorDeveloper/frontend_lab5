<script setup>
import Clicker from './components/Clicker.vue';
</script>

<template>
  <main class="page">
    <h1>Задание 6</h1>
    <div class="grid">
      <Clicker :amount="1" />
      <Clicker :amount="5" />
      <Clicker :amount="10" />
    </div>
  </main>
</template>
