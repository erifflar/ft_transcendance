<!-- JS -->

<script setup>
	import { ref } from 'vue'
	import AppButton from './Components/AppButton.vue'
</script>

<!-- HTML -->

<template>

<!-- LOGO -->

	<h1>OPTIONS</h1>

<!-- Menu buttons -->

	<div class="buttons">
		<AppButton variant="secondary">Audio</AppButton>
		<AppButton variant="secondary">Fullscreen</AppButton>
		<AppButton variant="secondary">Keybinding</AppButton>
		<AppButton variant="secondary">Credits</AppButton>
	</div>

</template>

<style scoped>

/* LOGO */

	h1 {
		color: #000000;
		text-align: center;
	}

/* Menu buttons */

	.buttons {
		display: grid;
		grid-template-columns: repeat(1, 115px);
		grid-gap: 20px;
		grid-auto-rows: minmax(75px, auto);
		place-content: center;
		min-height: 83vh;
	}

</style>
