<script lang="ts">
	import { MoveLeft } from "@lucide/svelte";
	import { onMount } from "svelte";
	import icicleImage from "../../../assets/images/christmas/icicles.png";
	import snowFloor from "../../../assets/images/christmas/snow_floor.png";
	import tree from "../../../assets/images/christmas/tree.png";

	type Snowflake = {
		x: number;
		y: number;
		speed: number;
		scale: number;
	};

	let snowflakes: Snowflake[] = $state([]);
	let innerWidth = $state(0);
	let innerHeight = $state(0);

	function updateSnowflakes() {
		snowflakes.forEach(snowflake => {
			snowflake.y += snowflake.speed;
			if (snowflake.y + 15 > innerHeight) {
				snowflake.y = -15;
			}
		});
		setTimeout(updateSnowflakes, 10);
	}

	onMount(() => {
		snowflakes = Array.from({ length: 100 }, () => ({
			y: Math.random() * innerHeight,
			x: Math.random() * innerWidth,
			speed: Math.random() + 0.5,
			scale: Math.random() * 0.5 + 0.5,
		}));

		updateSnowflakes();
	});

	type Chapter = {
		name: string;
		timestamp: number;
	};

	let video: HTMLVideoElement;

	function goToChapter(chapterName: string | number) {
		return function () {
			video.currentTime = chapters.find(chapter => chapter.name === `${chapterName}`)!.timestamp;
		};
	}

	function timestamp(hours: number, minutes: number, seconds: number) {
		return hours * 3600 + minutes * 60 + seconds;
	}

	const chapters: Chapter[] = [
		{ name: "Prologue", timestamp: timestamp(0, 0, 0) },
		{ name: "1", timestamp: timestamp(0, 23, 51) },
		{ name: "2", timestamp: timestamp(0, 38, 33) },
		{ name: "3", timestamp: timestamp(1, 4, 25) },
		{ name: "4", timestamp: timestamp(1, 33, 57) },
		{ name: "5", timestamp: timestamp(2, 9, 58) },
		{ name: "6", timestamp: timestamp(2, 42, 20) },
		{ name: "7", timestamp: timestamp(3, 22, 20) },
		{ name: "8", timestamp: timestamp(3, 52, 26) },
		{ name: "9", timestamp: timestamp(4, 28, 20) },
		{ name: "10", timestamp: timestamp(4, 50, 29) },
		{ name: "11", timestamp: timestamp(5, 20, 14) },
		{ name: "12", timestamp: timestamp(5, 34, 38) },
		{ name: "13", timestamp: timestamp(6, 5, 15) },
		{ name: "14", timestamp: timestamp(6, 25, 7) },
		{ name: "15", timestamp: timestamp(6, 44, 58) },
		{ name: "16", timestamp: timestamp(6, 53, 59) },
		{ name: "17", timestamp: timestamp(7, 11, 35) },
		{ name: "18", timestamp: timestamp(7, 31, 9) },
		{ name: "19", timestamp: timestamp(8, 8, 30) },
		{ name: "20", timestamp: timestamp(8, 34, 39) },
		{ name: "21", timestamp: timestamp(9, 1, 58) },
		{ name: "22", timestamp: timestamp(9, 37, 38) },
		{ name: "23", timestamp: timestamp(10, 0, 36) },
		{ name: "24", timestamp: timestamp(10, 31, 52) },
		{ name: "25", timestamp: timestamp(10, 54, 59) },
		{ name: "26", timestamp: timestamp(11, 19, 38) },
		{ name: "27", timestamp: timestamp(11, 42, 10) },
		{ name: "28", timestamp: timestamp(12, 8, 58) },
		{ name: "29", timestamp: timestamp(12, 44, 26) },
		{ name: "30", timestamp: timestamp(13, 13, 7) },
		{ name: "31", timestamp: timestamp(13, 43, 5) },
		{ name: "32", timestamp: timestamp(14, 14, 30) },
		{ name: "33", timestamp: timestamp(14, 39, 45) },
		{ name: "34", timestamp: timestamp(15, 1, 28) },
		{ name: "35", timestamp: timestamp(15, 23, 33) },
		{ name: "36", timestamp: timestamp(15, 44, 4) },
		{ name: "37", timestamp: timestamp(16, 13, 6) },
		{ name: "38", timestamp: timestamp(16, 34, 22) },
		{ name: "Epilogue", timestamp: timestamp(16, 58, 21) },
	];
</script>

<svelte:window bind:innerWidth bind:innerHeight />

