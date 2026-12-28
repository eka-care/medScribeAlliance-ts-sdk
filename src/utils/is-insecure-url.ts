const LOCAL_HOST_PATTERN = /^(localhost|.+\.localhost|127(\.\d{1,3}){3}|\[::1\])$/;

// True when an absolute URL uses plain http on a non-local host; relative URLs are left to the page.
export function isInsecureUrl(url: string): boolean {
  try {
    const { protocol, hostname } = new URL(url);
    return protocol === 'http:' && !LOCAL_HOST_PATTERN.test(hostname);
  } catch {
    return false;
  }
}
