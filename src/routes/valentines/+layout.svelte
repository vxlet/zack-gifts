<script lang="ts">
	import globalCss from "../../app.css?url";

	let { children } = $props();
</script>

<svelte:head>
	<link rel="stylesheet" href={globalCss} />
	<link rel="icon" href="/favicon.png" />
	<title>zack gifts&nbsp;&nbsp;|&nbsp;&nbsp;valentines day &lt;3</title>
</svelte:head>

{@render children()}
