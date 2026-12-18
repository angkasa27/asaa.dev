<script lang="ts">
  const currentYear = new Date().getFullYear();
  const label = "Back to Top";

  function scrollToTop() {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  }
</script>

<footer
  class="flex flex-col-reverse sm:flex-row items-center sm:justify-between mt-24 mb-10 md:mb-0 gap-6"
>
  <p class="text-muted-foreground text-sm sm:text-base">
    &copy; Dimas Angkasa Nurindra {currentYear}
  </p>
  <button
    onclick={scrollToTop}
    class="flex items-center gap-1 cursor-pointer top"
    aria-label={label}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="size-5"
      aria-hidden="true"
    >
      <path d="m18 15-6-6-6 6"></path>
    </svg>
    <!-- rolls letter by letter on hover, like the buttons -->
    <span class="roll" aria-hidden="true">{#each label as char, i}<span class="c" style="--i:{i}">{char}</span>{/each}</span>
  </button>
</footer>

<style>
  .roll {
    display: inline-flex;
    clip-path: inset(0 -2px);
  }
  .c {
    display: inline-block;
    white-space: pre;
  }
  @media (prefers-reduced-motion: no-preference) {
    .c {
      text-shadow: 0 1.5em currentColor;
      transition: translate 0.5s cubic-bezier(0.5, 0, 0, 1) calc(var(--i) * 18ms);
    }
    @media (hover: hover) {
      .top:hover .c {
        translate: 0 -1.5em;
      }
    }
  }
</style>
