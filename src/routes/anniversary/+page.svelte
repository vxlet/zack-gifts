<script>
	import { getNextHoliday } from "$lib/index.svelte";
	import { MoveLeft } from "@lucide/svelte";
	import backgroundImage from "../../assets/images/anniversary/background.png";
	import flowerImage from "../../assets/images/anniversary/flower.png";
	import lavenderImage from "../../assets/images/anniversary/lavender.png";
	import lavenderCorner from "../../assets/images/anniversary/lavender_corner.png";
	import watercolorImage from "../../assets/images/anniversary/watercolor.png";
</script>

<main style:background-image="url('{backgroundImage}')">
	<nav>
		<a href="/">
			<MoveLeft size={40} />
			home
		</a>
	</nav>
	<h1>Zackiversary</h1>
	<span class="subtitle">(our ship name, not you)</span>
	<div class="buttons">
		<a href="/anniversary/1month">
			<img class="watercolor" src={watercolorImage} alt="watercolor" />
			<div class="background"></div>
			<span class="number">1</span>
			<span>month</span>
			<img class="lavender-left" src={lavenderImage} alt="flower" />
			<img class="lavender-right" src={lavenderImage} alt="flower" />
			<img class="flower" src={flowerImage} alt="flower" />
		</a>
	</div>
	<div class="next">
		<span>want more? our next big anniversary is in:</span>

		<span class="countdown">{getNextHoliday(4, 21)}</span>
	</div>
</main>

<img class="lavender-corner-left" src={lavenderCorner} alt="lavenders" />
<img class="lavender-corner-right" src={lavenderCorner} alt="lavenders" />

