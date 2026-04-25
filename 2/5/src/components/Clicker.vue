<script setup>
import { ref } from 'vue';

const count = ref(0);
</script>

<template>
  <article class="clicker">
    <strong>Очки: {{ count }}</strong>
    <button class="clicker-button" type="button" @click="count++">Клик</button>
  </article>
</template>
