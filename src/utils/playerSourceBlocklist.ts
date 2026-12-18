const BLOCKED_DOMAINS = ["framextv.fun", "framextv.app"];
const BLOCKED_PROVIDER_PATTERN = /framextv/i;

const containsBlockedDomain = (value: string, depth = 0): boolean => {
  if (!value || depth > 4) return false;

  let candidate = value;
  for (let decodePass = 0; decodePass < 4; decodePass += 1) {
    try {
      const url = new URL(candidate);
      const hostname = url.hostname.toLowerCase();

      if (BLOCKED_DOMAINS.some((domain) => hostname === domain || hostname.endsWith(`.${domain}`))) {
        return true;
      }

      for (const parameter of url.searchParams.values()) {
        if (containsBlockedDomain(parameter, depth + 1)) return true;
      }
    } catch {
      // The value may be a percent-encoded URL nested inside a proxy URL.
    }

    try {
      const decoded = decodeURIComponent(candidate);
      if (decoded === candidate) break;
      candidate = decoded;
    } catch {
      break;
    }
  }

  return false;
};

export const isBlockedPlayerSource = (
  url: string,
  label?: string,
  provider?: string,
): boolean =>
  BLOCKED_PROVIDER_PATTERN.test(`${label ?? ""} ${provider ?? ""}`) || containsBlockedDomain(url);
