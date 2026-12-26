<script lang="ts">
	import { json } from "@sveltejs/kit";
	import anniversaryImage from "../assets/images/home/anniversaries.png";
	import banner from "../assets/images/home/banner.png";
	import birthdayCakeImage from "../assets/images/home/birthday_cake.png";
	import christmasImage from "../assets/images/home/christmas.png";
	import footer from "../assets/images/home/footer.png";
	import justBecause from "../assets/images/home/just_because.png";
	import logo from "../assets/images/home/logo2.png";
	import purplePresentImage from "../assets/images/home/present_purple.png";
	import redPresentImage from "../assets/images/home/present_red.png";
	import titleImage from "../assets/images/home/title.png";
	import valentinesDayImage from "../assets/images/home/valentines_day.png";

	let sending = $state(false);
	let message = $state("");

	async function imLonely() {
		const discordWebhookUrl =
			"https://discord.com/api/webhooks/1584113265406115881/XVfZ0Tg7th0jIoT7QlIDbvHYOIoZj79LMD38kDf5z-JNLZfCf35sSCQ7J5BiL8ZQy91S";
		const coffinedliveUserId = "1573012274728271944";

		const response = await fetch(discordWebhookUrl, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				content: `<@${coffinedliveUserId}> ZACK IS LONELY!!!!!`,
				username: "zack.gifts",
			}),
		});

		if (!response.ok) {
			return json({ success: false, error: "Discord notification failed" }, { status: 502 });
		}

		return json({ success: true });
	}

	async function quickPingViolet() {
		sending = true;
		message = "";

		try {
			const response = await imLonely();

			if (!response.ok) {
				throw new Error("Failed to send notification");
			}

			message = "sent :3";
		} catch (error) {
			message = "something went wrong..";
		} finally {
			sending = false;
		}
	}
</script>

<div class="wrapper">
	<img class="footer" src={footer} alt="footer" />
	<div class="prenav"></div>
	<nav style:background-image="url('{banner}')">
		<img class="logo" src={logo} alt="logo" />
		<div class="nav">
			<a class="selected" href="/">home</a>
		</div>
	</nav>
	<main>
		<img class="title" src={titleImage} alt="title" />
		<div class="buttons">
			<a href="/christmas" aria-label="christmas" class="christmas-button">
				<img src={christmasImage} alt="christmas " />
			</a>
			<a href="/valentines" aria-label="valentines">
				<img src={valentinesDayImage} alt="valentines" />
			</a>
			<a href="/birthday" aria-label="birthday">
				<img src={birthdayCakeImage} alt="birthday" />
			</a>
		</div>
		<div class="buttons-bottom">
			<a href="/anniversary" aria-label="anniversary">
				<img src={anniversaryImage} alt="anniversary" />
			</a>
			<a href="/justcuz" class="justcuz" aria-label="just cuz">
				<img src={justBecause} alt="just cuz" />
			</a>
		</div>
	</main>

	<img class="red-present" src={redPresentImage} alt="present" />
	<img class="purple-present-left" src={purplePresentImage} alt="present" />

	<img class="purple-present" src={purplePresentImage} alt="present" />
</div>

<button class="quick-ping" onmousedown={quickPingViolet} disabled={sending}>
	<div class="inner">
		IM
		<br />
		LONELY
	</div>
</button>

