// Publishing an independent, documented dataset is a separate follow-up.
export const DIRECTORY_AVAILABLE = false;

export function isDirectoryPath(pathname) {
  return (
    pathname === '/' ||
    /^\/(?:org|organization-logos|organizations|year|technology|topic|category)(?:\/|$)/.test(
      pathname,
    ) ||
    /^\/(?:years|technologies|topics|categories|shortlist)\/?$/.test(
      pathname,
    ) ||
    /^\/new-in-\d+\/?$/.test(pathname)
  );
}
