<script setup>
defineProps({
  isDeleting: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['cancel', 'confirm']);
</script>

<template>
  <div class="bg-white rounded-3 text-center p-4 p-sm-5">
    <div class="todo-popup-icon">!</div>
    <h2 class="fw-semibold mb-3">Delete?</h2>
    <p class="todo-popup-text mb-4">Please ensure and then confirm!</p>
    <div class="todo-popup-actions">
      <button type="button" class="btn btn-secondary px-4" @click="emit('cancel')">
        No, cancel!
      </button>
      <button type="button" class="btn btn-primary px-4" :disabled="isDeleting" @click="emit('confirm')">
        {{ isDeleting ? 'Deleting...' : 'Yes, delete it!' }}
      </button>
    </div>
  </div>
</template>
