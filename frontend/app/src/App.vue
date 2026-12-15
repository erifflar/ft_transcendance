<script>
import Game from './Game.vue'
import PauseMenu from './PauseMenu.vue'
import AppButton from './Components/AppButton.vue'
import MainMenu from './MainMenu.vue'
import SignIn from './Components/SignIn.vue'
import User from './Components/User.vue'
import Chat from './Components/Chat.vue'
import Options from './Options.vue'
import Audio from './Audio.vue'
import Multiplayer from './Multiplayer.vue'
import Arcade from './Arcade.vue'
import SignUp from './Components/SignUp.vue'

export default {
	components: { MainMenu, Game, PauseMenu, Options, Audio, Multiplayer, Arcade },
	data() {
		return {
			actual_screen: 'mainmenu',
			on_pause: false,
			backend_datas: {},
			isLoggedIn: false
		}
	},
	methods: {

	}
}
</script>

<template>
  <div>
    <MainMenu :isLoggedIn="isLoggedIn" />
	<!-- <PauseMenu/> -->
	<!-- <Multiplayer :isLoggedIn="isLoggedIn"/> -->
	<!-- <Options/> -->
	<!-- <Audio/> -->
	<!-- <Arcade/> -->
  </div>
</template>
