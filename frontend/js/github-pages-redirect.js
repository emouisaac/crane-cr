(function redirectGitHubPagesToApp() {
  const appUrl = document.querySelector('meta[name="crane-app-url"]')?.content?.trim();
  if (!appUrl || !window.location.hostname.endsWith("github.io")) {
    return;
  }

  const destination = new URL(appUrl);
  const pathParts = window.location.pathname.split("/").filter(Boolean);
  if (pathParts[0] === "crane-cr") {
    pathParts.shift();
  }
  const page = pathParts.pop();
  if (page) {
    destination.pathname = `${destination.pathname.replace(/\/$/, "")}/${page}`;
  }
  destination.search = window.location.search;
  destination.hash = window.location.hash;
  window.location.replace(destination.toString());
})();
