const CANONICAL_HOSTNAME = 'truckerstarterkit.com';

export default {
  fetch(request) {
    const url = new URL(request.url);
    url.protocol = 'https:';
    url.hostname = CANONICAL_HOSTNAME;
    // 301 keeps the path and query so old www links pass their ranking signals to the apex URL.
    return Response.redirect(url.toString(), 301);
  },
};
