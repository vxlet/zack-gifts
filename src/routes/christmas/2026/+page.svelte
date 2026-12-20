<script lang="ts">
	import { MoveLeft } from "@lucide/svelte";

	type Chapter = {
		name: string;
		timestamp: number;
	};

	let chapters: Chapter[] = [
		{ name: "Prologue", timestamp: 0 },
		{ name: "Chapter 1", timestamp: 0 },
		{ name: "Chapter 2", timestamp: 0 },
		{ name: "Chapter 3", timestamp: 0 },
		{ name: "Chapter 4", timestamp: 0 },
		{ name: "Chapter 5", timestamp: 0 },
		{ name: "Chapter 6", timestamp: 0 },
		{ name: "Chapter 7", timestamp: 0 },
		{ name: "Chapter 8", timestamp: 0 },
		{ name: "Chapter 9", timestamp: 0 },
		{ name: "Chapter 10", timestamp: 0 },
		{ name: "Chapter 11", timestamp: 0 },
		{ name: "Chapter 12", timestamp: 0 },
		{ name: "Chapter 13", timestamp: 0 },
		{ name: "Chapter 14", timestamp: 0 },
		{ name: "Chapter 15", timestamp: 0 },
		{ name: "Chapter 16", timestamp: 0 },
		{ name: "Chapter 17", timestamp: 0 },
		{ name: "Chapter 18", timestamp: 0 },
		{ name: "Chapter 19", timestamp: 0 },
		{ name: "Chapter 20", timestamp: 0 },
		{ name: "Chapter 21", timestamp: 0 },
		{ name: "Chapter 22", timestamp: 0 },
		{ name: "Chapter 23", timestamp: 0 },
		{ name: "Chapter 24", timestamp: 0 },
		{ name: "Chapter 25", timestamp: 0 },
		{ name: "Chapter 26", timestamp: 0 },
		{ name: "Chapter 27", timestamp: 0 },
		{ name: "Chapter 28", timestamp: 0 },
		{ name: "Chapter 29", timestamp: 0 },
		{ name: "Chapter 30", timestamp: 0 },
		{ name: "Chapter 31", timestamp: 0 },
		{ name: "Chapter 32", timestamp: 0 },
		{ name: "Chapter 33", timestamp: 0 },
		{ name: "Chapter 34", timestamp: 0 },
		{ name: "Chapter 35", timestamp: 0 },
		{ name: "Chapter 36", timestamp: 0 },
		{ name: "Chapter 37", timestamp: 0 },
		{ name: "Chapter 38", timestamp: 0 },
		{ name: "Epilogue", timestamp: 0 },
	];
</script>

<div class="wrapper">
	<nav>
		<a href="/christmas">
			<MoveLeft size={30} />
			christmas
		</a>
		<a href="/">home</a>
	</nav>
	<main>
		<div class="zackmas">
			<h1>Zackmas 2026</h1>
			<h2>featuring mistborn</h2>
		</div>

		<div class="mistborn">
			<h2>Mistborn</h2>
			<div class="video">
				<video></video>
				<div class="chapters">
					{#each chapters as chapter}
						<button class="chapter">{chapter.name}</button>
					{/each}
				</div>
			</div>
			<h3>violet reads the entire first mistborn book out loud</h3>
		</div>
	</main>
</div>

<style>
	@import url("https://fonts.googleapis.com/css2?family=Fontdiner+Swanky&family=Fredericka+the+Great&family=Henny+Penny&family=Rouge+Script&family=Rubik+Spray+Paint&display=swap");

	.wrapper {
		background-image: linear-gradient(to bottom, #192a48, #132037);
	}

	nav {
		padding: 2vw;
		display: flex;
		width: 100%;
		position: absolute;
		top: 0px;
		left: 0px;

		> * {
			font-family: "Fontdiner Swanky", serif;
			font-size: 1.5vw;
			color: white;
			display: flex;
			align-items: center;
			gap: 0.5em;
			transition: scale 0.2s;

			&:hover {
				scale: 105%;
			}

			&:nth-child(2) {
				margin-left: auto;
			}
		}
	}

	.zackmas {
		height: 100dvh;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		gap: 1vw;

		h1 {
			color: white;
			font-family: "Fredericka the Great", serif;
			font-size: 6vw;
			transform: skew(-15deg) rotate(-3deg);
			text-transform: uppercase;
		}

		h2 {
			color: white;
			font-family: "Fontdiner Swanky", serif;
			font-size: 1.25vw;
			background-color: darkred;
			transform: skew(-15deg) rotate(-5deg);
			padding: 0.5em 1em 0.5em 1em;
			box-shadow: 0.5vw 0.5vw 0px white;
		}
	}

	.video {
		display: flex;
		width: 100%;
		height: 80%;
		gap: 5vw;
	}

	.chapters {
		display: flex;
		flex-direction: column;
		flex-grow: 1;
		height: 100%;
		overflow-x: visible;
		padding-left: 1vw;
		padding-right: 1vw;
		overflow-y: auto;
		gap: 0.5vw;
	}

	.chapter {
		background-color: white;
		font-family: "Rubik Spray Paint";
		font-size: 1.5vw;
		width: 100%;
		text-align: left;
		border-radius: 0.25em;
		padding: 0.25em;
		transition: scale 0.2s;

		&:hover {
			scale: 103%;
		}
	}

	.mistborn {
		background-color: darkred;
		display: flex;
		align-items: center;
		flex-direction: column;
		gap: 2vw;
		padding: 4vw;
		width: 100%;
		height: 100dvh;

		video {
			width: 60%;
			aspect-ratio: 16 / 9;
			background-color: black;
		}

		h2 {
			color: white;
			font-size: 4vw;
			text-transform: uppercase;
			font-family: "Fredericka the Great", serif;
		}
	}
</style>
