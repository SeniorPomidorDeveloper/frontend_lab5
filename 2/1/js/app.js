const { createApp } = Vue;

createApp({
  data() {
    return {
      title: 'Задание 1',
      message: 'Vue.js подключен через тег script.'
    };
  }
}).mount('#app');
