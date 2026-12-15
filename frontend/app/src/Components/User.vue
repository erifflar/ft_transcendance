<script setup>
	import AppButton from './AppButton.vue'
	defineProps({
	title: { type: String, required: true }
	})
	const emit = defineEmits(['close'])
</script>

<template>
	<div class="modal-overlay" @click.self="emit('close')">
		<div class="modal-content">
			<div class="modal-header">
				<h1 class="modal-title">{{ title }}</h1>
			</div>
			<div class="modal-body">
			</div>
		</div>
	</div>
</template>

<style scoped>

	.modal-overlay {
		position: fixed;
		inset: 0;
		background-color: rgba(0, 0, 0, 0.6);
		display: flex;
		justify-content: right;
		align-items: top;
	}

	.modal-content {
		background-color: #e7e7e7;
		min-width: 10%;
		max-width: 20%;
		width: calc(100vw - 850px);
		text-align: center;
		min-height: 35vh;
		padding: calc(100vh - 850px);
		border-radius: 7px;
		overflow: hidden;
	}

	.modal-header {
		text-align: center;
	}

	.modal-title {
		color: black;
		font-size: 20px;
		margin: 0;
	}

	.modal-body {
		padding: 50px;
	}

</style>
