export type StatusFamily = '1xx' | '2xx' | '3xx' | '4xx' | '5xx'

export interface HttpStatusCode {
  code: number
  name: string
  family: StatusFamily
  tagline: string
  description: string
  scenario: string
  requestExample: {
    method: string
    path: string
    headers?: Record<string, string>
    body?: string
  }
  responseExample: {
    headers?: Record<string, string>
    body?: string
  }
  tips: string[]
  useCase: string
  animationType: 'success' | 'redirect' | 'info' | 'client-error' | 'server-error'
}

export interface StatusFamily_ {
  id: StatusFamily
  label: string
  description: string
  color: string
  bgColor: string
  borderColor: string
  count: number
}

export const STATUS_FAMILIES: StatusFamily_[] = [
  {
    id: '1xx',
    label: 'Informational',
    description: 'Request received, processing continues',
    color: 'text-[#7c6af7]',
    bgColor: 'bg-[#7c6af7]/10',
    borderColor: 'border-[#7c6af7]/30',
    count: 3,
  },
  {
    id: '2xx',
    label: 'Success',
    description: 'Request was successfully received and processed',
    color: 'text-[#22c55e]',
    bgColor: 'bg-[#22c55e]/10',
    borderColor: 'border-[#22c55e]/30',
    count: 6,
  },
  {
    id: '3xx',
    label: 'Redirection',
    description: 'Further action needed to complete the request',
    color: 'text-[#f59e0b]',
    bgColor: 'bg-[#f59e0b]/10',
    borderColor: 'border-[#f59e0b]/30',
    count: 5,
  },
  {
    id: '4xx',
    label: 'Client Error',
    description: 'The request contains bad syntax or cannot be fulfilled',
    color: 'text-[#f97316]',
    bgColor: 'bg-[#f97316]/10',
    borderColor: 'border-[#f97316]/30',
    count: 8,
  },
  {
    id: '5xx',
    label: 'Server Error',
    description: 'The server failed to fulfill an apparently valid request',
    color: 'text-[#ef4444]',
    bgColor: 'bg-[#ef4444]/10',
    borderColor: 'border-[#ef4444]/30',
    count: 5,
  },
]

