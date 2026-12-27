<script lang="ts">
  import { resolve } from '$app/paths';
  import MainMenu from '$/components/MainMenu.svelte';
  import { type Snippet } from 'svelte';
  import SolveyIcon from '~icons/custom/solvey';

  interface Props {
    mobileToggle?: Snippet;
    children: Snippet;
  }

  let { children, mobileToggle }: Props = $props();
</script>

<nav class="z-50 flex p-4 sm:p-6">
  <div class="flex flex-1 items-center gap-2">
    <MainMenu />
    <a
      href="https://solvey.in/"
      aria-label="Solvey, start page"
      class="flex items-center gap-2 font-heading text-lg font-bold tracking-tight text-foreground">
      <SolveyIcon class="size-7" />
      solvey.
    </a>
    {#if !mobileToggle}
      <a href={resolve('/', {})} class="ml-2 font-heading whitespace-nowrap text-accent">
        Diagram Editor
      </a>
    {/if}
  </div>
  <div
    id="menu"
    class="hidden flex-nowrap items-center justify-between gap-3 overflow-hidden md:flex">
    {@render children()}
  </div>
  {@render mobileToggle?.()}
</nav>
