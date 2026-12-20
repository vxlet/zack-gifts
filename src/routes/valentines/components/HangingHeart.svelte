<script lang="ts">
	import pinkHeart from "../../../assets/images/valentines/pink_heart.png";
	import redHeart from "../../../assets/images/valentines/red_heart.png";

	let { color, x, y, size }: { color: "red" | "pink"; x: number; y: number; size: number } = $props();

	let image = $derived(color === "red" ? redHeart : pinkHeart);
</script>

<div class="wrapper" style:height="{y / 20}vw" style:left="{x / 20.5}vw" style:width="{size * 5.3}vw">
	<div class={["string", color]}></div>
	<div class="heart">
		<img src={image} alt="heart" />
	</div>
</div>

<style>
	.wrapper {
		pointer-events: none;
		display: flex;
		flex-direction: column;
		position: fixed;
		left: 0px;
		top: 0px;
		width: 100%;
		height: 100%;
		align-items: center;

		.string {
			width: 3px;
			box-shadow: 0px 0px 0.5vw rgba(0, 0, 0, 50%);

			&:global(.red) {
				background-color: rgb(255, 136, 162);
			}

			&:global(.pink) {
				background-image: linear-gradient(to bottom, rgb(255, 226, 231), rgb(222, 177, 184));
			}
		}

		> *:first-child {
			flex-grow: 1;
		}

		.heart {
			width: 100%;
			transform: translateY(-2vw);
			position: relative;

			&::before {
				content: "";
				width: 76%;
				height: 76%;
				position: absolute;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
				box-shadow: 0px 0px 2vw black;
				border-radius: 50%;
				background-color: black;
				z-index: -1;
			}
		}

		img {
			width: 100%;
		}
	}
</style>
