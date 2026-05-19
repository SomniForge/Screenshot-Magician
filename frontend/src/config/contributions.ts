const normalizeContributionUrl = (url?: string) => {
  const trimmedUrl = url?.trim();
  if (!trimmedUrl) return null;

  try {
    const parsedUrl = new URL(trimmedUrl);
    if (parsedUrl.hostname === 'ko-fi.com' || parsedUrl.hostname.endsWith('.ko-fi.com')) {
      return parsedUrl.toString();
    }
  } catch {
    // Ignore invalid custom values so the contribution UI stays hidden.
  }

  return null;
};

export const contributionUrl = normalizeContributionUrl(import.meta.env.VITE_KOFI_URL);
