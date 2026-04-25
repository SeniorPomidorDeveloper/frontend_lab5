<script setup>
import Clicker from './components/Clicker.vue';
</script>

<template>
  <main class="page">
    <h1>Задание 7</h1>
    <div class="grid">
      <Clicker :amount="1">Обычная кнопка</Clicker>
      <Clicker :amount="3"><strong>+3 очка</strong></Clicker>
      <Clicker :amount="7"><span>Получить 7 очков</span></Clicker>
    </div>
  </main>
</template>
