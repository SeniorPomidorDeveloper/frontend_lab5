import { onMounted, ref, watch } from 'vue';

export function useTodosLocalStorage(storageKey) {
  const newTask = ref('');
  const todos = ref([]);
  const isLoading = ref(true);
  const errorMessage = ref('');

  onMounted(() => {
    try {
      const savedTodos = localStorage.getItem(storageKey);

      if (savedTodos) {
        todos.value = JSON.parse(savedTodos);
      } else {
        todos.value = [];
      }
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Не удалось загрузить данные.';
      todos.value = [];
    } finally {
      isLoading.value = false;
    }
  });

  watch(
    todos,
    (value) => {
      localStorage.setItem(storageKey, JSON.stringify(value));
    },
    { deep: true }
  );

  function addTodo() {
    const title = newTask.value.trim();

    if (!title) {
      return;
    }

    todos.value.push({
      id: crypto.randomUUID(),
      title,
      completed: false
    });
    newTask.value = '';
  }

  function toggleTodo(id) {
    const todo = todos.value.find((item) => item.id === id);

    if (!todo) {
      return;
    }

    todo.completed = !todo.completed;
  }

  function removeTodo(id) {
    todos.value = todos.value.filter((item) => item.id !== id);
    return true;
  }

  return {
    newTask,
    todos,
    isLoading,
    errorMessage,
    addTodo,
    toggleTodo,
    removeTodo
  };
}
