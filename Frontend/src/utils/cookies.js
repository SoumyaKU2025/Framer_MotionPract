function getCookie(name) {
  const value = "; " + document.cookie;
  const parts = value.split("; " + name + "=");
  if (parts.length === 2) return parts.pop().split(";").shift();
  return null;
}

export function getUserFromCookie(name) {
  const cookie = getCookie(name);
  if (!cookie) return null;

  try {
    const decoded = decodeURIComponent(cookie);
    return JSON.parse(decoded);
  } catch (err) {
    console.error("Invalid cookie format:", err);
    return null;
  }
}