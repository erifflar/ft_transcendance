<!-- JS -->

<script setup>
	import { ref } from 'vue'
	import AppButton from './Components/AppButton.vue'
</script>

<!-- HTML -->

<template>

<!-- LOGO -->

	<h1>PAUSE</h1>

<!-- Menu buttons -->

	<div class="buttons">
		<AppButton variant="secondary">Resume</AppButton>
		<AppButton variant="secondary">Options</AppButton>
		<AppButton variant="secondary">Menu</AppButton>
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
