<script lang="ts">
	import zackCollage from "../../assets/images/justcuz/zack_collage.png";
</script>

<div class="wrapper">
	<nav></nav>
	<div class="buttons">
		<button style:background-image="linear-gradient(to top, black, transparent), url('{zackCollage}')">Zack Collage</button>
	</div>
</div>

<style>
	.wrapper {
		width: 100%;
		height: 100%;
		background-color: #e6fdf7;
	}

	.buttons {
		margin-top: 5vw;
		margin-left: 10vw;
		margin-right: 10vw;
	}

	button {
		width: 15vw;
		height: 15vw;
		border-radius: 1vw;
		box-shadow: 0.35vw 0.35vw 0px rgba(0, 0, 0, 20%);
		background-size: cover;
		background-position: center;
		transition: scale 0.2s;
		color: white;
		font-size: 1vw;
		font-family: "Segoe UI", sans-serif;
		display: flex;
		align-items: flex-end;
		padding: 1rem;
		font-size: 1.5vw;

		&:hover {
			scale: 103%;
		}
	}
</style>
