<script setup>
defineProps({
  variant: { type: String, default: 'primary' }
})
</script>

<template>
  <button :class="variant === 'primary' ? 'btn-primary' : 'btn-secondary'">
    <slot />
  </button>
</template>

<style scoped>
.btn-primary {
  background-color: #c5c3ca;
  font-size: 1.0rem;
  font-weight: bold;
  border-radius: 8px;
}

.btn-secondary {
  background-color: #f1f0f7;
  font-size: 1.0rem;
  font-weight: bold;
  border-radius: 8px;
}

.btn-secondary:hover {
  background-color: #cecefc;
  transform: translateY(-2px);
}

.btn-secondary:active {
  transform: translateY(0);
}
</style>
