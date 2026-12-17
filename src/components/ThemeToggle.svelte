<script lang="ts">
	import { onMount } from "svelte";
	import ButtonIcon from "./ui/ButtonIcon.svelte";

  type ThemeMode = "dark" | "light";

  let isDark = $state(false);
  let isMounted = $state(false);

  const applyTheme = (mode: ThemeMode) => {
    document.documentElement.classList.toggle("dark", mode === "dark");
    localStorage.setItem("theme", mode);
    isDark = mode === "dark";
  };

  const resolveInitialTheme = (): ThemeMode => {
    const stored = localStorage.getItem("theme") as ThemeMode | null;
    if (stored === "dark" || stored === "light") return stored;

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  let growing = false;

  // the new theme grows out of the button in a circle
  const toggleTheme = async (event: MouseEvent & { currentTarget: HTMLElement }) => {
    if (!isMounted) return;
    const change = () => applyTheme(isDark ? "light" : "dark");

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // never start a second circle during the first: that crashes the tab in Chrome 159
    if (growing || reducedMotion || !document.startViewTransition) return change();

    const button = event.currentTarget.getBoundingClientRect();
    const x = button.left + button.width / 2;
    const y = button.top + button.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const root = document.documentElement;
    root.dataset.themeChange = "";
    growing = true;
    const transition = document.startViewTransition(change);
    transition.finished.finally(() => {
      growing = false;
      delete root.dataset.themeChange;
    });
    try {
      await transition.ready;
    } catch {
      return; // skipped, e.g. the tab is hidden: the theme still changed
    }
    root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      {
        duration: 550,
        easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
        pseudoElement: "::view-transition-new(root)",
      },
    );
  };

  onMount(() => {
    isMounted = true;
    applyTheme(resolveInitialTheme());
  });
</script>

<ButtonIcon
  onclick={toggleTheme}
  aria-label="Toggle theme"
>
  <!-- Moon icon -->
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
    class="hidden dark:block"
    aria-hidden="true"
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
  </svg>
  <!-- Sun icon -->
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
    class="dark:hidden"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
  </svg>
</ButtonIcon>
