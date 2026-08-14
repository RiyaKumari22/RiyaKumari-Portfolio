export default async function handler(req, res) {
  const code = req.query?.code;
  const clientId = process.env.OAUTH_CLIENT_ID;
  const clientSecret = process.env.OAUTH_CLIENT_SECRET;
  const callback = process.env.COMPLETE_URL || `${getOrigin(req)}/api/callback`;
  const origin = process.env.ORIGIN || getOrigin(req);

  if (!code || !clientId || !clientSecret) {
    return res.status(400).send('Missing OAuth configuration or authorization code.');
  }

  try {
    const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, code, redirect_uri: callback })
    });
    const token = await tokenResponse.json();
    if (!token.access_token) throw new Error(token.error_description || 'GitHub did not return an access token.');

    const payload = JSON.stringify({ token: token.access_token, provider: 'github' });
    const successMessage = JSON.stringify(`authorization:github:success:${payload}`);
    const errorMessage = JSON.stringify(`authorization:github:error:${JSON.stringify({ message: 'GitHub authentication failed.' })}`);

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(200).send(`<!doctype html><html><body><script>
      (function() {
        var success = ${successMessage};
        var error = ${errorMessage};
        function receiveMessage(e) {
          if (!window.opener) return;
          window.opener.postMessage(${successMessage}, e.origin || ${JSON.stringify(origin)});
          window.removeEventListener('message', receiveMessage, false);
          setTimeout(function(){ window.close(); }, 300);
        }
        window.addEventListener('message', receiveMessage, false);
        if (window.opener) window.opener.postMessage('authorizing:github', '*');
        setTimeout(function(){
          if (window.opener) {
            window.opener.postMessage(success, ${JSON.stringify(origin)});
            setTimeout(function(){ window.close(); }, 300);
          }
        }, 1000);
      })();
    <\/script><p>Authentication complete. You can close this window.</p></body></html>`);
  } catch (error) {
    const message = JSON.stringify(`authorization:github:error:${JSON.stringify({ message: error.message })}`);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.status(500).send(`<!doctype html><html><body><script>
      if (window.opener) window.opener.postMessage(${message}, ${JSON.stringify(origin)});
      setTimeout(function(){ window.close(); }, 500);
    <\/script><p>Authentication failed. You can close this window.</p></body></html>`);
  }
}

function getOrigin(req) {
  const proto = req.headers['x-forwarded-proto'] || 'https';
  return `${proto}://${req.headers.host}`;
}
