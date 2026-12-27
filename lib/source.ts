// Remembers where a visitor came from (?src=youtube) so each request
// shows which channel brought the client. Browser only.
const KEY = "egyptos_src";

export function rememberSource() {
  try {
    const src = new URLSearchParams(window.location.search).get("src");
    if (src && /^[\w-]{1,30}$/.test(src)) sessionStorage.setItem(KEY, src);
  } catch {}
}

export function getSource(): string {
  try {
    return sessionStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}
