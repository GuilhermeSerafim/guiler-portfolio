import type { KeyboardEvent } from "react";

export function closeDialogOnEscape(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key === "Escape" && !event.defaultPrevented && !event.nativeEvent.isComposing) {
    event.preventDefault();
    event.currentTarget.close();
  }
}
