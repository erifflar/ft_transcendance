<script setup>
	import { ref } from 'vue'
	import AppButton from './AppButton.vue'

	defineProps({
	title: { type: String, required: true }
	})
	const emit = defineEmits(['close'])

	const email = ref('')
	const password = ref('')
	const confirmpassword = ref('')
	const username = ref('')
	const errorMsg = ref('')

	async function fetchSubmit() {
		errorMsg.value = ''

		if (password.value !== confirmpassword.value) {
			errorMsg.value = "Invalid passwords"
			return
		}

		try {
			const r = await fetch(import.meta.env.VITE_API_URL + "api/auth/register", {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({email: email.value,
										password: password.value,
										username: username.value})
			})

			let data
			try {
				data = await r.json()
			} catch {
				throw new Error(`Invalid server response (status ${r.status})`)
			}

			if (!r.ok) {
				throw new Error(data.error || "Unknown error")
			}

			localStorage.setItem('token', data.token)
			localStorage.setItem('refreshtoken', data.refreshtoken)
			emit('close')
			} catch (err) {
				errorMsg.value = err.message
			}
	}
</script>

<template>
	<div class="modal-overlay" @click.self="emit('close')">
		<div class="modal-content">
			<div class="modal-header">
				<h1 class="modal-title">SIGN UP</h1>
			</div>
			<div class="modal-body">
				<form class="sign-up-form" @submit.prevent="fetchSubmit">
					<div class="field">
						<label for="email">Email</label>
						<input id="email" v-model="email" type="text" required>
					</div>
					<div class="field">
						<label for="password">Password</label>
						<input id="password" v-model="password" type="password" required>
					</div>
					<div class="field">
						<label for="confirmpassword">Confirm Password</label>
						<input id="confirmpassword" v-model="confirmpassword" type="password" required>
					</div>
					<div class="field">
						<label for="username">Pseudo</label>
						<input id="username" v-model="username" type="username" required>
					</div>
					<p v-if="errorMsg" style="color: red;">{{ errorMsg }}</p>
					<div class="submit">
						<AppButton type="submit">Submit</AppButton>
					</div>
				</form>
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
		justify-content: center;
		align-items: center;
	}

	.modal-content {
		background-color: #e7e7e7;
		min-width: 35vw;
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
		font-size: 35px;
		margin: 0;
	}

	.modal-body {
		padding: 50px;
	}

	.field {
		width: 100%;
		margin-bottom: 30px;
	}

	.field label {
		display: block;
		font-size: 22px;
		margin-bottom: 5px;
	}

	.field input {
		width: 100%;
		height: 40px;
		padding-left: 10px;
		font-size: 16px;
		border: 1px solid rgb(91, 91, 91);
		border-radius: 10px;
	}

	.field input:focus {
		outline: none;
	}

	.submit {
		height: 2px;
		width: 100%;
		margin-bottom: 1px;
	}

	.submit button {
		height: 35px;
		width: 90px;
		background: #f7f6fb;
		background-size: 100%;
		color: rgb(0, 0, 0);
		font-size: 18px;
		font-weight: 800;
		border-color: rgb(0, 0, 0);
		text-transform: uppercase;
		cursor: pointer;
	}

	.submit button:hover {
		background-color: #cecefc;
		transform: translateY(-2px);
	}

	.submit button:active {
		transform: translateY(0);
	}

</style>
