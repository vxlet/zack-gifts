<script lang="ts">
	import { getNextHoliday } from "$lib/index.svelte";
	import { MoveLeftIcon } from "@lucide/svelte";
	import background from "../../assets/images/valentines/background.png";
	import roseImage from "../../assets/images/valentines/rose.png";

	let innerWidth = $state(0);
	let innerHeight = $state(0);
</script>

<svelte:window bind:innerWidth bind:innerHeight />

<!-- these are hardcoded into the background now -->
<!-- left -->
<!-- <HangingHeart color="pink" x={innerWidth / 20} y={innerHeight / 2.8} size={1} />
<HangingHeart color="red" x={innerWidth / 12} y={innerHeight / 1.5} size={1.8} />
<HangingHeart color="pink" x={innerWidth / 6.2} y={innerHeight / 2.2} size={1.5} />
<HangingHeart color="red" x={innerWidth / 7} y={innerHeight / 6} size={0.7} />
<HangingHeart color="pink" x={innerWidth / 5} y={innerHeight / 1.2} size={2} />
<HangingHeart color="red" x={innerWidth / 3.8} y={innerHeight / 2.8} size={1} />

<!-- right -->
<!-- <HangingHeart color="pink" x={innerWidth / 1.5} y={innerHeight / 2} size={1.25} />
<HangingHeart color="red" x={innerWidth / 1.39} y={innerHeight / 1.4} size={2.25} />
<HangingHeart color="red" x={innerWidth / 1.27} y={innerHeight / 2.5} size={1.25} />
<HangingHeart color="pink" x={innerWidth / 1.19} y={innerHeight / 1.7} size={2} />
<HangingHeart color="red" x={innerWidth / 1.09} y={innerHeight / 1.3} size={1.5} /> -->

<main style:background-image="url('{background}')">
	<nav>
		<a href="/">
			<MoveLeftIcon size={40} />
			home
		</a>
	</nav>

	<h1>
		Zackentine's
		<br />
		Day
	</h1>

	<span class="empty">nothing here yet... keep dating vi to get valentine's day gifts :3</span>

	<div class="next">
		<span>want more? next zackentine's day is in:</span>
		<span class="countdown">{getNextHoliday(2, 14)}</span>
	</div>
</main>

<div class="rose-leftish-wrapper">
	<img src={roseImage} alt="rose" />
</div>
<div class="rose-left-wrapper">
	<img src={roseImage} alt="rose" />
</div>

<div class="rose-rightish-wrapper">
	<img src={roseImage} alt="rose" />
</div>
<div class="rose-right-wrapper">
	<img src={roseImage} alt="rose" />
</div>

