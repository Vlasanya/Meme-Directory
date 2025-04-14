export function isValidUrl(url: string): boolean {
    try {
      const u = new URL(url);
      return u.protocol === "http:" || u.protocol === "https:" && url.endsWith(".jpg");
      // eslint-disable-next-line
    } catch (_) {
      return false;
    }
  }
  