<script setup>
import { ref } from 'vue';

const count = ref(0);
</script>

<template>
  <main class="page">
    <section class="card">
      <h1>Задание 4</h1>
      <p>Очки: {{ count }}</p>
      <button class="clicker-button" type="button" @click="count++">Клик</button>
    </section>
  </main>
</template>
