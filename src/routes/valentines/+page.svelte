<script lang="ts">
	import { getNextHoliday } from "$lib/index.svelte";
	import { MoveLeftIcon } from "@lucide/svelte";
	import background from "../../assets/images/valentines/background.jpg";
</script>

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

<style>
	@import url("https://fonts.googleapis.com/css2?family=Mea+Culpa&family=Rouge+Script&display=swap");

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
			background-color: rgb(255, 134, 152);
			transform: skew(-15deg);
			color: white;
			font-size: 2.5vw;
			padding: 0.5vw 3vw 0.5vw 3vw;
			box-shadow: 0.5vw 0.5vw 0px rgba(0, 0, 0, 20%);
			font-weight: bold;
		}
	}

	.empty {
		color: white;
		font-family: "Rouge Script";
		text-shadow: 0.05vw 0.05vw 0.5vw rgba(0, 0, 0, 90%);
		margin-top: 8vw;
		font-size: 2vw;
	}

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

			&:hover {
				scale: 105%;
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

	h1 {
		color: white;
		font-family: "Mea Culpa", cursive;
		font-weight: bold;
		text-shadow: 0.05em 0.05em 0.1em black;
		text-align: center;
		font-size: 8vw;
		line-height: 1em;
		transform: skew(-15deg) rotate(-10deg);
	}
</style>