<div class="wrapper">
	<main>
		<div class="top">
			<nav>
				<a href="/christmas">
					<MoveLeft size={40} style="transform: translateY(-10%)" />
					christmas
				</a>
				<div class="icicles" style:background-image="url('{icicleImage}')"></div>
			</nav>
			<h1>
				Zackmas
				<br />
				2026
			</h1>
			<h2 class="subtitle">featuring mistborn!</h2>
			<img class="tree-left" src={tree} alt="tree" />
			<img class="tree-right" src={tree} alt="tree" />
			<img class="floor" src={snowFloor} alt="snow floor" />
		</div>
		<div class="mistborn">
			<h2>
				Merry Christ
				<span>mist</span>
			</h2>
			<h3>violet reads the entire first mistborn book out loud. on recording. seriously. all of it.</h3>
			<div class="video">
				<video bind:this={video} controls>
					<source src="https://drive.google.com/uc?export=download&id=1AbCdEfGhIjKlMnOp" type="video/mp4" />
				</video>
				<div class="parts">
					<div class="logue">
						<button onmousedown={goToChapter("Prologue")}>Prologue</button>
						<button onmousedown={goToChapter("Epilogue")}>Epilogue</button>
					</div>
					<div class="part">
						Part I
						<div class="chapters" style="grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(2, 1fr);">
							{#each { length: 7 } as _, chapterIndex}
								<button onmousedown={goToChapter(chapterIndex)}>{chapterIndex + 1}</button>
							{/each}
						</div>
					</div>

					<div class="part">
						Part II
						<div class="chapters" style="grid-template-columns: repeat(4, 1fr); grid-template-rows: repeat(2, 1fr);">
							{#each { length: 8 } as _, chapterIndex}
								<button onmousedown={goToChapter(chapterIndex)}>{chapterIndex + 8}</button>
							{/each}
						</div>
					</div>

					<div class="part">
						Part III
						<div class="chapters" style="grid-template-columns: repeat(5, 1fr); grid-template-rows: repeat(2, 1fr);">
							{#each { length: 10 } as _, chapterIndex}
								<button onmousedown={goToChapter(chapterIndex)}>{chapterIndex + 16}</button>
							{/each}
						</div>
					</div>

					<div class="part">
						Part IV
						<div class="chapters" style="grid-template-columns: repeat(5, 1fr); grid-template-rows: repeat(2, 1fr);">
							{#each { length: 9 } as _, chapterIndex}
								<button onmousedown={goToChapter(chapterIndex)}>{chapterIndex + 26}</button>
							{/each}
						</div>
					</div>

					<div class="part">
						Part V
						<div class="chapters" style="grid-template-columns: repeat(4, 1fr);">
							{#each { length: 4 } as _, chapterIndex}
								<button onmousedown={goToChapter(chapterIndex)}>{chapterIndex + 35}</button>
							{/each}
						</div>
					</div>

					<div class="listen">
						<a
							target="_blank"
							rel="noopener noreferrer"
							href="https://youtube.com/playlist?list=PLAPptMUPFxgQ&si=uc0weNc7K-0s_vQ1"
						>
							Listen on YouTube
						</a>
						<a
							target="_blank"
							rel="noopener noreferrer"
							href="https://drive.google.com/drive/folders/1QjckSG_OU_DvnV_g5XqI7ec57zzKs2E9?usp=sharing"
						>
							Download Audio Files
						</a>
					</div>
				</div>
			</div>
		</div>
	</main>
</div>

<div class="snowflakes">
	{#each snowflakes as snowflake}
		<div class="snowflake" style:scale={snowflake.scale} style:top="{snowflake.y}px" style:left="{snowflake.x}px"></div>
	{/each}
</div>

<style>
	@import url("https://fonts.googleapis.com/css2?family=Fredericka+the+Great&family=Henny+Penny&family=Rouge+Script&display=swap");

	.listen {
		display: flex;
		flex-direction: column;
		width: 50%;
		gap: 1vw;

		> * {
			color: white;
			font-family: "Rouge Script";
			font-size: 1.5vw;
			padding-top: 0.25em;
			box-shadow: 0.25vw 0.25vw 0px #e6f1ff;
			padding-bottom: 0.25em;
			text-align: center;
			width: 100%;
			background-color: darkred;
			transition: scale 0.2s;

			&:hover {
				scale: 103%;
			}
		}
	}

	@media (orientation: landscape) {
		.subtitle {
			font-family: "Fredericka the Great", serif;
			font-size: 1.5vw;
			color: white;
			background-color: darkred;
			transform: skew(-15deg) rotate(-5deg);
			padding: 0.1em 0.5em 0.1em 0.5em;
			box-shadow: 0.5vw 0.5vw 0px white;
		}
	}

	@media (orientation: portrait) {
		.subtitle {
			font-family: "Fredericka the Great", serif;
			font-size: 5vw;
			color: white;
			background-color: darkred;
			transform: skew(-15deg) rotate(-5deg);
			padding: 0.1em 0.5em 0.1em 0.5em;
			box-shadow: 1vw 1vw 0px white;
		}
	}

	@media (orientation: landscape) {
		.parts {
			display: flex;
			align-items: center;
			flex-wrap: wrap;

			.logue {
				width: 100%;
				display: flex;
				align-items: center;
				justify-content: center;
				gap: 2vw;
				margin-bottom: 1vw;

				> * {
					padding: 0.25em 2em 0.25em 2em;
					box-shadow: 0.25vw 0.25vw 0px #e6f1ff;
					background-color: darkred;
					text-align: center;
					color: white;
					font-size: 1.25vw;
					font-family: "Rouge Script";
					font-weight: bold;
					transition: scale 0.2s;

					&:hover {
						scale: 105%;
					}
				}
			}

			.part {
				font-family: "Fredericka the Great", serif;
				text-transform: uppercase;
				font-size: 3vw;
				position: relative;
				width: 50%;
				text-align: center;

				&:last-child {
					margin-left: auto;
					margin-right: auto;
				}
			}

			.chapters {
				margin-bottom: 1vw;
				display: flex;
				gap: 1vw;
				align-items: center;
				justify-content: center;
				place-items: center;
				width: fit-content;
				margin-left: auto;
				margin-right: auto;
				position: relative;
				justify-content: center;
				padding: 1vw;
				display: grid;

				button {
					font-family: "Rouge Script";
					font-size: 2vw;
					display: flex;
					align-items: center;
					justify-content: center;
					font-weight: bold;
					background-size: cover;
					background-color: darkred;
					color: white;
					width: 2.25vw;
					height: 2.25vw;
					transition: scale 0.2s;
					box-shadow: 0.25vw 0.25vw 0px #e6f1ff;

					&:hover {
						scale: 108%;
					}
				}
			}
		}
	}

	@media (orientation: portrait) {
		.parts {
			display: flex;
			align-items: center;
			flex-wrap: wrap;

			.logue {
				width: 100%;
				display: flex;
				align-items: center;
				justify-content: center;
				gap: 2vw;
				margin-bottom: 1vw;

				> * {
					padding: 0.25em 2em 0.25em 2em;
					box-shadow: 1vw 1vw 0px #e6f1ff;
					background-color: darkred;
					text-align: center;
					color: white;
					font-size: 5vw;
					font-family: "Rouge Script";
					font-weight: bold;
					transition: scale 0.2s;

					&:hover {
						scale: 105%;
					}
				}
			}

			.part {
				font-family: "Fredericka the Great", serif;
				text-transform: uppercase;
				font-size: 8vw;
				position: relative;
				width: 100%;
				text-align: center;

				&:last-child {
					margin-left: auto;
					margin-right: auto;
				}
			}

			.chapters {
				margin-bottom: 1vw;
				display: flex;
				gap: 3vw;
				align-items: center;
				justify-content: center;
				place-items: center;
				width: fit-content;
				margin-left: auto;
				margin-right: auto;
				position: relative;
				justify-content: center;
				padding: 1vw;
				display: grid;

				button {
					font-family: "Rouge Script";
					font-size: 6vw;
					display: flex;
					align-items: center;
					justify-content: center;
					font-weight: bold;
					background-size: cover;
					background-color: darkred;
					color: white;
					width: 8vw;
					height: 8vw;
					transition: scale 0.2s;
					box-shadow: 1vw 1vw 0px #e6f1ff;

					&:hover {
						scale: 108%;
					}
				}
			}
		}
	}

	@media (orientation: landscape) {
		.video {
			width: 100%;
			flex-grow: 1;
			margin-top: 2vw;
			display: grid;
			gap: 2vw;
			grid-template-columns: 60% 40%;
			align-items: center;

			video {
				aspect-ratio: 16 / 9;
				background-color: black;
			}
		}
	}

	@media (orientation: portrait) {
		.video {
			width: 100%;
			flex-grow: 1;
			margin-top: 2vw;
			display: flex;
			flex-direction: column;
			gap: 2vw;
			align-items: center;

			video {
				aspect-ratio: 16 / 9;
				background-color: black;
			}
		}
	}

	@media (orientation: landscape) {
		.mistborn {
			box-shadow: 0px 0px 4vw #d8e4f4;
			z-index: 9;
			background: linear-gradient(to bottom, #d8e4f4, #aaaacc);
			width: 100%;
			height: 100dvh;
			display: flex;
			padding: 3vw;
			flex-direction: column;
			align-items: center;

			h2 {
				font-family: "Fredericka the Great", serif;
				color: black;
				font-size: 5vw;
				text-transform: uppercase;
				display: flex;

				span {
					color: #ff4455;
				}
			}

			h3 {
				font-family: "Henny Penny";
				font-size: 1.5vw;
				font-weight: bold;

				text-shadow: 0.05em 0.05em 0px #ff4455;
			}
		}
	}

	@media (orientation: portrait) {
		.mistborn {
			box-shadow: 0px 0px 4vw #d8e4f4;
			z-index: 9;
			background: linear-gradient(to bottom, #d8e4f4, #aaaacc);
			width: 100%;
			height: 100dvh;
			display: flex;
			padding: 3vw;
			flex-direction: column;
			align-items: center;

			h2 {
				font-family: "Fredericka the Great", serif;
				color: black;
				font-size: 8vw;
				text-transform: uppercase;
				display: flex;

				span {
					color: #ff4455;
				}
			}

			h3 {
				font-family: "Henny Penny";
				font-size: 1.5vw;
				font-weight: bold;

				text-shadow: 0.05em 0.05em 0px #ff4455;
			}
		}
	}

	.tree-left {
		position: absolute;
		pointer-events: none;
		height: 30vw;
		left: -5vw;
		bottom: 2.75vw;
	}

	.tree-right {
		position: absolute;
		pointer-events: none;
		height: 30vw;
		right: -5vw;
		bottom: 1vw;
	}

	.floor {
		width: 100%;
		position: absolute;
		bottom: 0px;
		left: 0px;
		pointer-events: none;
	}

	.snowflakes {
		position: fixed;
		top: 0px;
		left: 0px;
		width: 100%;
		z-index: 999;
		pointer-events: none;
	}

	.snowflake {
		border-radius: 50%;
		background-color: white;
		height: 0.3vw;
		width: 0.3vw;
		position: absolute;
		pointer-events: none;
	}

	.wrapper {
		overflow-x: hidden;
		display: flex;
		flex-direction: column;
		height: 100%;
		background-color: #777799;
	}

	@media (orientation: landscape) {
		nav {
			background-color: #abcaec;
			width: 100%;
			height: 4vw;
			position: absolute;
			top: 0px;
			left: 0px;
			z-index: 999;
			display: flex;
			align-items: center;
			padding-left: 2vw;
			padding-top: 0.8vw;

			> * {
				color: white;
				font-family: "Henny Penny";
				font-size: 1.5vw;
				transition: scale 0.2s;
				display: flex;
				align-items: center;
				gap: 0.5em;
				text-shadow: 0px 0px 0.5vw black;

				&:hover {
					scale: 108%;
				}
			}
		}
	}
	@media (orientation: portrait) {
		nav {
			background-color: #abcaec;
			width: 100%;
			height: 5dvh;
			position: absolute;
			top: 0px;
			left: 0px;
			z-index: 999;
			display: flex;
			align-items: center;
			padding-left: 2vw;
			padding-top: 0.8vw;

			> * {
				color: white;
				font-family: "Henny Penny";
				font-size: 5vw;
				transition: scale 0.2s;
				display: flex;
				align-items: center;
				gap: 0.5em;
				text-shadow: 0px 0px 2vw black;

				&:hover {
					scale: 108%;
				}
			}
		}
	}

	@media (orientation: landscape) {
		h1 {
			font-family: "Fredericka the Great", serif;
			color: white;
			font-size: 7vw;
			transform: skew(-15deg) rotate(-5deg);
			text-align: center;
			text-transform: uppercase;
			position: relative;

			&::before {
				content: "merry";
				color: #ff4455;
				font-family: "Rouge Script", cursive;
				text-transform: none;
				position: absolute;
				top: -0.2em;
				left: -1em;
				font-size: 4vw;
				rotate: -25deg;
			}
		}
	}

	@media (orientation: portrait) {
		h1 {
			font-family: "Fredericka the Great", serif;
			color: white;
			font-size: 15vw;
			transform: skew(-15deg) rotate(-5deg);
			text-align: center;
			text-transform: uppercase;
			position: relative;

			&::before {
				content: "merry";
				color: #ff4455;
				font-family: "Rouge Script", cursive;
				text-transform: none;
				position: absolute;
				top: -0.2em;
				left: -1em;
				font-size: 10vw;
				rotate: -25deg;
			}
		}
	}

	.icicles {
		width: 100%;
		height: 10vw;
		pointer-events: none;
		background-repeat: repeat-x;
		background-size: contain;
		position: absolute;
		left: 0px;
		top: 99%;
		z-index: 99;
		transform-origin: 50% 0%;
		transform: scaleY(50%);
	}

	main {
		overflow-x: hidden;
		width: 100%;
		height: 100dvh;
		flex-grow: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		position: relative;
		overflow-y: auto;
	}

	.top {
		padding: 2vw;
		padding-top: 3vw;
		padding-bottom: 0px;
		width: 100%;
		height: 100dvh;
		background-image: linear-gradient(to bottom, #192a48, #132037);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		position: relative;
	}
</style>