<style>
	@import url("https://fonts.googleapis.com/css2?family=Limelight&family=Parisienne&family=UnifrakturMaguntia&display=swap");

	@media (orientation: landscape) {
		.subtitle {
			font-family: "Parisienne";
			font-size: 1.5vw;
			font-weight: bold;
			color: #9578a4;
		}
	}

	@media (orientation: portrait) {
		.subtitle {
			font-family: "Parisienne";
			font-size: 6vw;
			font-weight: bold;
			color: #9578a4;
		}
	}

	@media (orientation: landscape) {
		.lavender-corner-left {
			pointer-events: none;
			position: fixed;
			bottom: 0px;
			left: 0px;
			width: 10vw;
		}
	}

	@media (orientation: portrait) {
		.lavender-corner-left {
			pointer-events: none;
			position: fixed;
			bottom: 0px;
			left: 0px;
			width: 20vw;
		}
	}

	@media (orientation: landscape) {
		.lavender-corner-right {
			pointer-events: none;
			position: fixed;
			bottom: 0px;
			right: 0px;
			transform: scaleX(-1);
			width: 10vw;
		}
	}

	@media (orientation: portrait) {
		.lavender-corner-right {
			pointer-events: none;
			position: fixed;
			bottom: 0px;
			right: 0px;
			transform: scaleX(-1);
			width: 20vw;
		}
	}

	.watercolor {
		position: absolute;
		width: 130%;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		opacity: 50%;
	}

	@media (orientation: landscape) {
		.buttons {
			display: flex;
			flex-grow: 1;
			align-items: center;
			justify-content: center;

			a {
				position: relative;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				color: rgb(205, 160, 175);
				width: 14vw;
				height: 14vw;
				transition: scale 0.2s;

				&:hover {
					scale: 105%;
				}

				.background {
					border-radius: 50%;
					background-color: white;
					position: absolute;
					width: 100%;
					height: 100%;
					outline-width: 3px;
					outline-style: dashed;
					outline-offset: -0.5vw;
					outline-color: rgb(205, 160, 175);
				}

				.flower {
					position: absolute;
					left: 50%;
					top: 75%;
					transform: translateX(-50%);
					width: 7vw;
					rotate: 15deg;
				}

				.lavender-left {
					position: absolute;
					left: 0%;
					top: 60%;
					transform: translateX(-10%) rotate(-20deg);
					width: 12vw;
				}

				.lavender-right {
					position: absolute;
					right: 0%;
					top: 60%;
					transform: scaleX(-1) translateX(-10%) rotate(-20deg);
					width: 12vw;
				}

				span {
					line-height: 0.8em;
					transform: translateY(-1vw);
				}

				span.number {
					font-family: "UnifrakturMaguntia", cursive;
					font-size: 7vw;
				}

				span:not(.number) {
					font-family: "Parisienne";
					font-size: 2.5vw;
					font-weight: bold;
				}
			}
		}
	}

	@media (orientation: portrait) {
		.buttons {
			display: flex;
			flex-grow: 1;
			align-items: center;
			justify-content: center;

			a {
				position: relative;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				color: rgb(205, 160, 175);
				width: 60vw;
				height: 60vw;
				transition: scale 0.2s;

				&:hover {
					scale: 105%;
				}

				.background {
					border-radius: 50%;
					background-color: white;
					position: absolute;
					width: 100%;
					height: 100%;
					outline-width: 4px;
					outline-style: dashed;
					outline-offset: -3vw;
					outline-color: rgb(205, 160, 175);
				}

				.flower {
					position: absolute;
					left: 50%;
					top: 75%;
					transform: translateX(-50%);
					width: 30vw;
					rotate: 15deg;
				}

				.lavender-left {
					position: absolute;
					left: 0%;
					top: 60%;
					transform: translateX(-10%) rotate(-20deg);
					width: 50vw;
				}

				.lavender-right {
					position: absolute;
					right: 0%;
					top: 60%;
					transform: scaleX(-1) translateX(-10%) rotate(-20deg);
					width: 50vw;
				}

				span {
					line-height: 0.8em;
					transform: translateY(-1vw);
				}

				span.number {
					font-family: "UnifrakturMaguntia", cursive;
					font-size: 30vw;
				}

				span:not(.number) {
					font-family: "Parisienne";
					font-size: 10vw;
					font-weight: bold;
				}
			}
		}
	}

	@media (orientation: landscape) {
		nav {
			position: fixed;
			top: 0px;
			left: 0px;
			width: 100%;
			padding-left: 2vw;
			display: flex;
			padding-top: 0.5vw;

			> * {
				color: black;
				display: flex;
				align-items: center;
				gap: 0.5em;
				font-family: "Parisienne";
				font-weight: bold;
				font-size: 2.5vw;
				transition: scale 0.2s;

				&:hover {
					scale: 105%;
				}
			}
		}
	}

	@media (orientation: portrait) {
		nav {
			position: fixed;
			top: 0px;
			left: 0px;
			width: 100%;
			padding-left: 2vw;
			display: flex;
			padding-top: 0.5vw;

			> * {
				color: black;
				display: flex;
				align-items: center;
				gap: 0.5em;
				font-family: "Parisienne";
				font-weight: bold;
				font-size: 8vw;
				transition: scale 0.2s;

				&:hover {
					scale: 105%;
				}
			}
		}
	}
	main {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 100%;
		background-size: cover;
		background-position: center;
		height: 100%;
		padding: 3vw;
	}

	@media (orientation: landscape) {
		h1 {
			font-family: "Limelight";
			text-shadow: 0.07em 0.07em 0px white;
			text-transform: uppercase;
			font-size: 6vw;
			font-weight: bold;
		}
	}

	@media (orientation: portrait) {
		h1 {
			font-family: "Limelight";
			text-shadow: 0.07em 0.07em 0px white;
			text-transform: uppercase;
			font-size: 11vw;
			margin-top: 10dvh;
			font-weight: bold;
		}
	}

	@media (orientation: landscape) {
		.next {
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 0.75vw;

			span:not(.countdown) {
				font-family: "Parisienne";
				font-size: 1.75vw;
				font-weight: bold;
			}

			.countdown {
				font-family: "Limelight";
				background-color: #e2bef4;
				color: white;
				font-size: 2.5vw;
				text-shadow: 0.07em 0.07em 0px black;
				padding: 0.25em 1em 0.225em 1em;
				border-radius: 100vmax;
				box-shadow: 0.5vw 0.5vw 0px white;
			}
		}
	}

	@media (orientation: portrait) {
		.next {
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 0.75vw;
			margin-bottom: 4dvh;

			span:not(.countdown) {
				font-family: "Parisienne";
				font-size: 5vw;
				font-weight: bold;
			}

			.countdown {
				font-family: "Limelight";
				background-color: #e2bef4;
				color: white;
				font-size: 6vw;
				text-align: center;
				text-shadow: 0.07em 0.07em 0px black;
				padding: 0.25em 1em 0.225em 1em;
				border-radius: 100vmax;
				box-shadow: 1vw 1vw 0px white;
			}
		}
	}
</style>
