const { createApp, ref, computed, watch } = Vue;

createApp({
  setup() {
    const savedTodos = localStorage.getItem('todos');
    const todos = ref(savedTodos ? JSON.parse(savedTodos) : [
      { id: 1, text: 'Изучить Vue 3', done: false },
      { id: 2, text: 'Создать Todo-приложение', done: false },
    ]);
    const newTodo = ref('');

    watch(todos, (newVal) => {
      localStorage.setItem('todos', JSON.stringify(newVal));
    }, { deep: true });

    const doneCount = computed(() => todos.value.filter(t => t.done).length);
    const pendingCount = computed(() => todos.value.filter(t => !t.done).length);

    function addTodo() {
      if (!newTodo.value.trim()) return;
      todos.value.push({ id: Date.now(), text: newTodo.value.trim(), done: false });
      newTodo.value = '';
    }

    function removeTodo(id) {
      todos.value = todos.value.filter(t => t.id !== id);
    }

    return { todos, newTodo, doneCount, pendingCount, addTodo, removeTodo };
  }
}).mount('#app');