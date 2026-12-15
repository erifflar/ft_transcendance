<!-- JS -->

<script setup>
	import { ref } from 'vue'
	import AppButton from './Components/AppButton.vue'
</script>

<!-- HTML -->

<template>

<!-- LOGO -->

	<h1>AUDIO MANAGER</h1>

	<div class="body">
		<form class="field">
			<h2>Volume :</h2>
			<label>SFX :</label>
			<input type="range" value="20" min="0" max="100"/>
			<label>Music :</label>
			<input type="range" value="20" min="0" max="100"/>
			<label>General :</label>
			<input type="range" value="20" min="0" max="100"/>
		</form>
		<form class="field">
			<div class="test">
				<AppButton type="button">Test sound</AppButton>
			</div>
		</form>
	</div>

<!-- Menu buttons -->

</template>

<style scoped>

/* LOGO */

	h1 {
		color: #000000;
		text-align: center;
	}

	.body {
		text-align: center;
	}

	.field {
		width: 100%;
		margin-top: 200px;
	}

	.field h2 {
		font-size: 40px;
		margin-bottom: 50px;
	}

	.field label {
		display: block;
		font-size: 30px;
		margin-bottom: 5px;
	}

	.field input {
		width: 50%;
		height: 40px;
	}

	.test button {
		height: 50px;
		width: 90px;
		background: #f7f6fb;
		background-size: 100%;
		color: rgb(0, 0, 0);
		font-size: 18px;
		font-weight: 800;
		border-color: rgb(0, 0, 0);
		text-transform: uppercase;
		cursor: pointer;
		margin-top: 5px;
	}

	.test button:hover {
		background-color: #cecefc;
		transform: translateY(-2px);
	}

	.test button:active {
		transform: translateY(0);
	}

</style>
