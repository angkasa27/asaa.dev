<script lang="ts">
  import BaseNavigation from "./BaseNavigation.svelte";

  let { current = "" } = $props();
</script>

<div class="fixed top-10 left-1/2 -translate-x-1/2 z-50">
  <BaseNavigation {current} />
</div>
