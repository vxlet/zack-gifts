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

	const chapters: Chapter[] = [
		{ name: "Prologue", timestamp: 0 },
		{ name: "1", timestamp: 0 },
		{ name: "2", timestamp: 0 },
		{ name: "3", timestamp: 0 },
		{ name: "4", timestamp: 0 },
		{ name: "5", timestamp: 0 },
		{ name: "6", timestamp: 0 },
		{ name: "7", timestamp: 0 },
		{ name: "8", timestamp: 0 },
		{ name: "9", timestamp: 0 },
		{ name: "10", timestamp: 0 },
		{ name: "11", timestamp: 0 },
		{ name: "12", timestamp: 0 },
		{ name: "13", timestamp: 0 },
		{ name: "14", timestamp: 0 },
		{ name: "15", timestamp: 0 },
		{ name: "16", timestamp: 0 },
		{ name: "17", timestamp: 0 },
		{ name: "18", timestamp: 0 },
		{ name: "19", timestamp: 0 },
		{ name: "20", timestamp: 0 },
		{ name: "21", timestamp: 0 },
		{ name: "22", timestamp: 0 },
		{ name: "23", timestamp: 0 },
		{ name: "24", timestamp: 0 },
		{ name: "25", timestamp: 0 },
		{ name: "26", timestamp: 0 },
		{ name: "27", timestamp: 0 },
		{ name: "28", timestamp: 0 },
		{ name: "29", timestamp: 0 },
		{ name: "30", timestamp: 0 },
		{ name: "31", timestamp: 0 },
		{ name: "32", timestamp: 0 },
		{ name: "33", timestamp: 0 },
		{ name: "34", timestamp: 0 },
		{ name: "35", timestamp: 0 },
		{ name: "36", timestamp: 0 },
		{ name: "37", timestamp: 0 },
		{ name: "38", timestamp: 0 },
		{ name: "Epilogue", timestamp: 0 },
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
				<video bind:this={video} controls></video>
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