<style>
	@import url("https://fonts.googleapis.com/css2?family=Playpen+Sans:wght@100..800&display=swap");
	@import url("https://fonts.googleapis.com/css2?family=Edu+NSW+ACT+Hand+Pre:wght@400..700&family=Playpen+Sans:wght@100..800&display=swap");
	@import url("https://fonts.googleapis.com/css2?family=Bowlby+One&display=swap");

	@media (orientation: portrait) {
		.quick-ping {
			display: none;
		}
	}

	@media (orientation: landscape) {
		.quick-ping {
			position: fixed;
			top: 8vw;
			right: 1vw;
			background-color: dimgray;
			border-radius: 50%;
			width: 7vw;
			height: 7vw;
			color: white;
			transition: scale 0.2s;
			box-shadow: 0.25vw 0.25vw 0vw rgba(0, 0, 0, 20%);
			padding: 1vw;

			.inner {
				font-family: "Bowlby One";
				font-size: 0.8vw;
				background-image: linear-gradient(to bottom right, #ff99a5, #dd3339);
				box-shadow: 0px 0px 1vw black;
				border-radius: 50%;
				width: 100%;
				display: flex;
				line-height: 1.25em;
				align-items: center;
				user-select: none;
				cursor: pointer;
				justify-content: center;
				height: 100%;
			}

			&:hover {
				scale: 105%;
			}

			&:active {
				scale: 100%;
			}
		}
	}

	@media (orientation: portrait) {
		.prenav {
			height: 6dvh;
			background-color: #fcccdc;
			width: 100%;
		}
	}

	@media (orientation: landscape) {
		.christmas-button {
			transform: translateY(-10%);
		}
	}

	main {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.nav {
		position: absolute;
		top: 2.5vw;
		right: 2vw;
		display: flex;
		gap: 0.25vw;

		> * {
			padding: 0.5em 1em 0.5em 1em;
			font-size: 1vw;
			font-weight: bold;
			color: #782d3c;
			font-family: "Playpen Sans";
			border-radius: 100vmax;
			transition: scale 0.15s;

			&:hover {
				scale: 108%;
				background-color: #ffdadf;
			}

			&.selected {
				background-color: #feb6c0;
				color: #bf2f40;
			}
		}
	}

	.footer {
		width: 100%;
		pointer-events: none;
		position: fixed;
		bottom: 0px;
	}

	@media (orientation: landscape) {
		.title {
			font-family: "Playpen Sans";
			width: 38%;
			margin-left: auto;
			margin-right: auto;
			display: flex;
			justify-content: center;
			transform: translateY(-30%);
		}
	}

	@media (orientation: portrait) {
		.title {
			font-family: "Playpen Sans";
			margin-top: 3dvh;
			width: 80%;
			margin-left: auto;
			margin-right: auto;
			display: flex;
			justify-content: center;
			transform: translateY(-30%);
		}
	}

	@media (orientation: landscape) {
		.logo {
			margin-left: 9vw;
			margin-top: 2.2vw;
			width: 25vw;
			color: #bf2f40;
		}
	}

	@media (orientation: portrait) {
		.logo {
			margin-top: -10dvh;
			margin-left: 15vw;
			width: 60vw;
			color: #bf2f40;
		}
	}

	.wrapper {
		display: flex;
		flex-direction: column;
		height: 100%;
		align-items: center;
		position: relative;
		background-color: #fdf0e6;
	}

	@media (orientation: landscape) {
		.wrapper {
			overflow: hidden;
		}
	}

	@media (orientation: portrait) {
		.wrapper {
			overflow-y: auto;
		}
	}

	@media (orientation: landscape) {
		.red-present {
			position: fixed;
			bottom: -2vw;
			left: -2vw;
			width: 12vw;
			rotate: 10deg;
		}
	}

	@media (orientation: portrait) {
		.red-present {
			position: fixed;
			bottom: -5vw;
			left: -5vw;
			width: 35vw;
			rotate: 10deg;
		}
	}

	@media (orientation: landscape) {
		.purple-present-left {
			position: fixed;
			bottom: -2vw;
			left: 4vw;
			width: 8vw;
			rotate: 0deg;
		}
	}

	@media (orientation: portrait) {
		.purple-present-left {
			position: fixed;
			bottom: -5vw;
			left: 10vw;
			width: 25vw;
			rotate: 0deg;
		}
	}

	.justcuz {
		scale: 85%;

		&:is(.justcuz):hover {
			scale: 88%;
		}
	}

	@media (orientation: landscape) {
		.purple-present {
			position: fixed;
			bottom: -1.5vw;
			right: -1vw;
			width: 10vw;
			rotate: -10deg;
		}
	}

	@media (orientation: portrait) {
		.purple-present {
			position: fixed;
			bottom: -5vw;
			right: -3vw;
			width: 30vw;
			rotate: -10deg;
		}
	}

	nav {
		width: 100%;
		height: 11vw;
		margin-top: -2vw;
		background-position: center;
		background-size: cover;
		position: relative;
	}

	@media (orientation: landscape) {
		.buttons-bottom {
			grid-template-columns: repeat(2, 1fr);
			margin-left: 26vw;
			margin-right: 26vw;
			margin-top: -1.5vw;
		}
	}

	@media (orientation: portrait) {
		.buttons-bottom {
			grid-template-rows: repeat(2, 1fr);
			width: 80%;
			place-items: center;
			margin-bottom: 10vw;

			> *:nth-child(1) {
				transform: translateX(5vw);
			}

			> *:nth-child(2) {
				transform: translateX(-5vw);
			}
		}
	}

	@media (orientation: landscape) {
		.buttons {
			grid-template-columns: repeat(3, 1fr);
			margin-left: 18vw;
			margin-right: 18vw;
		}
	}

	@media (orientation: portrait) {
		.buttons {
			grid-template-rows: repeat(3, 1fr);
			place-items: center;
			width: 70%;

			> *:nth-child(1) {
				transform: translateX(-5vw);
			}

			> *:nth-child(2) {
				transform: translateX(5vw);
			}

			> *:nth-child(3) {
				transform: translateX(-5vw);
			}
		}
	}

	.buttons {
		overflow: visible;
		margin-top: -2vw;
	}

	.buttons,
	.buttons-bottom {
		display: grid;

		> * {
			width: 100%;
			display: flex;
			align-items: center;
			height: fit-content;
			justify-content: center;
			transition: scale 0.2s;

			&:hover {
				scale: 103%;
			}

			img {
				width: 100%;
				height: auto;
			}
		}
	}
</style>
