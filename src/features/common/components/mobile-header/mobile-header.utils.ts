// Same value as $breakpoint-dimension-sm, where the desktop header takes over.
export const MOBILE_MENU_MEDIA_QUERY = "(min-width: 768px)";

// Safari skips buttons and links on Tab by default, so every move is computed instead of left to the browser.
export const getTrapTarget = (
  activeIndex: number,
  count: number,
  shiftKey: boolean
): number | null => {
  if (count === 0) {
    return null;
  }

  if (activeIndex === -1) {
    return shiftKey ? count - 1 : 0;
  }

  return (activeIndex + (shiftKey ? -1 : 1) + count) % count;
};
