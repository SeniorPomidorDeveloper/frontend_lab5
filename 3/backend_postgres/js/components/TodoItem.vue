<script setup>
defineProps({
  todo: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['toggle', 'remove']);
</script>

<template>
  <li class="list-group-item d-flex justify-content-between align-items-center">
    <div class="form-check d-flex align-items-center gap-3 m-0">
      <input
        :id="`todo-${todo.id}`"
        :checked="todo.completed"
        class="form-check-input todo-check"
        type="checkbox"
        @change="emit('toggle', todo.id)"
      />
      <label
        :for="`todo-${todo.id}`"
        class="form-check-label todo-text"
        :class="{ 'text-decoration-line-through text-secondary': todo.completed }"
      >
        {{ todo.title }}
      </label>
    </div>

    <button class="todo-delete" type="button" aria-label="Delete" @click="emit('remove', todo)">
      <svg viewBox="0 0 16 16" aria-hidden="true" class="todo-delete-icon">
        <path d="M6 1h4l.5 1H14v1H2V2h3.5L6 1Zm-2 3h8l-.6 9.2A1 1 0 0 1 10.4 14H5.6a1 1 0 0 1-1-.8L4 4Zm2 2v6h1V6H6Zm3 0v6h1V6H9Z" fill="currentColor" />
      </svg>
    </button>
  </li>
</template>