export const HTTP_STATUS_CODES: HttpStatusCode[] = [
  // ─── 1xx ───────────────────────────────────────────────────────────────────
  {
    code: 100,
    name: 'Continue',
    family: '1xx',
    tagline: 'Keep going, I\'m ready',
    description:
      'The server has received the request headers and the client should proceed to send the request body. Used when clients send an "Expect: 100-continue" header to check if the server will accept the request before sending a large payload.',
    scenario:
      'A client wants to upload a 50 MB file. Before sending all that data, it sends headers first and asks "are you ready?". The server responds 100 Continue to say "yes, send it."',
    requestExample: {
      method: 'POST',
      path: '/api/upload',
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Length': '52428800',
        Expect: '100-continue',
      },
    },
    responseExample: {
      headers: { 'HTTP/1.1': '100 Continue' },
    },
    tips: [
      'Only used with HTTP/1.1 and the Expect header',
      'Prevents wasting bandwidth sending a large body to a server that would reject it',
      'After receiving 100, the client sends the actual body',
    ],
    useCase: 'Large file uploads, checking server capacity before transmitting',
    animationType: 'info',
  },
  {
    code: 101,
    name: 'Switching Protocols',
    family: '1xx',
    tagline: 'Upgrading the connection',
    description:
      'The server is switching protocols as requested by the client via the Upgrade header. Most commonly used when upgrading an HTTP connection to WebSocket for real-time bidirectional communication.',
    scenario:
      'A chat application needs real-time messaging. The client requests an upgrade from HTTP to WebSocket. The server confirms with 101 and the persistent connection begins.',
    requestExample: {
      method: 'GET',
      path: '/chat',
      headers: {
        Upgrade: 'websocket',
        Connection: 'Upgrade',
        'Sec-WebSocket-Key': 'dGhlIHNhbXBsZSBub25jZQ==',
        'Sec-WebSocket-Version': '13',
      },
    },
    responseExample: {
      headers: {
        Upgrade: 'websocket',
        Connection: 'Upgrade',
        'Sec-WebSocket-Accept': 's3pPLMBiTxaQ9kYGzzhZRbK+xOo=',
      },
    },
    tips: [
      'Most common use case is HTTP → WebSocket upgrade',
      'After this response, the HTTP protocol is no longer used',
      'The connection becomes a full-duplex WebSocket channel',
    ],
    useCase: 'WebSocket connections, real-time apps, chat systems',
    animationType: 'info',
  },
  {
    code: 103,
    name: 'Early Hints',
    family: '1xx',
    tagline: 'Preload while I finish thinking',
    description:
      'Allows the server to send preliminary response headers while still preparing the final response. The browser can start preloading resources (CSS, JS, fonts) immediately, reducing perceived load time.',
    scenario:
      'While the server generates a dynamic HTML page, it already knows which CSS and JS files will be needed. It sends 103 with preload hints so the browser fetches assets in parallel.',
    requestExample: {
      method: 'GET',
      path: '/dashboard',
      headers: { Accept: 'text/html' },
    },
    responseExample: {
      headers: {
        Link: '</styles.css>; rel=preload; as=style, </app.js>; rel=preload; as=script',
      },
    },
    tips: [
      'Significantly improves Core Web Vitals (LCP)',
      'Supported by modern browsers and CDNs like Cloudflare',
      'The final 200 response follows after the server finishes processing',
    ],
    useCase: 'Performance optimization, CDN edge responses, SSR pages',
    animationType: 'info',
  },

  // ─── 2xx ───────────────────────────────────────────────────────────────────
  {
    code: 200,
    name: 'OK',
    family: '2xx',
    tagline: 'Everything went perfectly',
    description:
      'The most common success response. The request has succeeded. The meaning of the response depends on the HTTP method: GET returns the resource, POST returns the result of the action, PUT/PATCH returns the updated resource.',
    scenario:
      'A user fetches their profile data. The server finds the user, builds the JSON response, and returns it with a 200 OK status.',
    requestExample: {
      method: 'GET',
      path: '/api/users/42',
      headers: { Authorization: 'Bearer eyJhbGc...' },
    },
    responseExample: {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: 42, name: 'Jane Doe', email: 'jane@example.com', role: 'admin' }, null, 2),
    },
    tips: [
      'The universal "it worked" response',
      'For GET: includes the resource in the body',
      'For POST: may include the created resource or a confirmation',
    ],
    useCase: 'Fetching resources, successful form submissions, API responses',
    animationType: 'success',
  },
  {
    code: 201,
    name: 'Created',
    family: '2xx',
    tagline: 'Resource successfully created',
    description:
      'The request was fulfilled and a new resource was created. The Location header typically points to the URL of the newly created resource. Used in response to POST or PUT requests.',
    scenario:
      'A user registers an account. The API creates the user in the database and returns 201 with the new user\'s profile and a Location header pointing to their profile URL.',
    requestExample: {
      method: 'POST',
      path: '/api/users',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'John Doe', email: 'john@example.com', password: 'secret123' }, null, 2),
    },
    responseExample: {
      headers: {
        'Content-Type': 'application/json',
        Location: '/api/users/43',
      },
      body: JSON.stringify({ id: 43, name: 'John Doe', email: 'john@example.com', createdAt: '2026-07-07T10:00:00Z' }, null, 2),
    },
    tips: [
      'Always include a Location header pointing to the new resource',
      'Body should contain the newly created resource',
      'More specific than 200 — clearly communicates something was created',
    ],
    useCase: 'User registration, creating posts, adding items to a database',
    animationType: 'success',
  },
  {
    code: 204,
    name: 'No Content',
    family: '2xx',
    tagline: 'Done, but nothing to return',
    description:
      'The server successfully processed the request but is not returning any content. Common for DELETE operations or updates where no response body is needed.',
    scenario:
      'A user deletes a todo item. The server removes it from the database and confirms success with 204 — no body needed, the client just removes the item from the UI.',
    requestExample: {
      method: 'DELETE',
      path: '/api/todos/15',
      headers: { Authorization: 'Bearer eyJhbGc...' },
    },
    responseExample: {
      headers: { 'Cache-Control': 'no-cache' },
    },
    tips: [
      'The response MUST NOT include a message body',
      'Ideal for DELETE, PATCH, or PUT when no data needs to be returned',
      'The browser/client should not navigate away or update the document',
    ],
    useCase: 'Deleting resources, updating without needing a response body',
    animationType: 'success',
  },
  {
    code: 206,
    name: 'Partial Content',
    family: '2xx',
    tagline: 'Here\'s the chunk you asked for',
    description:
      'The server is delivering only part of the resource due to a Range header sent by the client. Used for resumable downloads and streaming video.',
    scenario:
      'A video player requests bytes 0–999999 of a movie file to start playback immediately while buffering the rest. The server returns just that chunk with 206.',
    requestExample: {
      method: 'GET',
      path: '/videos/movie.mp4',
      headers: { Range: 'bytes=0-999999' },
    },
    responseExample: {
      headers: {
        'Content-Range': 'bytes 0-999999/52428800',
        'Content-Length': '1000000',
        'Content-Type': 'video/mp4',
      },
    },
    tips: [
      'The Content-Range header specifies the range and total size',
      'Enables resumable downloads — if interrupted, continue from where you left off',
      'Streaming platforms use this for video scrubbing',
    ],
    useCase: 'Video streaming, resumable file downloads, chunked responses',
    animationType: 'success',
  },
  {
    code: 304,
    name: 'Not Modified',
    family: '3xx',
    tagline: 'You already have the latest version',
    description:
      'The resource has not been modified since the version specified in the request headers (If-Modified-Since or If-None-Match). The client should use its cached version.',
    scenario:
      'A browser has a CSS file cached from yesterday. It asks "has this changed since yesterday?". The server checks and replies 304 — save bandwidth, use your cache.',
    requestExample: {
      method: 'GET',
      path: '/static/styles.css',
      headers: {
        'If-None-Match': '"abc123"',
        'If-Modified-Since': 'Mon, 06 Jul 2026 12:00:00 GMT',
      },
    },
    responseExample: {
      headers: {
        ETag: '"abc123"',
        'Cache-Control': 'max-age=86400',
      },
    },
    tips: [
      'No response body is sent — this is the point, saving bandwidth',
      'Works with ETag or Last-Modified headers for cache validation',
      'Critical for web performance and reducing server load',
    ],
    useCase: 'Browser caching, CDN optimization, conditional requests',
    animationType: 'redirect',
  },
  {
    code: 301,
    name: 'Moved Permanently',
    family: '3xx',
    tagline: 'This page has moved forever',
    description:
      'The resource has been permanently moved to a new URL. Search engines update their indexes. Browsers cache this redirect and go directly to the new URL on future visits.',
    scenario:
      'A company migrates from HTTP to HTTPS. All old HTTP URLs return 301 redirecting to HTTPS. Google updates its index to point to the new secure URLs.',
    requestExample: {
      method: 'GET',
      path: 'http://example.com/old-page',
    },
    responseExample: {
      headers: {
        Location: 'https://example.com/new-page',
        'Cache-Control': 'max-age=31536000',
      },
    },
    tips: [
      'SEO-safe redirect — passes "link juice" to the new URL',
      'Browsers cache this permanently (until cache is cleared)',
      'Use for domain migrations, HTTPS upgrades, URL restructuring',
    ],
    useCase: 'Domain migrations, HTTP→HTTPS, URL restructuring, SEO redirects',
    animationType: 'redirect',
  },
  {
    code: 302,
    name: 'Found',
    family: '3xx',
    tagline: 'Temporarily over here',
    description:
      'The resource is temporarily located at a different URL. Unlike 301, this redirect is not cached by browsers. The original URL should be used for future requests.',
    scenario:
      'After a user logs in successfully, the server returns 302 redirecting them to their dashboard. This is a temporary post-login redirect, not a permanent move.',
    requestExample: {
      method: 'POST',
      path: '/login',
      body: JSON.stringify({ email: 'user@example.com', password: 'pass123' }, null, 2),
    },
    responseExample: {
      headers: {
        Location: '/dashboard',
        'Set-Cookie': 'session=abc123; HttpOnly; Secure',
      },
    },
    tips: [
      'NOT cached by browsers — clients re-request the original URL next time',
      'Commonly used in the Post/Redirect/Get (PRG) pattern',
      'Does not pass SEO authority unlike 301',
    ],
    useCase: 'Post-login redirects, PRG pattern, A/B testing, maintenance mode',
    animationType: 'redirect',
  },
  {
    code: 307,
    name: 'Temporary Redirect',
    family: '3xx',
    tagline: 'Same method, new temporary address',
    description:
      'Similar to 302, but guarantees the HTTP method is preserved. If a POST request gets a 307, the client sends a POST to the new URL (not a GET). Introduced to fix ambiguous 302 behavior.',
    scenario:
      'A payment API endpoint moved temporarily for maintenance. A POST to /pay returns 307 to /v2/pay — the client resends the POST with the same payment data.',
    requestExample: {
      method: 'POST',
      path: '/api/pay',
      body: JSON.stringify({ amount: 99.99, currency: 'USD' }, null, 2),
    },
    responseExample: {
      headers: { Location: '/api/v2/pay' },
    },
    tips: [
      'Method is preserved — POST stays POST, GET stays GET',
      '302 often incorrectly changed POST to GET in old browsers',
      '307 is the "correct" temporary redirect for non-GET methods',
    ],
    useCase: 'API versioning, temporary endpoint changes, microservice routing',
    animationType: 'redirect',
  },
  {
    code: 400,
    name: 'Bad Request',
    family: '4xx',
    tagline: 'Your request is malformed',
    description:
      'The server cannot process the request due to a client error — malformed syntax, invalid request message framing, or deceptive request routing. It\'s the client\'s fault.',
    scenario:
      'A client sends JSON with a missing required field. The server validates the payload, finds it invalid, and returns 400 with a description of what went wrong.',
    requestExample: {
      method: 'POST',
      path: '/api/orders',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: 'SKU-001' /* missing: quantity, userId */ }, null, 2),
    },
    responseExample: {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        error: 'ValidationError',
        message: 'Request body is missing required fields',
        details: [
          { field: 'quantity', message: 'quantity is required' },
          { field: 'userId', message: 'userId is required' },
        ],
      }, null, 2),
    },
    tips: [
      'Always include a descriptive error body explaining what\'s wrong',
      'Include field-level validation errors when possible',
      'Common causes: missing fields, wrong data types, invalid JSON',
    ],
    useCase: 'Form validation errors, malformed JSON, missing required fields',
    animationType: 'client-error',
  },
  {
    code: 401,
    name: 'Unauthorized',
    family: '4xx',
    tagline: 'Who are you? Please identify yourself',
    description:
      'The request requires authentication but the client hasn\'t provided valid credentials (or none at all). Despite the name "Unauthorized", it really means "Unauthenticated" — the client identity is unknown.',
    scenario:
      'A user tries to access their profile page without being logged in. The API returns 401 with a WWW-Authenticate header telling the client how to authenticate.',
    requestExample: {
      method: 'GET',
      path: '/api/profile',
      headers: { Accept: 'application/json' },
    },
    responseExample: {
      headers: {
        'WWW-Authenticate': 'Bearer realm="api"',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ error: 'Unauthorized', message: 'Authentication required. Please log in.' }, null, 2),
    },
    tips: [
      'Include WWW-Authenticate header to tell clients how to authenticate',
      'Different from 403 Forbidden — here, the client is not identified',
      'The client should re-request after authentication',
    ],
    useCase: 'Protected API endpoints, login-required pages, expired sessions',
    animationType: 'client-error',
  },
  {
    code: 403,
    name: 'Forbidden',
    family: '4xx',
    tagline: 'I know who you are, but you can\'t',
    description:
      'The client is authenticated but does not have permission to access the requested resource. Unlike 401, re-authenticating won\'t help — the server understood the request but refuses to authorize it.',
    scenario:
      'A regular user tries to access an admin panel. The server knows who they are (they\'re logged in) but they don\'t have admin role — access denied.',
    requestExample: {
      method: 'GET',
      path: '/admin/users',
      headers: { Authorization: 'Bearer user-token-123' },
    },
    responseExample: {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Forbidden', message: 'You do not have permission to access this resource. Admin role required.' }, null, 2),
    },
    tips: [
      'Client IS authenticated but lacks authorization',
      'Re-sending the request won\'t help — need a different account/role',
      'Sometimes servers return 404 instead to hide resource existence',
    ],
    useCase: 'Role-based access control, admin-only areas, private resources',
    animationType: 'client-error',
  },
  {
    code: 404,
    name: 'Not Found',
    family: '4xx',
    tagline: 'Nothing here, ever',
    description:
      'The server cannot find the requested resource. The URL does not correspond to anything on the server. Could be permanent (the resource never existed) or temporary (temporarily removed).',
    scenario:
      'A user clicks on a blog post that was deleted. The server looks for the post, doesn\'t find it, and returns 404. The client should display a helpful "not found" UI.',
    requestExample: {
      method: 'GET',
      path: '/api/posts/deleted-post-id',
      headers: { Accept: 'application/json' },
    },
    responseExample: {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'NotFound', message: 'The requested resource was not found.', path: '/api/posts/deleted-post-id' }, null, 2),
    },
    tips: [
      'The most universally recognized error code',
      'Include a helpful message and perhaps suggest alternatives',
      'Log these to detect broken links or invalid API calls',
    ],
    useCase: 'Deleted resources, typos in URLs, removed content',
    animationType: 'client-error',
  },
  {
    code: 405,
    name: 'Method Not Allowed',
    family: '4xx',
    tagline: 'Wrong method for this endpoint',
    description:
      'The HTTP method used is not allowed for the requested resource. The server must return an Allow header listing the supported methods.',
    scenario:
      'A client sends a DELETE request to an endpoint that only supports GET and POST. The server rejects it with 405 and lists which methods are actually allowed.',
    requestExample: {
      method: 'DELETE',
      path: '/api/config',
    },
    responseExample: {
      headers: {
        Allow: 'GET, POST',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ error: 'MethodNotAllowed', message: 'DELETE is not allowed. Supported methods: GET, POST', allowedMethods: ['GET', 'POST'] }, null, 2),
    },
    tips: [
      'Must include Allow header listing permitted methods',
      'Common mistake: sending PUT to a read-only endpoint',
      'Some REST APIs use this to enforce CRUD constraints',
    ],
    useCase: 'Read-only endpoints, enforcing REST conventions, API security',
    animationType: 'client-error',
  },
  {
    code: 422,
    name: 'Unprocessable Entity',
    family: '4xx',
    tagline: 'Valid syntax, invalid semantics',
    description:
      'The request is well-formed (valid JSON/XML) but contains semantic errors that prevent the server from processing it. The data is structurally correct but logically invalid.',
    scenario:
      'A user submits a form with valid JSON but an email that already exists in the database. The structure is fine but the business logic rejects it.',
    requestExample: {
      method: 'POST',
      path: '/api/register',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'existing@example.com', password: 'pass123', name: 'Test User' }, null, 2),
    },
    responseExample: {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'UnprocessableEntity', message: 'Validation failed', errors: [{ field: 'email', message: 'Email already in use' }] }, null, 2),
    },
    tips: [
      'Syntax is valid (unlike 400) but semantics are wrong',
      'Preferred by modern APIs over 400 for validation errors',
      'Always include field-level error details',
    ],
    useCase: 'Duplicate email registration, business rule violations, semantic validation',
    animationType: 'client-error',
  },
  {
    code: 429,
    name: 'Too Many Requests',
    family: '4xx',
    tagline: 'Slow down, you\'re being rate limited',
    description:
      'The user has sent too many requests in a given time window. Used to implement rate limiting and protect APIs from abuse. The response should include how long to wait before retrying.',
    scenario:
      'An API client makes 1000 requests per minute when the limit is 100. After the 100th request, the API responds with 429 and a Retry-After header.',
    requestExample: {
      method: 'GET',
      path: '/api/data',
      headers: { 'X-API-Key': 'key-123' },
    },
    responseExample: {
      headers: {
        'Retry-After': '60',
        'X-RateLimit-Limit': '100',
        'X-RateLimit-Remaining': '0',
        'X-RateLimit-Reset': '1720350660',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ error: 'TooManyRequests', message: 'Rate limit exceeded. Please wait 60 seconds before retrying.' }, null, 2),
    },
    tips: [
      'Include Retry-After header with seconds to wait',
      'Add X-RateLimit-* headers to show quotas proactively',
      'Implement exponential backoff in your client code',
    ],
    useCase: 'API rate limiting, DDoS protection, fair usage policies',
    animationType: 'client-error',
  },
  {
    code: 500,
    name: 'Internal Server Error',
    family: '5xx',
    tagline: 'Something broke on our end',
    description:
      'A generic server-side error indicating something went wrong that the server doesn\'t know how to handle more specifically. Usually caused by unhandled exceptions, bugs, or unexpected states.',
    scenario:
      'A database query throws an exception that wasn\'t caught. The global error handler catches it and returns 500. The client can retry — it\'s not their fault.',
    requestExample: {
      method: 'GET',
      path: '/api/report/2026-07',
      headers: { Authorization: 'Bearer token' },
    },
    responseExample: {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'InternalServerError', message: 'An unexpected error occurred. Our team has been notified.', requestId: 'req_a1b2c3d4' }, null, 2),
    },
    tips: [
      'Never expose stack traces or internal details to clients',
      'Log the full error server-side with a requestId for debugging',
      'Include a requestId so users can report issues accurately',
    ],
    useCase: 'Unhandled exceptions, database errors, unexpected server state',
    animationType: 'server-error',
  },
  {
    code: 502,
    name: 'Bad Gateway',
    family: '5xx',
    tagline: 'The upstream server returned garbage',
    description:
      'A server acting as a gateway or proxy received an invalid response from the upstream server. The proxy is working, but the backend it\'s talking to is not responding correctly.',
    scenario:
      'An Nginx reverse proxy receives a request but the Node.js backend app returns malformed HTTP. Nginx can\'t forward a valid response and returns 502.',
    requestExample: {
      method: 'GET',
      path: '/api/data',
    },
    responseExample: {
      headers: { 'Content-Type': 'text/html' },
      body: '<html><body><h1>502 Bad Gateway</h1><p>The upstream server returned an invalid response.</p></body></html>',
    },
    tips: [
      'Check the backend service logs — it\'s usually crashing or returning invalid HTTP',
      'Common during deployments when the new server hasn\'t started yet',
      'Different from 503: gateway received a response, just a bad one',
    ],
    useCase: 'Proxy configurations, load balancers, microservice failures',
    animationType: 'server-error',
  },
  {
    code: 503,
    name: 'Service Unavailable',
    family: '5xx',
    tagline: 'Down for maintenance or overloaded',
    description:
      'The server is temporarily unable to handle the request, usually due to maintenance or overload. Include a Retry-After header if the downtime is expected to be brief.',
    scenario:
      'The server is undergoing planned maintenance at 2 AM. All requests return 503 with a Retry-After header indicating when service will resume.',
    requestExample: {
      method: 'GET',
      path: '/app',
    },
    responseExample: {
      headers: {
        'Retry-After': '3600',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ error: 'ServiceUnavailable', message: 'The service is temporarily unavailable for scheduled maintenance. Please try again in 1 hour.', retryAfter: 3600 }, null, 2),
    },
    tips: [
      'Include Retry-After to tell clients when to retry',
      'Use for planned maintenance windows',
      'Correctly cacheable (unlike 500) — CDNs can cache the error page',
    ],
    useCase: 'Maintenance windows, server overload, circuit breaker pattern',
    animationType: 'server-error',
  },
  {
    code: 504,
    name: 'Gateway Timeout',
    family: '5xx',
    tagline: 'The upstream took too long',
    description:
      'A gateway or proxy did not receive a timely response from an upstream server. The gateway gave up waiting. The request may or may not have been processed by the backend.',
    scenario:
      'An API gateway waits up to 30 seconds for a microservice. The microservice is stuck on a slow database query. After 30 seconds, the gateway returns 504.',
    requestExample: {
      method: 'POST',
      path: '/api/generate-report',
      body: JSON.stringify({ year: 2026, type: 'annual' }, null, 2),
    },
    responseExample: {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'GatewayTimeout', message: 'The request timed out. The upstream service did not respond in time.', timeout: 30000 }, null, 2),
    },
    tips: [
      'Check upstream service performance and timeouts',
      'Consider async processing for long-running operations',
      'The operation may have been partially completed — design for idempotency',
    ],
    useCase: 'Slow microservices, heavy computations, network issues between services',
    animationType: 'server-error',
  },
  {
    code: 418,
    name: "I'm a Teapot",
    family: '4xx',
    tagline: 'A classic internet easter egg',
    description:
      'Any attempt to brew coffee with a teapot should result in the error code 418 I\'m a teapot. Defined in RFC 2324 as an April Fools\' joke in 1998, but now preserved as part of the HTTP spec.',
    scenario:
      'A developer adds a fun Easter egg to their API. When someone tries to brew coffee, the server proudly declares its identity as a teapot and refuses.',
    requestExample: {
      method: 'BREW',
      path: '/coffee',
      headers: { 'Content-Type': 'message/coffeepot' },
    },
    responseExample: {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: "I'm a teapot", message: "I refuse to brew coffee. I am a teapot.", body: 'short and stout' }, null, 2),
    },
    tips: [
      'Defined in RFC 2324 (Hyper Text Coffee Pot Control Protocol)',
      'Despite being a joke, it is part of the official HTTP spec',
      'Google uses this on their homepage as an Easter egg',
    ],
    useCase: 'Easter eggs, developer humor, fun API responses',
    animationType: 'client-error',
  },
]

export function getStatusByCode(code: number): HttpStatusCode | undefined {
  return HTTP_STATUS_CODES.find((s) => s.code === code)
}

export function getStatusesByFamily(family: StatusFamily): HttpStatusCode[] {
  return HTTP_STATUS_CODES.filter((s) => s.family === family)
}

export function getFamilyColor(family: StatusFamily): string {
  const map: Record<StatusFamily, string> = {
    '1xx': '#7c6af7',
    '2xx': '#22c55e',
    '3xx': '#f59e0b',
    '4xx': '#f97316',
    '5xx': '#ef4444',
  }
  return map[family]
}

export function getFamilyMeta(family: StatusFamily) {
  return STATUS_FAMILIES.find((f) => f.id === family)!
}
