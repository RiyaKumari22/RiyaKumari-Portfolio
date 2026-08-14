export default function handler(req, res) {
  const clientId = process.env.OAUTH_CLIENT_ID;
  const callback = process.env.COMPLETE_URL || `${getOrigin(req)}/api/callback`;
  const state = req.query?.state || '';
  if (!clientId) return res.status(500).send('OAUTH_CLIENT_ID is not configured.');
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: callback,
    scope: 'repo,user:email',
    state
  });
  res.writeHead(302, { Location: `https://github.com/login/oauth/authorize?${params}` });
  res.end();
}

function getOrigin(req) {
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers.host;
  return `${proto}://${host}`;
}
