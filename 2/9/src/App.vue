<script setup>
import Clicker from './components/Clicker.vue';

function handleButtonClicked(number) {
  alert(`Clicker ${number} clicked!`);
}
</script>

<template>
  <main class="page">
    <h1>Задание 9</h1>
    <div class="grid">
      <Clicker
        v-for="n in 100"
        :key="n"
        :amount="n"
        @button-clicked="handleButtonClicked(n)"
      >
        Clicker {{ n }} (+{{ n }})
      </Clicker>
    </div>
  </main>
</template>
