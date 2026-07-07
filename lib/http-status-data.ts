import { type Lang } from './i18n'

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

export const FAMILY_TRANSLATIONS: Record<Lang, Record<StatusFamily, { label: string; description: string }>> = {
  en: {
    '1xx': { label: 'Informational', description: 'Request received, processing continues' },
    '2xx': { label: 'Success', description: 'Request was successfully received and processed' },
    '3xx': { label: 'Redirection', description: 'Further action needed to complete the request' },
    '4xx': { label: 'Client Error', description: 'The request contains bad syntax or cannot be fulfilled' },
    '5xx': { label: 'Server Error', description: 'The server failed to fulfill an apparently valid request' },
  },
  es: {
    '1xx': { label: 'Informativo', description: 'Petición recibida, el procesamiento continúa' },
    '2xx': { label: 'Éxito', description: 'La petición fue recibida y procesada con éxito' },
    '3xx': { label: 'Redirección', description: 'Se necesita una acción adicional para completar la petición' },
    '4xx': { label: 'Error del Cliente', description: 'La petición contiene una sintaxis incorrecta o no se puede cumplir' },
    '5xx': { label: 'Error del Servidor', description: 'El servidor falló al cumplir una petición aparentemente válida' },
  }
}

export const STATUS_TRANSLATIONS: Record<Lang, Record<number, Partial<HttpStatusCode>>> = {
  en: {},
  es: {
    100: {
      name: 'Continue',
      tagline: 'Sigue adelante, estoy listo',
      description: 'El servidor ha recibido las cabeceras de la petición y el cliente debe proceder a enviar el cuerpo de la petición. Se utiliza cuando los clientes envían una cabecera "Expect: 100-continue" para comprobar si el servidor aceptará la petición antes de enviar una carga útil grande.',
      scenario: 'Un cliente quiere subir un archivo de 50 MB. Antes de enviar todos esos datos, envía primero las cabeceras y pregunta "¿estás listo?". El servidor responde 100 Continue indicando "sí, envíalo".',
      useCase: 'Subidas de archivos grandes, comprobación de la capacidad del servidor antes de la transmisión',
      tips: [
        'Solo se utiliza con HTTP/1.1 y la cabecera Expect',
        'Evita desperdiciar ancho de banda enviando un cuerpo grande a un servidor que lo rechazaría',
        'Después de recibir el 100, el cliente envía el cuerpo real',
      ]
    },
    101: {
      name: 'Switching Protocols',
      tagline: 'Actualizando la conexión',
      description: 'El servidor está cambiando de protocolo según lo solicitado por el cliente a través de la cabecera Upgrade. Se utiliza comúnmente para actualizar una conexión HTTP a WebSocket para una comunicación bidireccional en tiempo real.',
      scenario: 'Una aplicación de chat necesita mensajería en tiempo real. El cliente solicita una actualización de HTTP a WebSocket. El servidor confirma con un 101 y comienza la conexión persistente.',
      useCase: 'Conexiones WebSocket, aplicaciones en tiempo real, sistemas de chat',
      tips: [
        'El caso de uso más común es la actualización de HTTP a WebSocket',
        'Después de esta respuesta, el protocolo HTTP ya no se utiliza',
        'La conexión se convierte en un canal WebSocket dúplex completo',
      ]
    },
    103: {
      name: 'Early Hints',
      tagline: 'Precarga mientras termino de pensar',
      description: 'Permite al servidor enviar cabeceras de respuesta preliminares mientras aún prepara la respuesta final. El navegador puede empezar a precargar recursos (CSS, JS, fuentes) de inmediato, reduciendo el tiempo de carga percibido.',
      scenario: 'Mientras el servidor genera una página HTML dinámica, ya sabe qué archivos CSS y JS serán necesarios. Envía un 103 con indicaciones de precarga para que el navegador obtenga los recursos en paralelo.',
      useCase: 'Optimización del rendimiento, respuestas de borde de CDN, páginas SSR',
      tips: [
        'Mejora significativamente las métricas Core Web Vitals (LCP)',
        'Soportado por navegadores modernos y CDNs como Cloudflare',
        'La respuesta final 200 sigue después de que el servidor termina de procesar',
      ]
    },
    200: {
      name: 'OK',
      tagline: 'Todo salió perfectamente',
      description: 'La respuesta de éxito más común. La petición ha tenido éxito. El significado de la respuesta depende del método HTTP: GET devuelve el recurso, POST devuelve el resultado de la acción, PUT/PATCH devuelve el recurso actualizado.',
      scenario: 'Un usuario solicita los datos de su perfil. El servidor encuentra al usuario, construye la respuesta JSON y la devuelve con un estado 200 OK.',
      useCase: 'Obtención de recursos, envíos de formularios exitosos, respuestas de API',
      tips: [
        'La respuesta universal de "funcionó"',
        'Para GET: incluye el recurso en el cuerpo',
        'Para POST: puede incluir el recurso creado o una confirmación',
      ]
    },
    201: {
      name: 'Created',
      tagline: 'Recurso creado con éxito',
      description: 'La petición se ha cumplido y se ha creado un nuevo recurso. La cabecera Location suele apuntar a la URL del nuevo recurso creado. Se utiliza en respuesta a peticiones POST o PUT.',
      scenario: 'Un usuario registra una cuenta. La API crea el usuario en la base de datos y devuelve 201 con el perfil del nuevo usuario y una cabecera Location que apunta a su URL de perfil.',
      useCase: 'Registro de usuarios, creación de publicaciones, adición de elementos a una base de datos',
      tips: [
        'Siempre incluye una cabecera Location que apunte al nuevo recurso',
        'El cuerpo debe contener el recurso recién creado',
        'Más específico que 200 — comunica claramente que algo fue creado',
      ]
    },
    204: {
      name: 'No Content',
      tagline: 'Hecho, pero sin nada que devolver',
      description: 'El servidor procesó con éxito la petición pero no devuelve ningún contenido. Es común para operaciones DELETE o actualizaciones donde no se necesita un cuerpo de respuesta.',
      scenario: 'Un usuario elimina una tarea de su lista. El servidor la elimina de la base de datos y confirma el éxito con un 204 — no se necesita cuerpo, el cliente simplemente elimina el elemento de la interfaz de usuario.',
      useCase: 'Eliminación de recursos, actualización sin necesidad de un cuerpo de respuesta',
      tips: [
        'La respuesta NO DEBE incluir un cuerpo de mensaje',
        'Ideal para DELETE, PATCH o PUT cuando no es necesario devolver datos',
        'El navegador/cliente no debe navegar fuera o actualizar el documento',
      ]
    },
    206: {
      name: 'Partial Content',
      tagline: 'Aquí está la parte que solicitaste',
      description: 'El servidor está entregando solo una parte del recurso debido a una cabecera Range enviada por el cliente. Se utiliza para descargas reanudables y streaming de video.',
      scenario: 'Un reproductor de video solicita los bytes 0-999999 de un archivo de película para iniciar la reproducción de inmediato mientras almacena en búfer el resto. El servidor devuelve solo esa parte con un 206.',
      useCase: 'Streaming de video, descargas de archivos reanudables, respuestas por partes',
      tips: [
        'La cabecera Content-Range especifica el rango y el tamaño total',
        'Permite descargas reanudables — si se interrumpe, continúa desde donde lo dejaste',
        'Las plataformas de streaming utilizan esto para el avance y retroceso de video',
      ]
    },
    301: {
      name: 'Moved Permanently',
      tagline: 'Esta página se ha movido para siempre',
      description: 'El recurso se ha movido permanentemente a una nueva URL. Los motores de búsqueda actualizan sus índices. Los navegadores almacenan en caché esta redirección e irán directamente a la nueva URL en visitas futuras.',
      scenario: 'Una empresa migra de HTTP a HTTPS. Todas las URLs antiguas de HTTP devuelven un 301 redirigiendo a HTTPS. Google actualiza su índice para apuntar a las nuevas URLs seguras.',
      useCase: 'Migraciones de dominio, HTTP a HTTPS, reestructuración de URLs, redirecciones SEO',
      tips: [
        'Redirección segura para SEO — pasa la "autoridad" a la nueva URL',
        'Los navegadores almacenan esto en caché permanentemente (hasta que se borre la caché)',
        'Se utiliza para migraciones de dominio, actualizaciones a HTTPS y reestructuraciones de URL',
      ]
    },
    302: {
      name: 'Found',
      tagline: 'Temporalmente por aquí',
      description: 'El recurso se encuentra temporalmente en una URL diferente. A diferencia de un 301, esta redirección no es almacenada en caché por los navegadores. La URL original debe utilizarse para futuras peticiones.',
      scenario: 'Después de que un usuario inicia sesión con éxito, el servidor devuelve un 302 redirigiéndolo a su panel de control. Esta es una redirección temporal después del inicio de sesión, no un movimiento permanente.',
      useCase: 'Redirecciones después del inicio de sesión, patrón PRG, pruebas A/B, modo de mantenimiento',
      tips: [
        'NO es almacenado en caché por los navegadores — los clientes vuelven a solicitar la URL original la próxima vez',
        'Comúnmente utilizado en el patrón Post/Redirect/Get (PRG)',
        'No transfiere la autoridad SEO a diferencia del 301',
      ]
    },
    304: {
      name: 'Not Modified',
      tagline: 'Ya tienes la última versión',
      description: 'El recurso no ha sido modificado desde la versión especificada en las cabeceras de la petición (If-Modified-Since o If-None-Match). El cliente debe utilizar su versión almacenada en caché.',
      scenario: 'Un navegador tiene un archivo CSS en caché desde ayer. Pregunta "¿ha cambiado esto desde ayer?". El servidor comprueba y responde 304 — ahorra ancho de banda, usa tu caché.',
      useCase: 'Caché del navegador, optimización de CDN, peticiones condicionales',
      tips: [
        'No se envía cuerpo de respuesta — ese es el punto, ahorrar ancho de banda',
        'Funciona con las cabeceras ETag o Last-Modified para la validación de caché',
        'Crítico para el rendimiento web y para reducir la carga del servidor',
      ]
    },
    307: {
      name: 'Temporary Redirect',
      tagline: 'Mismo método, nueva dirección temporal',
      description: 'Similar a 302, pero garantiza que el método HTTP se conserve. Si una petición POST recibe un 307, el cliente envía un POST a la nueva URL (not a GET). Introducido para solucionar el comportamiento ambiguo de 302.',
      scenario: 'Un endpoint de la API de pagos se movió temporalmente por mantenimiento. Un POST a /pay devuelve 307 a /v2/pay — el cliente vuelve a enviar el POST con los mismos datos de pago.',
      useCase: 'Versiones de API, cambios temporales de endpoints, enrutamiento de microservicios',
      tips: [
        'Se conserva el método — POST sigue siendo POST, GET sigue siendo GET',
        'El 302 a menudo cambiaba incorrectamente POST a GET en navegadores antiguos',
        '307 es la redirección temporal "correcta" para métodos que no son GET',
      ]
    },
    400: {
      name: 'Bad Request',
      tagline: 'Tu petición está mal formada',
      description: 'El servidor no puede procesar la petición debido a un error del cliente (por ejemplo, sintaxis mal formada, encuadre de mensaje de petición no válido o enrutamiento de petición engañoso). Es culpa del cliente.',
      scenario: 'Un cliente envía un JSON al que le falta un campo requerido. El servidor valida la carga útil, la encuentra no válida y devuelve un 400 con una descripción de lo que salió mal.',
      useCase: 'Errores de validación de formularios, JSON mal formado, campos requeridos faltantes',
      tips: [
        'Siempre incluye un cuerpo de error descriptivo que explique qué está mal',
        'Incluye errores de validación a nivel de campo cuando sea posible',
        'Causas comunes: campos faltantes, tipos de datos incorrectos, JSON inválido',
      ]
    },
    401: {
      name: 'Unauthorized',
      tagline: '¿Quién eres? Por favor identifícate',
      description: 'La petición requiere autenticación pero el cliente no ha proporcionado credenciales válidas (o no ha proporcionado ninguna). A pesar del nombre "Unauthorized" (No Autorizado), realmente significa "Unauthenticated" (No Autenticado) — la identidad del cliente es desconocida.',
      scenario: 'Un usuario intenta acceder a su página de perfil sin haber iniciado sesión. La API devuelve 401 con una cabecera WWW-Authenticate que le indica al cliente cómo autenticarse.',
      useCase: 'Endpoints de API protegidos, páginas que requieren inicio de sesión, sesiones expiradas',
      tips: [
        'Incluye la cabecera WWW-Authenticate para indicar a los clientes cómo autenticarse',
        'Diferente de 403 Forbidden — aquí, el cliente no está identificado',
        'El cliente debe volver a realizar la petición después de autenticarse',
      ]
    },
    403: {
      name: 'Forbidden',
      tagline: 'Sé quién eres, pero no tienes permiso',
      description: 'El cliente está autenticado pero no tiene permiso para acceder al recurso solicitado. A diferencia de un 401, volver a autenticarse no servirá de nada — el servidor entendió la petición pero se niega a autorizarla.',
      scenario: 'Un usuario normal intenta acceder a un panel de administración. El servidor sabe quién es (ha iniciado sesión) pero no tiene el rol de administrador — acceso denegado.',
      useCase: 'Control de acceso basado en roles, áreas exclusivas de administración, recursos privados',
      tips: [
        'El cliente SÍ está autenticado pero carece de autorización',
        'Volver a enviar la petición no servirá — se necesita una cuenta/rol diferente',
        'A veces los servidores devuelven 404 para ocultar la existencia del recurso',
      ]
    },
    404: {
      name: 'Not Found',
      tagline: 'No hay nada aquí, nunca lo hubo',
      description: 'El servidor no puede encontrar el recurso solicitado. La URL no corresponde a nada en el servidor. Puede ser permanente (el recurso nunca existió) o temporal (se eliminó temporalmente).',
      scenario: 'Un usuario hace clic en una publicación de blog que fue eliminada. El servidor busca la publicación, no la encuentra y devuelve un 404. El cliente debe mostrar una interfaz de usuario útil de "no encontrado".',
      useCase: 'Recursos eliminados, errores tipográficos en las URLs, contenido retirado',
      tips: [
        'El código de error más universalmente reconocido',
        'Incluye un mensaje útil y quizás sugiere alternativas',
        'Registra estos errores para detectar enlaces rotos o llamadas a la API inválidas',
      ]
    },
    405: {
      name: 'Method Not Allowed',
      tagline: 'Método incorrecto para este endpoint',
      description: 'El método HTTP utilizado no está permitido para el recurso solicitado. El servidor debe devolver una cabecera Allow que enumere los métodos admitidos.',
      scenario: 'Un cliente envía una petición DELETE a un endpoint que solo admite GET y POST. El servidor la rechaza con un 405 e indica qué métodos están realmente permitidos.',
      useCase: 'Endpoints de solo lectura, cumplimiento de convenciones REST, seguridad de APIs',
      tips: [
        'Debe incluir la cabecera Allow con los métodos permitidos',
        'Error común: enviar PUT a un endpoint de solo lectura',
        'Algunas APIs REST usan esto para imponer restricciones de CRUD',
      ]
    },
    418: {
      name: "I'm a Teapot",
      tagline: 'Un clásico huevo de pascua de internet',
      description: 'Cualquier intento de preparar café con una tetera debería dar como resultado el código de error 418 Soy una tetera. Definido en la RFC 2324 como una broma del Día de los Inocentes de abril de 1998, pero preservado como parte de la especificación HTTP.',
      scenario: 'Un desarrollador agrega un divertido huevo de pascua a su API. Cuando alguien intenta preparar café, el servidor declara con orgullo su identidad como una tetera y se niega.',
      useCase: 'Huevos de pascua, humor de desarrolladores, respuestas divertidas de API',
      tips: [
        'Definido en la RFC 2324 (Hyper Text Coffee Pot Control Protocol)',
        'A pesar de ser una broma, forma parte de la especificación oficial de HTTP',
        'Google utiliza esto en su página de inicio como un huevo de pascua',
      ]
    },
    422: {
      name: 'Unprocessable Entity',
      tagline: 'Sintaxis válida, semántica inválida',
      description: 'La petición está bien formada (JSON/XML válido) pero contiene errores semánticos que impiden al servidor procesarla. Los datos son estructuralmente correctos pero lógicamente inválidos.',
      scenario: 'Un usuario envía un formulario con un JSON válido pero con un correo electrónico que ya existe en la base de datos. La estructura es correcta pero la lógica de negocio la rechaza.',
      useCase: 'Registro de correo electrónico duplicado, violaciones de reglas de negocio, validación semántica',
      tips: [
        'La sintaxis es válida (a diferencia del 400) pero la semántica es incorrecta',
        'Preferido por las APIs modernas sobre el 400 para errores de validación',
        'Siempre incluye detalles de error a nivel de campo',
      ]
    },
    429: {
      name: 'Too Many Requests',
      tagline: 'Desacelera, estás siendo limitado',
      description: 'El usuario ha enviado demasiadas peticiones en un período de tiempo determinado. Se utiliza para implementar límites de velocidad y proteger las APIs de abusos. La respuesta debe incluir cuánto tiempo esperar antes de reintentar.',
      scenario: 'Un cliente de API realiza 1000 peticiones por minuto cuando el límite es de 100. Después de la petición 100, la API responde con un 429 y una cabecera Retry-After.',
      useCase: 'Limitación de velocidad de API, protección contra DDoS, políticas de uso justo',
      tips: [
        'Incluye la cabecera Retry-After con los segundos a esperar',
        'Añade cabeceras X-RateLimit-* para mostrar las cuotas de forma proactiva',
        'Implementa un retroceso exponencial (exponential backoff) en el código de tu cliente',
      ]
    },
    500: {
      name: 'Internal Server Error',
      tagline: 'Algo se rompió por nuestro lado',
      description: 'Un error genérico en el servidor que indica que algo salió mal y el servidor no sabe cómo manejarlo de manera más específica. Suele ser causado por excepciones no controladas, fallos del sistema o estados inesperados.',
      scenario: 'Una consulta a la base de datos lanza una excepción que no fue capturada. El manejador de errores global la captura y devuelve un 500. El cliente puede reintentar — no es su culpa.',
      useCase: 'Excepciones no manejadas, errores de base de datos, estado inesperado del servidor',
      tips: [
        'Nunca expongas trazas de pila (stack traces) o detalles internos a los clientes',
        'Registra el error completo en el servidor con un requestId para depuración',
        'Incluye un requestId para que los usuarios puedan reportar problemas con precisión',
      ]
    },
    502: {
      name: 'Bad Gateway',
      tagline: 'El servidor ascendente devolvió basura',
      description: 'Un servidor que actúa como puerta de enlace o proxy recibió una respuesta no válida del servidor ascendente. El proxy funciona, pero el backend con el que se comunica no responde correctamente.',
      scenario: 'Un proxy inverso Nginx recibe una petición pero la aplicación backend Node.js devuelve un HTTP mal formado. Nginx no puede reenviar una respuesta válida y devuelve un 502.',
      useCase: 'Configuraciones de proxy, balanceadores de carga, fallos de microservicios',
      tips: [
        'Revisa los logs del servicio backend — normalmente se está cayendo o devolviendo HTTP inválido',
        'Común durante despliegues cuando el nuevo servidor aún no ha arrancado',
        'Diferente de 503: el proxy sí recibió una respuesta, pero fue mala',
      ]
    },
    503: {
      name: 'Service Unavailable',
      tagline: 'Fuera de servicio por mantenimiento o sobrecarga',
      description: 'El servidor no puede manejar la petición temporalmente, generalmente debido a mantenimiento o sobrecarga. Incluye una cabecera Retry-After si se espera que el tiempo de inactividad sea breve.',
      scenario: 'El servidor está en mantenimiento programado a las 2 AM. Todas las peticiones devuelven 503 con una cabecera Retry-After que indica cuándo se reanudará el servicio.',
      useCase: 'Ventanas de mantenimiento, sobrecarga del servidor, patrón de interruptor (circuit breaker)',
      tips: [
        'Incluye Retry-After para indicar a los clientes cuándo reintentar',
        'Utilízalo para ventanas de mantenimiento programadas',
        'Almacenable en caché correctamente (a diferencia de 500) — las CDNs pueden almacenar la página de error',
      ]
    },
    504: {
      name: 'Gateway Timeout',
      tagline: 'El servidor ascendente tardó demasiado',
      description: 'Una pasarela o proxy no recibió una respuesta a tiempo de un servidor ascendente. El proxy dejó de esperar. La petición puede o no haber sido procesada por el backend.',
      scenario: 'Una puerta de enlace de API espera hasta 30 segundos a un microservicio. El microservicio está atascado en una consulta lenta de base de datos. Después de 30 segundos, la puerta de enlace devuelve un 504.',
      useCase: 'Microservicios lentos, cálculos pesados, problemas de red entre servicios',
      tips: [
        'Verifica el rendimiento del servicio ascendente y los tiempos de espera (timeouts)',
        'Considera el procesamiento asíncrono para operaciones de larga duración',
        'La operación puede haberse completado parcialmente — diseña pensando en la idempotencia',
      ]
    }
  }
}

export function getLocalizedStatus(status: HttpStatusCode, lang: Lang): HttpStatusCode {
  const translation = STATUS_TRANSLATIONS[lang]?.[status.code]
  if (!translation) return status
  return {
    ...status,
    ...translation,
  } as HttpStatusCode
}

export function getLocalizedFamily(family: StatusFamily_, lang: Lang): StatusFamily_ {
  const translation = FAMILY_TRANSLATIONS[lang]?.[family.id]
  if (!translation) return family
  return {
    ...family,
    ...translation,
  }
}

