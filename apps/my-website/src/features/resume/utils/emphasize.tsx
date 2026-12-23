import type { ReactNode } from "react";

/** Renders `**text**` segments as bold, so resume copy can stay plain strings. */
export const emphasize = (text: string): ReactNode =>
  text.split("**").map((segment, index) => (index % 2 === 1 ? <strong key={index}>{segment}</strong> : segment));
