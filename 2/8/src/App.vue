<script setup>
import { ref } from 'vue';
import Clicker from './components/Clicker.vue';

const lastClicked = ref('Пока кликов не было');

function handleButtonClicked(name) {
  lastClicked.value = `Нажат: ${name}`;
}
</script>

<template>
  <main class="page">
    <h1>Задание 8</h1>
    <p class="card">{{ lastClicked }}</p>
    <div class="grid">
      <Clicker :amount="1" @button-clicked="handleButtonClicked('Clicker 1')">
        Clicker 1
      </Clicker>
      <Clicker :amount="2" @button-clicked="handleButtonClicked('Clicker 2')">
        Clicker 2
      </Clicker>
      <Clicker :amount="3" @button-clicked="handleButtonClicked('Clicker 3')">
        Clicker 3
      </Clicker>
    </div>
  </main>
</template>
