<script setup>
defineProps({
  open: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close']);
</script>

<template>
  <Teleport to="#popup-root">
    <template v-if="open">
      <div
        class="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-25"
        style="z-index: 1050;"
        @click="emit('close')"
      >
        <div class="d-flex justify-content-center align-items-center min-vh-100 p-3" @click.stop>
          <div class="w-100" style="max-width: 520px;">
            <slot />
          </div>
        </div>
      </div>
    </template>
  </Teleport>
</template>
