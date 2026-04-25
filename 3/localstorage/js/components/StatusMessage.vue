<script setup>
defineProps({
  errorMessage: {
    type: String,
    default: ''
  }
});
</script>

<template>
  <div v-if="errorMessage" class="alert alert-danger py-2" role="alert">
    {{ errorMessage }}
  </div>
</template>
