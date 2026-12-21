<script>
	import { MoveLeft } from "@lucide/svelte";
	import cakepopImage from "../../../assets/images/anniversary/1month/cakepop.png";
	import carnationsImage from "../../../assets/images/anniversary/1month/carnations.png";
	import mmsImage from "../../../assets/images/anniversary/1month/mms.png";
	import takisImage from "../../../assets/images/anniversary/1month/takis.png";
	import textBackground from "../../../assets/images/anniversary/1month/text.png";
	import backgroundImage from "../../../assets/images/anniversary/background.png";
	import lavenderCorner from "../../../assets/images/anniversary/lavender_corner.png";
</script>

<main style:background-image="url('{backgroundImage}')">
	<nav>
		<a href="/anniversary">
			<MoveLeft size={40} />
			anniversaries
		</a>
	</nav>

	<div class="gifts">
		<p>
			well..., i didnt rlly make you anything virtual for our 1 month anniversary.., but i thought itd be nice to atleast have a
			little memory of it here ^^ firstly i sent you this text that you see over to the right.. n i sent some stuff to your house
			:D i got you some puffy stickers, blue takis, vanilla cake pops, a highland cow plush, a HYDRANGEA (not dandelion) plush,
			some dog treats, peanut butter m&ms, mini carnations, and a lavender candle!
		</p>
		<div class="text">
			<img class="text-background" src={textBackground} alt="background" />
			<p>
				good morning zack :3 g. guess .guess what today is…..,,.,.:;,:… happy one month !!!!!! (˶&gt;⩊&lt;˶) i love you so fucking
				much n i could literally never express how much you mean to me n how much our relationship means to me (╥﹏╥) you are the
				most incredible amazing funny smart gorgeous fun sweet lovely stupid fucking person evr EVER n i still to this day just
				completely melt whenever i think of you ⸜(｡&gt; ᵕ &lt; )⸝♡ i love your stupidass narcissism n i love your dumb fucking
				humor n i love your voice n i love your face n i love that youre so dogcoded n i love how smart you are about animals n
				just even in general like i love that you just understand things so well n i love how fucking stupid you are n i love your
				outfits n i love your kinks n i love your hair n i love your smile n i love your nerdiness n i just love how fucking human
				you are so fucking much like just the stupid little shit like how you love snacking or that u never shower LOL i just i
				love love love you youre so perfect n so human all at once and youre just this incredible special thing that i never
				imagined could exist (｡&gt;﹏&lt;) i know sometimes i bitch n whine to u about dumb shit but genuinely i promise with
				everything in me youre my fucking DREAM boy n i would not change a single thing about you (⸝⸝⩌⸝⸝⩌⸝⸝) i seriously never
				thought id get this far with you., i know its only a month but youve been so so patient with me through everything n youre
				just so perfect in my eyes like its still so incomprehensible to me that youre actually my boyfriend n i dont think that
				feeling will ever go away (,,¬﹏¬,,) its RIDIC to me that weve known each other over a year now n in that year alone youve
				been the best n most important thing to happen to me n come into my life by far ♡(&gt;͈ &lt;͈ ) you are so much fun to talk
				to n to play games with n to listen to n to buy things for n to watch shows with n to have hot gay phone sex with n to
				stay up with n to eat with n to video call with n to learn about n to read with n to go on dates with n to incest larp
				withLOL ᓚ₍⑅^..^₎♡ zack i really think you are the most special n important person who has ever existed or will ever exist
				n its such an insane fucking gift that i get to know you let alone BE WITH YOU n im just so insanely heart eyes for you n
				no amount of paragraphs or gifts or quality time or sex or purchases or anything else will ever be enough for you to
				understand how in love with you i am (⸝⸝๑﹏๑⸝⸝) i just GUH youre my sweet stupid boy youre so lovely n im gushing so much
				just thinking about you as i write this youre mine youre mine youre MINE youre my favorite cute little thing in the whole
				fucking world i love love love my stupid dumb gorgeous fucking boy (⸝⸝ ♡﹏♡⸝⸝) i cant wait to take you on dates with
				dinners n stargazing n abandoned buildings n latenight cities n arcades n parties n bookstores n forests n movies n i cant
				wait to be around you n fall asleep with you n wake up with you n hold your hand n kiss you n see you n hear you n smell
				you n give you my giant fucking clothes n clean for you n drive with you n shop with you n just everything else i want to
				do with you n you only zack ♡___♡ i promise i will always do literally everything i physically can and more to make you
				happy no matter what cuz literally nothing in the entire world matters to me more!!!!!! you are all i can ever think about
				all the time,, when im at work or eating or reading or writing or falling asleep or waking up or showering or jerking my
				shit (DEFINITELY when im jerking my shit………) im thinking about you every single second (,,&gt;﹏&lt;,,) you have always
				been and will always be my #1 priority over absolutely everything you gorgeous sweet boy, over work over friends over
				money over sleep n over EVERYTHING you will always come first &gt;_&lt; ive had so much fun learning every little thing
				about you n you make me feel like i understand what a person is more than anyone else ever could,, n i really want you to
				know above everything that i love you not just as my boyfriend but., as a person and as a friend, okay? you are, without a
				doubt, my absolute best friend in the world, n its not even close :3 i love YOU, zack. i love you, zack. i love you. i
				love you. i love you zack. i hope you have the most incredible awesomesauce perfect day ever today, just like you deserve
				:3 happy one month my sweet love, i love you always (っ^з^)っ
			</p>
			<img src={takisImage} alt="takis" class="takis" />
			<img src={cakepopImage} alt="cakepop" class="cakepop" />
			<img src={mmsImage} alt="m&ms" class="mms" />
			<img src={carnationsImage} alt="carnations" class="carnations" />
		</div>
	</div>