<style>
	@import url("https://fonts.googleapis.com/css2?family=Mea+Culpa&family=Rouge+Script&display=swap");

	.rose-left-wrapper {
		position: fixed;
		pointer-events: none;
		bottom: -3vw;
		left: -3vw;
		width: 13vw;
		transform: scaleX(-1);

		&::before {
			content: "";
			position: absolute;
			background-color: black;
			border-radius: 50%;
			z-index: -1;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%) scale(80%);
			width: 100%;
			height: 100%;
			box-shadow: 0px 0px 2vw black;
		}

		img {
			width: 100%;
		}
	}

	.rose-leftish-wrapper {
		position: fixed;
		pointer-events: none;
		bottom: -3vw;
		left: 5vw;
		width: 10vw;
		transform: scaleX(-1);

		&::before {
			content: "";
			position: absolute;
			background-color: black;
			border-radius: 50%;
			z-index: -1;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%) scale(80%);
			width: 100%;
			height: 100%;
			box-shadow: 0px 0px 2vw black;
		}

		img {
			width: 100%;
		}
	}

	.rose-right-wrapper {
		position: fixed;
		pointer-events: none;
		bottom: -3vw;
		right: -3vw;
		width: 13vw;

		&::before {
			content: "";
			position: absolute;
			background-color: black;
			border-radius: 50%;
			z-index: -1;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%) scale(80%);
			width: 100%;
			height: 100%;
			box-shadow: 0px 0px 2vw black;
		}

		img {
			width: 100%;
		}
	}

	.rose-rightish-wrapper {
		position: fixed;
		pointer-events: none;
		bottom: -3vw;
		right: 5vw;
		width: 10vw;

		&::before {
			content: "";
			position: absolute;
			background-color: black;
			border-radius: 50%;
			z-index: -1;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%) scale(80%);
			width: 100%;
			height: 100%;
			box-shadow: 0px 0px 2vw black;
		}

		img {
			width: 100%;
		}
	}

	@media (orientation: landscape) {
		.next {
			font-family: "Rouge Script";
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 1vw;
			margin-top: auto;
			margin-bottom: 2vw;
			color: white;

			span:not(.countdown) {
				font-size: 2vw;
				font-weight: bold;
			}

			.countdown {
				background-image: linear-gradient(to bottom right, rgb(255, 170, 183), rgb(232, 116, 133));
				transform: skew(-15deg);
				color: white;
				font-size: 2.5vw;
				padding: 0.5vw 3vw 0.5vw 3vw;
				box-shadow: 0.5vw 0.5vw 0px rgba(0, 0, 0, 20%);
				font-weight: bold;
			}
		}
	}

	@media (orientation: portrait) {
		.next {
			font-family: "Rouge Script";
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 1vw;
			margin-top: auto;
			margin-bottom: 5dvh;
			color: white;

			span:not(.countdown) {
				font-size: 6vw;
				font-weight: bold;
			}

			.countdown {
				background-image: linear-gradient(to bottom right, rgb(255, 170, 183), rgb(232, 116, 133));
				transform: skew(-15deg);
				color: white;
				font-size: 8vw;
				padding: 0.5vw 3vw 0.5vw 3vw;
				box-shadow: 0.5vw 0.5vw 0px rgba(0, 0, 0, 20%);
				font-weight: bold;
			}
		}
	}

	@media (orientation: portrait) {
		.empty {
			color: white;
			font-family: "Rouge Script";
			text-shadow: 0.05vw 0.05vw 0.5vw rgba(0, 0, 0, 90%);
			margin-top: 15dvh;
			font-size: 8vw;
			text-align: center;
		}
	}

	@media (orientation: landscape) {
		.empty {
			color: white;
			font-family: "Rouge Script";
			text-shadow: 0.05vw 0.05vw 0.5vw rgba(0, 0, 0, 90%);
			margin-top: 8vw;
			font-size: 2vw;
		}
	}

	@media (orientation: landscape) {
		nav {
			position: fixed;
			top: 0px;
			left: 0px;
			display: flex;
			padding: 1vw;
			width: 100%;
			padding-left: 1.5vw;

			> * {
				color: white;
				font-family: "Rouge Script";
				font-size: 3vw;
				display: flex;
				align-items: center;
				gap: 0.5em;
				font-weight: bold;
				transition: scale 0.2s;
				text-shadow: 0px 0px 0.8vw black;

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
			display: flex;
			padding: 1vw;
			width: 100%;
			padding-left: 1.5vw;

			> * {
				color: white;
				font-family: "Rouge Script";
				font-size: 8vw;
				display: flex;
				align-items: center;
				gap: 0.5em;
				font-weight: bold;
				transition: scale 0.2s;
				text-shadow: 0px 0px 2vw black;

				&:hover {
					scale: 105%;
				}
			}
		}
	}

	main {
		padding: 2vw;
		padding-bottom: 0px;
		background-size: cover;
		background-position: center;
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		height: 100%;
	}

	@media (orientation: landscape) {
		h1 {
			color: white;
			font-family: "Mea Culpa", cursive;
			font-weight: bold;
			text-shadow: 0.05em 0.05em 0.1em black;
			text-align: center;
			font-size: 7vw;
			line-height: 1em;
			transform: skew(-15deg) rotate(-10deg);
		}
	}

	@media (orientation: portrait) {
		h1 {
			color: white;
			font-family: "Mea Culpa", cursive;
			font-weight: bold;
			text-shadow: 0.05em 0.05em 0.1em black;
			text-align: center;
			font-size: 20vw;
			margin-top: 5dvh;
			line-height: 1em;
			transform: skew(-15deg) rotate(-10deg);
		}
	}
</style>
