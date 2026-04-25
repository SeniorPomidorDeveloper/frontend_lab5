import { onMounted, ref } from 'vue';

const API_URL = 'http://127.0.0.1:8000/api/todos';
const LOG_PREFIX = '[Advanced Vue App]';

export function useTodosApi() {
  const newTask = ref('');
  const todos = ref([]);
  const isLoading = ref(false);
  const errorMessage = ref('');

  async function loadTodos() {
    isLoading.value = true;
    errorMessage.value = '';
    console.log(`${LOG_PREFIX} GET ${API_URL}`);

    try {
      const response = await fetch(API_URL);
      console.log(`${LOG_PREFIX} GET status:`, response.status);

      if (!response.ok) {
        throw new Error('Не удалось получить список задач.');
      }

      todos.value = await response.json();
      console.log(`${LOG_PREFIX} Todos loaded:`, todos.value);
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Неизвестная ошибка.';
      console.error(`${LOG_PREFIX} GET error:`, error);
    } finally {
      isLoading.value = false;
    }
  }

  onMounted(async () => {
    await loadTodos();
  });

  async function addTodo() {
    const title = newTask.value.trim();

    if (!title) {
      return;
    }

    errorMessage.value = '';
    const payload = {
      title,
      completed: false
    };

    console.log(`${LOG_PREFIX} POST payload:`, payload);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      console.log(`${LOG_PREFIX} POST status:`, response.status);

      if (!response.ok) {
        throw new Error('Не удалось добавить задачу.');
      }

      const createdTodo = await response.json();
      todos.value.push(createdTodo);
      newTask.value = '';
      console.log(`${LOG_PREFIX} Todo created:`, createdTodo);
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Неизвестная ошибка.';
      console.error(`${LOG_PREFIX} POST error:`, error);
    }
  }

  async function toggleTodo(id) {
    const todo = todos.value.find((item) => item.id === id);

    if (!todo) {
      return;
    }

    errorMessage.value = '';
    const payload = {
      completed: !todo.completed
    };

    console.log(`${LOG_PREFIX} PATCH ${id} payload:`, payload);

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      console.log(`${LOG_PREFIX} PATCH status:`, response.status);

      if (!response.ok) {
        throw new Error('Не удалось изменить состояние задачи.');
      }

      const updatedTodo = await response.json();
      const index = todos.value.findIndex((item) => item.id === id);

      if (index !== -1) {
        todos.value[index] = updatedTodo;
      }

      console.log(`${LOG_PREFIX} Todo updated:`, updatedTodo);
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Неизвестная ошибка.';
      console.error(`${LOG_PREFIX} PATCH error:`, error);
    }
  }

  async function removeTodo(todoOrId) {
    const id = typeof todoOrId === 'object' ? todoOrId.id : todoOrId;

    errorMessage.value = '';
    console.log(`${LOG_PREFIX} DELETE ${id}`);

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      console.log(`${LOG_PREFIX} DELETE status:`, response.status);

      if (!response.ok) {
        throw new Error('Не удалось удалить задачу.');
      }

      todos.value = todos.value.filter((item) => item.id !== id);
      console.log(`${LOG_PREFIX} Todo deleted:`, id);
      return true;
    } catch (error) {
      errorMessage.value = error instanceof Error ? error.message : 'Неизвестная ошибка.';
      console.error(`${LOG_PREFIX} DELETE error:`, error);
      return false;
    }
  }

  return {
    newTask,
    todos,
    isLoading,
    errorMessage,
    addTodo,
    toggleTodo,
    removeTodo,
    loadTodos
  };
}
