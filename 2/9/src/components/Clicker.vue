<script setup>
import { ref } from 'vue';

const props = defineProps({
  amount: {
    type: Number,
    default: 1
  }
});

const emit = defineEmits(['button-clicked']);
const count = ref(0);

function handleClick() {
  count.value += props.amount;
  emit('button-clicked');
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
