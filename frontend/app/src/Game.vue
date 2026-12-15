<template>
  <canvas ref="canvasRef" width="1280" height="720"></canvas>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { initGame } from '../peton.js'

const canvasRef = ref(null)

onMounted(() => {
  initGame(canvasRef.value)
})
</script>

<style scoped>
canvas {
  border: 1px solid black;
}
</style>
