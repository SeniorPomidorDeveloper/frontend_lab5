<script setup>
import { ref } from 'vue';

const props = defineProps({
  amount: {
    type: Number,
    default: 1
  }
});

const count = ref(0);

function handleClick() {
  count.value += props.amount;
}
</script>

<template>
  <article class="clicker">
    <strong>Очки: {{ count }}</strong>
    <button class="clicker-button" type="button" @click="handleClick">
      <slot>Добавить {{ amount }}</slot>
    </button>
  </article>
</template>
