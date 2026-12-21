<script lang="ts">
	import { getNextHoliday } from "$lib/index.svelte";
	import { MoveLeft } from "@lucide/svelte";
	import title from "../../assets/images/birthday/title.png";
</script>

<main>
	<nav>
		<a href="/">
			<MoveLeft size={40} />
			home
		</a>
	</nav>
	<div class="inner">
		<img src={title} alt="zack birthday" />
		<a class="birthday-17" href="/birthday/17">
			<span class="number-17">17</span>
		</a>
		<div class="next">
			<span>want more? the next zack birthday is in:</span>
			<span class="countdown">{getNextHoliday(9, 30)}</span>
		</div>
	</div>
</main>

<style>
	@import url("https://fonts.googleapis.com/css2?family=Cause:wght@100..900&display=swap");
	@import url("https://fonts.googleapis.com/css2?family=Coiny&display=swap");

	@media (orientation: landscape) {
		.next {
			font-family: "Cause";
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 1vw;
			margin-top: auto;
			margin-bottom: 2vw;

			span:not(.countdown) {
				font-size: 1.5vw;
			}

			.countdown {
				background-color: #9b6f9b;
				color: white;
				font-size: 2vw;
				padding: 0.5vw 3vw 0.5vw 3vw;
				box-shadow: 0.5vw 0.5vw 0px rgba(0, 0, 0, 20%);
				font-weight: bold;
			}
		}
	}

	@media (orientation: portrait) {
		.next {
			font-family: "Cause";
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 1dvh;
			margin-top: auto;
			margin-bottom: 2dvh;

			span:not(.countdown) {
				font-size: 5vw;
			}

			.countdown {
				background-color: #9b6f9b;
				color: white;
				font-size: 6vw;
				padding: 0.5vw 3vw 0.5vw 3vw;
				box-shadow: 0.5vw 0.5vw 0px rgba(0, 0, 0, 20%);
				font-weight: bold;
			}
		}
	}

	@media (orientation: landscape) {
		nav {
			position: fixed;
			width: 100%;
			top: 0.5vw;
			left: 1vw;
			display: flex;

			> * {
				color: white;
				font-weight: bold;
				text-shadow: 0.15vw 0.15vw 0vw rgba(0, 0, 0, 40%);
				font-family: "Cause";
				font-size: 2vw;
				display: flex;
				align-items: center;
				gap: 0.5em;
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
			width: 100%;
			top: 4vw;
			left: 4vw;
			display: flex;

			> * {
				color: white;
				font-weight: bold;
				text-shadow: 0.7vw 0.7vw 0vw rgba(0, 0, 0, 40%);
				font-family: "Cause";
				font-size: 8vw;
				display: flex;
				align-items: center;
				gap: 0.5em;
				transition: scale 0.2s;

				&:hover {
					scale: 105%;
				}
			}
		}
	}

	@media (orientation: landscape) {
		.inner {
			background-color: #ffefff;
			width: 100%;
			height: 100%;
			display: flex;
			box-shadow: 0.8vw 0.8vw 0px rgba(0, 0, 0, 10%);
			flex-direction: column;
			gap: 4vw;
			align-items: center;

			img {
				width: 50vw;
			}
		}
	}

	@media (orientation: portrait) {
		.inner {
			background-color: #ffefff;
			width: 100%;
			height: 95%;
			display: flex;
			box-shadow: 0.8vw 0.8vw 0px rgba(0, 0, 0, 10%);
			flex-direction: column;
			gap: 4vw;
			margin-top: 5dvh;
			align-items: center;

			img {
				width: 90vw;
			}
		}
	}

	main {
		height: 99%;
		width: 100%;
		padding: 4vw;
		background-color: #ffd8fc;
		min-height: 100%;
		text-shadow: 0px 0px 0.5rem black;
	}

	@media (orientation: landscape) {
		.number-17 {
			font-family: "Cause";
			font-size: 3vw;
			font-weight: 900;
			position: relative;
			width: fit-content;
			display: flex;
			align-items: center;
			justify-content: center;
			aspect-ratio: 1;
			background-color: white;
			box-shadow: 0.25vw 0.25vw 0.25vw rgba(0, 0, 0, 20%);
			color: rgb(167, 158, 184);
		}
	}

	@media (orientation: portrait) {
		.number-17 {
			font-family: "Cause";
			font-size: 12vw;
			font-weight: 900;
			position: relative;
			width: fit-content;
			display: flex;
			align-items: center;
			justify-content: center;
			aspect-ratio: 1;
			background-color: white;
			box-shadow: 0vw 0vw 2vw rgba(0, 0, 0, 30%);
			color: rgb(167, 158, 184);
		}
	}

	@media (orientation: landscape) {
		.birthday-17 {
			padding: 2vw;
			background-color: lavender;
			aspect-ratio: inherit;
			display: flex;
			overflow: hidden;
			position: relative;
			width: 10vw;
			height: 10vw;
			box-shadow: 0.25rem 0.25rem 0.5rem rgba(0, 0, 0, 30%);
			border-radius: 0.8vw;
			transition: scale 0.1s;

			&:hover {
				scale: 103%;
			}
		}
	}

	@media (orientation: portrait) {
		.birthday-17 {
			padding: 10vw;
			background-color: lavender;
			aspect-ratio: inherit;
			display: flex;
			overflow: hidden;
			position: relative;
			width: 60vw;
			height: 60vw;
			box-shadow: 0.25rem 0.25rem 0.5rem rgba(0, 0, 0, 30%);
			border-radius: 4vw;
			transition: scale 0.1s;

			&:hover {
				scale: 103%;
			}
		}
	}
</style>
