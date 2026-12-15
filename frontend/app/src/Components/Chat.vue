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
		<div class="header">
			<h3>{{ title }}</h3>
		</div>
		<div class="body">
			<slot />
		</div>
		<div class="footer">
			<input id="message" type="text" name="message" placeholder="Send message">
			<div class="close_chat">
			<AppButton variant="secondary" @click="emit('close')">Close chat</AppButton>
			</div>
		</div>
		</div>
	</div>
</template>

<style scoped>
	.modal-overlay {
		position: absolute;
		inset: 0;
		display: flex;
		pointer-events: none;
		justify-content: right;
	}

	.modal-content {
		pointer-events: auto;
		position: absolute;
		bottom: 0px;
		max-width: 40vw;
		width: calc(100vw - 600px);
		min-width: 40vw;
		height: calc(100vh - 520px);
		min-height: 50vh;
		background-color: #e7e7e7;
		border-radius: 8px 8px 0 0;
		box-shadow: 0px 0px 50px rgba(0, 0, 0, 0.15);
	}

	.header {
		background-color: rgb(185, 185, 197);
		border-radius: 15px 15px 15px 15px;
		text-align: center;
	}

	.footer {
		position: absolute;
		bottom: 15px;
	}

	.close_chat {
		position: fixed;
		bottom: 15px;
		right: 15px;
	}
</style>
