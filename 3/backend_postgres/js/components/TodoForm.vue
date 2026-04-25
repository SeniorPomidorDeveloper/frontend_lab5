<script setup>
defineProps({
  modelValue: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['update:modelValue', 'submit']);

function onInput(event) {
  emit('update:modelValue', event.target.value);
}

function onSubmit() {
  emit('submit');
}
</script>

<template>
  <div class="todo-input-row mb-4">
    <input
      :value="modelValue"
      type="text"
      class="form-control todo-input"
      placeholder="New Task"
      @input="onInput"
      @keyup.enter="onSubmit"
    />
    <button class="btn btn-primary btn-sm todo-add-button" type="button" @click="onSubmit">
      Add
    </button>
  </div>
</template>
