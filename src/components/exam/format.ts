// Plain helpers, usable on the server and in the browser.
export const letter = (i: number) => String.fromCharCode(65 + i);
export const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
