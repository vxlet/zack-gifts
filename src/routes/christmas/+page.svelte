<script lang="ts">
	import { MoveLeft, MoveRight } from "@lucide/svelte";
	import { onMount } from "svelte";
	import icicleImage from "../../assets/images/christmas/icicles.png";
	import snowFloor from "../../assets/images/christmas/snow_floor.png";
	import snowflake from "../../assets/images/christmas/snowflake.png";
	import tree from "../../assets/images/christmas/tree.png";
	import { getNextHoliday } from "../../lib/index.svelte";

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
</script>

<svelte:window bind:innerWidth bind:innerHeight />

<div class="wrapper">
	<nav>
		<a href="/">
			<MoveLeft size={40} style="transform: translateY(-10%)" />
			home
		</a>
		<div class="icicles" style:background-image="url('{icicleImage}')"></div>
	</nav>
	<main>
		<h1>
			Merry
			<br />
			Zackmas
		</h1>
		<div class="years">
			<a style:background-image="url('{snowflake}')" href="/christmas/2026">
				2026
				<div class="banner">
					<span>check it out</span>
					<MoveRight size={20} style="transform: translateY(-20%);" />
				</div>
			</a>
		</div>
		<h2>want more? next zackmas is in:</h2>
		<span class="countdown">{getNextHoliday(12, 25)}</span>
	</main>
</div>

<div class="snowflakes">
	{#each snowflakes as snowflake}
		<div class="snowflake" style:scale={snowflake.scale} style:top="{snowflake.y}px" style:left="{snowflake.x}px"></div>
	{/each}
</div>

<img class="tree-left" src={tree} alt="tree" />
<img class="tree-right" src={tree} alt="tree" />
<img class="floor" src={snowFloor} alt="snow floor" />

<style>
	@import url("https://fonts.googleapis.com/css2?family=Fredericka+the+Great&family=Henny+Penny&family=Rouge+Script&display=swap");

	.tree-left {
		position: fixed;
		pointer-events: none;
		height: 30vw;
		left: -5vw;
		bottom: 2.75vw;
	}

	@media (orientation: landscape) {
		.years {
			width: 100%;
			display: flex;
			align-items: center;
			justify-content: center;

			> * {
				width: 12vw;
				height: 12vw;
				overflow: visible;
				line-height: 0px;
				color: #ff4455;
				font-family: "Henny Penny";
				font-weight: bold;
				text-shadow: 0.05em 0.05em 0em black;
				display: flex;
				font-size: 3vw;
				align-items: center;
				justify-content: center;
				background-size: cover;
				background-position: center;
				transition: scale 0.2s;
				position: relative;

				.banner {
					background-color: #3c89a8;
					padding: 1em 1em 1em 1em;
					padding-top: 1.5em;
					box-shadow: 0px 0px 0.5em black;
					height: 3em;
					gap: 0.5vw;
					width: 80%;
					display: flex;
					align-items: center;
					justify-content: center;
					outline-style: dashed;
					outline-width: 2px;
					outline-color: white;
					outline-offset: -8px;
					font-size: 1vw;
					color: white;
					position: absolute;
					top: 80%;
					left: 50%;
					transform: translateX(-50%);
				}

				&:hover {
					scale: 105%;
				}
			}
		}
	}

	@media (orientation: portrait) {
		.years {
			width: 100%;
			display: flex;
			align-items: center;
			justify-content: center;

			> * {
				width: 40vw;
				height: 40vw;
				overflow: visible;
				line-height: 0px;
				color: #ff4455;
				font-family: "Henny Penny";
				font-weight: bold;
				text-shadow: 0.05em 0.05em 0em black;
				display: flex;
				font-size: 10vw;
				align-items: center;
				justify-content: center;
				background-size: cover;
				background-position: center;
				transition: scale 0.2s;
				position: relative;

				.banner {
					background-color: #3c89a8;
					padding: 1em 1em 1em 1em;
					padding-top: 1.5em;
					box-shadow: 0px 0px 0.5em black;
					height: 3em;
					gap: 0.5vw;
					width: 100%;
					display: flex;
					align-items: center;
					justify-content: center;
					outline-style: dashed;
					outline-width: 2px;
					outline-color: white;
					outline-offset: -8px;
					font-size: 5vw;
					color: white;
					position: absolute;
					top: 80%;
					left: 50%;
					transform: translateX(-50%);
				}

				&:hover {
					scale: 105%;
				}
			}
		}
	}

	.tree-right {
		position: fixed;
		pointer-events: none;
		height: 30vw;
		right: -5vw;
		bottom: 1vw;
	}

	.floor {
		width: 100%;
		position: fixed;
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
		display: flex;
		flex-direction: column;
		height: 100%;
	}

	@media (orientation: landscape) {
		nav {
			background-color: #abcaec;
			width: 100%;
			height: 4vw;
			position: relative;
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
			height: 6dvh;
			position: relative;
			display: flex;
			align-items: center;
			padding-left: 2vw;
			padding-top: 0.8vw;

			> * {
				color: white;
				font-family: "Henny Penny";
				font-size: 6vw;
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
			font-size: 5vw;
			transform: skew(-15deg) rotate(-5deg);
			margin-bottom: 2vw;
			text-align: center;
			text-transform: uppercase;
			position: relative;

			&::before {
				content: "very";
				color: #ff4455;
				font-family: "Rouge Script", cursive;
				text-transform: none;
				position: absolute;
				top: 0.5em;
				left: -0.3em;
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
			margin-top: 25dvh;
			transform: skew(-15deg) rotate(-5deg);
			margin-bottom: 2vw;
			text-align: center;
			text-transform: uppercase;
			position: relative;

			&::before {
				content: "very";
				color: #ff4455;
				font-family: "Rouge Script", cursive;
				text-transform: none;
				position: absolute;
				top: 0.5em;
				left: -0.3em;
				font-size: 12vw;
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
		padding: 2vw;
		width: 100%;
		padding-bottom: 5vw;
		padding-top: 3vw;
		flex-grow: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		background-image: linear-gradient(to bottom, #192a48, #132037);
		position: relative;
	}

	@media (orientation: portrait) {
		h2 {
			color: #ff4455;
			font-family: "Henny Penny";
			transform: skew(-15deg) rotate(-5deg) translateY(-3dvh);
			font-size: 5vw;
			margin-top: auto;
		}
	}
	@media (orientation: landscape) {
		h2 {
			color: #ff4455;
			font-family: "Henny Penny";
			transform: skew(-15deg) rotate(-5deg);
			font-size: 1.25vw;
			margin-top: auto;
		}
	}

	@media (orientation: landscape) {
		.countdown {
			font-family: "Fredericka the Great", serif;
			font-size: 2.5vw;
			margin-top: 0.5vw;
			color: white;
			background-color: darkred;
			transform: skew(-15deg) rotate(-5deg);
			padding: 0.1em 0.5em 0.1em 0.5em;
			box-shadow: 0.5vw 0.5vw 0px white;
		}
	}

	@media (orientation: portrait) {
		.countdown {
			font-family: "Fredericka the Great", serif;
			font-size: 10vw;
			color: white;
			background-color: darkred;
			transform: skew(-15deg) rotate(-5deg) translateY(-3dvh);
			padding: 0.1em 0.5em 0.1em 0.5em;
			box-shadow: 3vw 3vw 0px white;
		}
	}
</style>
