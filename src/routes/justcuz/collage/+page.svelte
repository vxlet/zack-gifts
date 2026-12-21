<script lang="ts">
	import { MoveLeft } from "@lucide/svelte";
	import background from "../../../assets/images/justcuz/background.jpg";
	import zackCollage from "../../../assets/images/justcuz/zack_collage.png";
</script>

<div class="wrapper" style:background-image="url('{background}')">
	<nav>
		<a href="/justcuz">
			<MoveLeft size={40} />
			just cuz
		</a>
	</nav>
	<h1>zack collage :3</h1>
	<div class="collage">
		<img src={zackCollage} alt="collage" />
	</div>
	<h2>
		i made this back when we first started spending a lot of time together!! i really wanted to include everything i knew about
		you that reminded me of you. theres a lot of little easter eggs if you zoom in ^^ this was one of the first gifts i ever made
		for you n it makes me a little sappy to look at :'3 i love you so much n i love all of your interests n everything about you.
		i hope you can look at this and love you the way i love you &lt;3
	</h2>
</div>

<style>
	@import url("https://fonts.googleapis.com/css2?family=Dangrek&family=Sour+Gummy:ital,wght@0,100..900;1,100..900&display=swap");

	@media (orientation: landscape) {
		.collage {
			background-color: white;
			padding: 3vw;
			width: 70%;
			box-shadow: 0px 0px 1vw rgba(0, 0, 0, 50%);
			margin-top: 2vw;

			img {
				width: 100%;
			}
		}
	}

	@media (orientation: portrait) {
		.collage {
			background-color: white;
			padding: 3vw;
			width: 90%;
			box-shadow: 0px 0px 1vw rgba(0, 0, 0, 50%);
			margin-top: 2vw;

			img {
				width: 100%;
			}
		}
	}

	@media (orientation: landscape) {
		nav {
			display: flex;
			width: 100%;
			padding-left: 1vw;
			padding-top: 0.5vw;

			> * {
				font-size: 2vw;
				font-family: "Sour Gummy";
				font-weight: bold;
				display: flex;
				align-items: center;
				gap: 0.5em;
				color: #b37c63;
				text-shadow: 0.1em 0.1em 0px rgba(0, 0, 0, 10%);
				transition: scale 0.2s;

				&:hover {
					scale: 105%;
				}
			}
		}
	}

	@media (orientation: portrait) {
		nav {
			display: flex;
			width: 100%;
			padding-left: 1vw;
			padding-top: 0.5vw;

			> * {
				font-size: 8vw;
				font-family: "Sour Gummy";
				font-weight: bold;
				display: flex;
				align-items: center;
				gap: 0.5em;
				color: #b37c63;
				text-shadow: 0.1em 0.1em 0px rgba(0, 0, 0, 10%);
				transition: scale 0.2s;

				&:hover {
					scale: 105%;
				}
			}
		}
	}

	@media (orientation: landscape) {
		.wrapper {
			width: 100%;
			min-height: 100%;
			padding-bottom: 5vw;
			background-size: cover;
			background-repeat: repeat-y;
			background-position: center;
			display: flex;
			flex-direction: column;
			align-items: center;
		}
	}

	@media (orientation: portrait) {
		.wrapper {
			width: 100%;
			min-height: 100%;
			padding-bottom: 5vw;
			gap: 2dvh;
			background-size: cover;
			background-repeat: repeat-y;
			background-position: center;
			display: flex;
			flex-direction: column;
			align-items: center;
		}
	}

	@media (orientation: landscape) {
		h1 {
			font-family: "Dangrek";
			line-height: 1em;
			font-size: 5vw;
			font-weight: bold;
			color: #b37c63;
		}
	}

	@media (orientation: portrait) {
		h1 {
			font-family: "Dangrek";
			line-height: 1em;
			font-size: 12vw;
			font-weight: bold;
			color: #b37c63;
		}
	}

	@media (orientation: landscape) {
		h2 {
			width: 70%;
			color: #bc8c76;
			margin-top: 2vw;
			font-family: "Sour Gummy";
			font-size: 1.5vw;
		}
	}

	@media (orientation: portrait) {
		h2 {
			width: 90%;
			color: #bc8c76;
			margin-top: 2vw;
			font-family: "Sour Gummy";
			font-size: 5vw;
		}
	}
</style>
