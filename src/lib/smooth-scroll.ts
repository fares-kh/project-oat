function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToElementById(id: string): boolean {
  const element = document.getElementById(id);
  if (!element) {
    return false;
  }

  element.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
  return true;
}

export function scrollToHashFromLocation(): void {
  const hash = window.location.hash;
  if (!hash || hash.length < 2) {
    return;
  }

  scrollToElementById(hash.slice(1));
}