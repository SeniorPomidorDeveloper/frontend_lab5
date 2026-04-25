<script setup>
import { ref } from 'vue';
import StatusMessage from './components/StatusMessage.vue';
import TodoForm from './components/TodoForm.vue';
import TodoList from './components/TodoList.vue';
import Popup from './components/Popup.vue';
import DeleteConfirmContent from './components/DeleteConfirmContent.vue';
import { useTodosLocalStorage } from './composables/useTodosLocalStorage';

const todoToDelete = ref(null);
const isDeleting = ref(false);

const {
  newTask,
  todos,
  isLoading,
  errorMessage,
  addTodo,
  toggleTodo,
  removeTodo
} = useTodosLocalStorage('advanced-vue-lab5-todos');

function askDelete(todo) {
  todoToDelete.value = todo;
}

function closeDeletePopup() {
  todoToDelete.value = null;
}

async function confirmDelete() {
  if (!todoToDelete.value) {
    return;
  }

  isDeleting.value = true;
  const deleted = await removeTodo(todoToDelete.value.id);

  if (deleted) {
    closeDeletePopup();
  }

  isDeleting.value = false;
}
</script>

<template>
  <div class="todo-page">
    <div class="todo-panel">
      <h1 class="todo-title mb-3">ToDo List</h1>

      <StatusMessage :loading="isLoading" :error-message="errorMessage" />
      <TodoForm v-model="newTask" @submit="addTodo" />
      <TodoList :todos="todos" @toggle="toggleTodo" @remove="askDelete" />
    </div>

    <Popup :open="Boolean(todoToDelete)" @close="closeDeletePopup">
      <DeleteConfirmContent :is-deleting="isDeleting" @cancel="closeDeletePopup" @confirm="confirmDelete" />
    </Popup>
  </div>
</template>
