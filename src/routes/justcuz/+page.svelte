<script lang="ts">
	import { MoveLeft } from "@lucide/svelte";
	import background from "../../assets/images/justcuz/background.jpg";
	import zackPoem from "../../assets/images/justcuz/poem.png";
	import zackCollage from "../../assets/images/justcuz/zack_collage.png";
</script>

<div class="wrapper" style:background-image="url('{background}')">
	<nav>
		<a href="/">
			<MoveLeft size={40} />
			home
		</a>
	</nav>
	<h1>just cuz i love u.</h1>
	<h2>or whatevr i guess.</h2>
	<div class="buttons">
		<a href="/justcuz/collage">
			<div class="outer">
				<div class="inner" style:background-image="url('{zackCollage}')"></div>
			</div>
			<span>zack collage</span>
		</a>
		<a href="/justcuz/poem">
			<div class="outer">
				<div class="inner" style:background-image="url('{zackPoem}')"></div>
			</div>
			<span>zack poem</span>
		</a>
	</div>
</div>

<style>
	@import url("https://fonts.googleapis.com/css2?family=Dangrek&family=Sour+Gummy:ital,wght@0,100..900;1,100..900&display=swap");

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
				font-size: 5vw;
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

	.wrapper {
		width: 100%;
		height: 100%;
		background-size: cover;
		background-position: center;
		display: flex;
		flex-direction: column;
		align-items: center;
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
			margin-top: 3dvh;
			font-family: "Dangrek";
			line-height: 1em;
			font-size: 12vw;
			font-weight: bold;
			color: #b37c63;
		}
	}

	@media (orientation: landscape) {
		h2 {
			color: #e5ab91;
			font-family: "Sour Gummy";
			font-size: 1.5vw;
		}
	}

	@media (orientation: portrait) {
		h2 {
			color: #e5ab91;
			font-family: "Sour Gummy";
			font-size: 6vw;
		}
	}

	@media (orientation: landscape) {
		.buttons {
			margin-top: 5vw;
			margin-left: 10vw;
			margin-right: 10vw;
			display: flex;
			gap: 3vw;

			> * {
				width: 15vw;
				height: 15vw;
				border-radius: 1vw;
				box-shadow: 0.35vw 0.35vw 0px rgba(0, 0, 0, 20%);
				transition: scale 0.2s;
				color: white;
				font-size: 1vw;
				font-family: "Sour Gummy", sans-serif;
				display: flex;
				align-items: flex-end;
				padding: 3vw;
				position: relative;
				font-size: 1.5vw;
				background-color: #ffe0d1;

				&:hover {
					scale: 103%;
				}

				div {
					width: 100%;
					height: 100%;
					background-size: cover;
					background-position: center;
				}

				.outer {
					padding: 1vw;
					box-shadow: 0px 0px 1vw rgba(0, 0, 0, 30%);
					background-color: white;
				}

				span {
					position: absolute;
					top: 110%;
					left: 0%;
					width: 100%;
					display: flex;
					align-items: center;
					justify-content: center;
					text-align: center;
					background-color: inherit;
					border-radius: 100vmax;
					color: #b37c63;
					box-shadow: 0.3vw 0.3vw 0px rgba(0, 0, 0, 20%);
					padding: 0.25em;
				}
			}
		}
	}

	@media (orientation: portrait) {
		.buttons {
			margin-top: 5vw;
			margin-left: 10vw;
			margin-right: 10vw;
			display: flex;
			flex-direction: column;
			gap: 15dvh;

			> * {
				width: 50vw;
				height: 50vw;
				border-radius: 4vw;
				box-shadow: 0.35vw 0.35vw 0px rgba(0, 0, 0, 20%);
				transition: scale 0.2s;
				color: white;
				font-size: 4vw;
				font-family: "Sour Gummy", sans-serif;
				display: flex;
				align-items: flex-end;
				padding: 8vw;
				position: relative;
				background-color: #ffe0d1;

				&:hover {
					scale: 103%;
				}

				div {
					width: 100%;
					height: 100%;
					background-size: cover;
					background-position: center;
				}

				.outer {
					padding: 5vw;
					box-shadow: 0px 0px 3vw rgba(0, 0, 0, 30%);
					background-color: white;
				}

				span {
					position: absolute;
					top: 110%;
					left: 0%;
					width: 100%;
					display: flex;
					align-items: center;
					justify-content: center;
					text-align: center;
					background-color: inherit;
					border-radius: 100vmax;
					color: #b37c63;
					box-shadow: 0.3vw 0.3vw 0px rgba(0, 0, 0, 20%);
					padding: 0.25em;
				}
			}
		}
	}
</style>
