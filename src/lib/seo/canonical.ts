export function isValidPublicBaseUrl(value: string) {
  try {
    const url = new URL(value);
    const localHost = ["localhost", "127.0.0.1", "0.0.0.0"].includes(url.hostname);
    return ["http:", "https:"].includes(url.protocol) && !(process.env.NODE_ENV === "production" && localHost);
  } catch {
    return false;
  }
}

export function getCanonicalUrl(baseUrl: string, path = "/") {
  if (!isValidPublicBaseUrl(baseUrl)) return undefined;
  const cleanPath = path.split("?")[0].split("#")[0] || "/";
  const normalizedPath = cleanPath === "/" ? "/" : `/${cleanPath.replace(/^\/+|\/+$/g, "")}`;
  return new URL(normalizedPath, `${baseUrl.replace(/\/$/, "")}/`).toString().replace(/\/$/, normalizedPath === "/" ? "/" : "");
}
