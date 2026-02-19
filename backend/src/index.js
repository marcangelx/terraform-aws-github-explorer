const { getUser, getRepos } = require('./github');

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json',
};

exports.handler = async (event) => {
  const method = event.requestContext?.http?.method || event.httpMethod;
  const path   = event.rawPath || event.path || '';

  console.log(`${method} ${path}`);

  try {
    // GET /user/{username}/repos
    const reposMatch = path.match(/^\/user\/([^/]+)\/repos$/);
    if (reposMatch && method === 'GET') {
      const repos = await getRepos(reposMatch[1]);
      return ok(repos);
    }

    // GET /user/{username}
    const userMatch = path.match(/^\/user\/([^/]+)$/);
    if (userMatch && method === 'GET') {
      const user = await getUser(userMatch[1]);
      return ok(user);
    }

    return err(404, `Route not found: ${method} ${path}`);

  } catch (e) {
    console.error('Handler error:', e.message);
    const status = e.message.includes('not found') ? 404 : 502;
    return err(status, e.message);
  }
};

function ok(data, status = 200) {
  return { statusCode: status, headers: CORS, body: JSON.stringify(data) };
}

function err(status, message) {
  return { statusCode: status, headers: CORS, body: JSON.stringify({ error: message }) };
}