</main>

<img class="lavender-corner-left" src={lavenderCorner} alt="lavenders" />
<img class="lavender-corner-right" src={lavenderCorner} alt="lavenders" />

<style>
	@import url("https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap");

	.takis {
		position: absolute;
		bottom: 0px;
		left: 0px;
		width: 10vw;
		rotate: -5deg;
	}

	.mms {
		position: absolute;
		bottom: 0.5vw;
		right: 2vw;
		width: 8vw;
		rotate: 5deg;
	}

	.carnations {
		position: absolute;
		bottom: -1vw;
		right: 5vw;
		width: 8vw;
		rotate: 5deg;
	}

	.cakepop {
		position: absolute;
		bottom: 0px;
		left: 7vw;
		width: 3vw;
		rotate: -15deg;
	}

	@media (orientation: landscape) {
		.text {
			background-position: center;
			background-size: contain;
			background-repeat: no-repeat;
			height: 100%;
			padding: 6vw;
			padding-top: 2vw;
			padding-bottom: 2vw;
			position: relative;
			max-height: 100%;
			overflow: hidden;

			p {
				z-index: 2;
				isolation: isolate;
				height: 100%;
				overflow-y: auto;
				font-family: "Arial";
				font-weight: normal;
				font-size: 1.25vw;
			}

			&::before {
				content: "";
				position: absolute;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
				box-shadow: 0px 0px 1vw black;
				background-color: black;
				width: 79%;
				height: 96%;
				border-radius: 2vw;
			}
		}
	}

	@media (orientation: portrait) {
		.text {
			background-position: center;
			background-size: contain;
			background-repeat: no-repeat;
			height: 100%;
			padding: 12vw;
			padding-top: 10dvh;
			padding-bottom: 2vw;
			position: relative;
			max-height: 100%;
			overflow: hidden;

			p {
				z-index: 2;
				isolation: isolate;
				height: 75%;
				overflow-y: auto;
				font-family: "Arial";
				font-weight: normal;
				font-size: 5vw;
			}

			&::before {
				content: "";
				position: absolute;
				top: 50%;
				left: 50%;
				transform: translate(-50%, -50%);
				box-shadow: 0px 0px 1vw black;
				background-color: black;
				width: 79%;
				height: 64%;
				border-radius: 10vw;
			}
		}
	}

	.text-background {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		z-index: 0;
		width: 85%;
	}

	@media (orientation: landscape) {
		.gifts {
			display: grid;
			width: 100%;
			height: 33vw;
			align-items: center;
			gap: 10vw;
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (orientation: portrait) {
		.gifts {
			display: grid;
			width: 100%;
			height: 100dvh;
			align-items: center;
			gap: 1vw;
			grid-template-rows: repeat(2, 1fr);
		}
	}

	@media (orientation: landscape) {
		p {
			font-family: "Patrick Hand";
			font-weight: bold;
			font-size: 2vw;
		}
	}

	@media (orientation: portrait) {
		p {
			font-family: "Patrick Hand";
			font-weight: bold;
			font-size: 5vw;
		}
	}

	@media (orientation: landscape) {
		.lavender-corner-left {
			pointer-events: none;
			position: fixed;
			bottom: 0px;
			left: 0px;
			width: 10vw;
		}
	}

	@media (orientation: portrait) {
		.lavender-corner-left {
			pointer-events: none;
			position: fixed;
			bottom: 0px;
			left: 0px;
			width: 20vw;
		}
	}

	@media (orientation: landscape) {
		.lavender-corner-right {
			pointer-events: none;
			position: fixed;
			bottom: 0px;
			right: 0px;
			transform: scaleX(-1);
			width: 10vw;
		}
	}

	@media (orientation: portrait) {
		.lavender-corner-right {
			pointer-events: none;
			position: fixed;
			bottom: 0px;
			right: 0px;
			transform: scaleX(-1);
			width: 20vw;
		}
	}

	@media (orientation: landscape) {
		nav {
			position: fixed;
			top: 0px;
			left: 0px;
			width: 100%;
			padding-left: 2vw;
			display: flex;
			padding-top: 0.5vw;

			> * {
				color: black;
				display: flex;
				align-items: center;
				gap: 0.5em;
				font-family: "Parisienne";
				font-weight: bold;
				font-size: 2.5vw;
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
			top: 0px;
			left: 0px;
			width: 100%;
			padding-left: 2vw;
			display: flex;
			padding-top: 0.5vw;

			> * {
				color: black;
				display: flex;
				align-items: center;
				gap: 0.5em;
				font-family: "Parisienne";
				font-weight: bold;
				font-size: 8vw;
				transition: scale 0.2s;

				&:hover {
					scale: 105%;
				}
			}
		}
	}

	@media (orientation: landscape) {
		main {
			display: flex;
			flex-direction: column;
			align-items: center;
			width: 100%;
			background-size: cover;
			background-position: center;
			height: 100%;
			padding: 5vw;
		}
	}

	@media (orientation: portrait) {
		main {
			display: flex;
			flex-direction: column;
			align-items: center;
			width: 100%;
			background-size: cover;
			background-position: center;
			height: 100%;
			padding: 5vw;
		}
	}
</style>
