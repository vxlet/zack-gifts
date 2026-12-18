<script>
	import { getNextHoliday } from "$lib/index.svelte";
</script>

<div class="next">
	<span>want more? our next big anniversary is in:</span>

	<span class="countdown">{getNextHoliday(4, 21)}</span>
</div>
