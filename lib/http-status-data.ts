import { type Lang } from './i18n'
import { IDEMPOTENT_HTTP_METHODS, type AllowedHttpMethod } from './constants'

export type StatusFamily = '1xx' | '2xx' | '3xx' | '4xx' | '5xx'

export interface HttpStatusCode {
  code: number
  name: string
  family: StatusFamily
  /** Request methods that commonly produce this status */
  methods: readonly AllowedHttpMethod[]
  /** Heuristically cacheable, i.e. without explicit freshness headers (RFC 9110 §15.1) */
  cacheable: boolean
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
    count: 4,
  },
  {
    id: '2xx',
    label: 'Success',
    description: 'Request was successfully received and processed',
    color: 'text-[#22c55e]',
    bgColor: 'bg-[#22c55e]/10',
    borderColor: 'border-[#22c55e]/30',
    count: 10,
  },
  {
    id: '3xx',
    label: 'Redirection',
    description: 'Further action needed to complete the request',
    color: 'text-[#f59e0b]',
    bgColor: 'bg-[#f59e0b]/10',
    borderColor: 'border-[#f59e0b]/30',
    count: 8,
  },
  {
    id: '4xx',
    label: 'Client Error',
    description: 'The request contains bad syntax or cannot be fulfilled',
    color: 'text-[#f97316]',
    bgColor: 'bg-[#f97316]/10',
    borderColor: 'border-[#f97316]/30',
    count: 29,
  },
  {
    id: '5xx',
    label: 'Server Error',
    description: 'The server failed to fulfill an apparently valid request',
    color: 'text-[#ef4444]',
    bgColor: 'bg-[#ef4444]/10',
    borderColor: 'border-[#ef4444]/30',
    count: 11,
  },
]

const SAFE_READ_METHODS = ['GET', 'HEAD'] as const
const BODY_METHODS = ['POST', 'PUT', 'PATCH'] as const
const WRITE_METHODS = [...BODY_METHODS, 'DELETE'] as const
const COMMON_METHODS = [...SAFE_READ_METHODS, ...WRITE_METHODS] as const

export const HTTP_STATUS_CODES: HttpStatusCode[] = [
  // ─── 1xx ───────────────────────────────────────────────────────────────────
  {
    code: 100,
    name: 'Continue',
    family: '1xx',
    methods: BODY_METHODS,
    cacheable: false,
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
    methods: ['GET'],
    cacheable: false,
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
    code: 102,
    name: 'Processing',
    family: '1xx',
    methods: ['POST', 'PROPFIND', 'COPY'],
    cacheable: false,
    tagline: 'Working on it, please wait',
    description:
      'An interim response used to inform the client that the server has accepted the complete request, but has not yet completed it and no schema is available yet.',
    scenario:
      'A client requests a complex, long-running operation like a database cleanup. The server sends 102 to prevent the client from timing out while it works.',
    requestExample: {
      method: 'POST',
      path: '/api/cleanup',
    },
    responseExample: {
      headers: { 'HTTP/1.1': '102 Processing' },
    },
    tips: [
      'Used primarily in WebDAV (Web Distributed Authoring and Versioning)',
      'Prevents client connection timeouts during long operations',
      'A final response will be sent once the processing is complete',
    ],
    useCase: 'Long-running operations, server processing status',
    animationType: 'info',
  },
  {
    code: 103,
    name: 'Early Hints',
    family: '1xx',
    methods: ['GET'],
    cacheable: false,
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
    methods: COMMON_METHODS,
    cacheable: true,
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
    methods: ['POST', 'PUT'],
    cacheable: false,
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
    code: 202,
    name: 'Accepted',
    family: '2xx',
    methods: WRITE_METHODS,
    cacheable: false,
    tagline: 'Request received, processing later',
    description:
      'The request has been accepted for processing, but the processing has not been completed. The request might or might not eventually be acted upon, as it may be disallowed when processing actually takes place.',
    scenario:
      'A user requests a report generation that takes 10 minutes. The server responds 202 Accepted with a link to check the status, then runs the job in the background.',
    requestExample: {
      method: 'POST',
      path: '/api/reports/generate',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'yearly-summary' }, null, 2),
    },
    responseExample: {
      headers: {
        'Content-Type': 'application/json',
        Location: '/api/reports/status/9876',
      },
      body: JSON.stringify({ status: 'queued', jobId: 9876 }, null, 2),
    },
    tips: [
      'Perfect for asynchronous/background tasks',
      'Always return a status endpoint or job ID in the response',
      'Prevents blocking the client for long-running operations',
    ],
    useCase: 'Asynchronous tasks, batch job processing, report generation',
    animationType: 'success',
  },
  {
    code: 203,
    name: 'Non-Authoritative Information',
    family: '2xx',
    methods: SAFE_READ_METHODS,
    cacheable: true,
    tagline: 'Modified by a proxy',
    description:
      'The server successfully processed the request, but is returning information that may be from another source (like a proxy or cache) rather than directly from the origin server.',
    scenario:
      'A proxy intercepts a GET request for configuration data, modifies a header to add geolocation metadata, and forwards the response with a 203 status.',
    requestExample: {
      method: 'GET',
      path: '/api/config',
    },
    responseExample: {
      headers: {
        'Content-Type': 'application/json',
        Warning: '114 - "Revalidated with proxy"',
      },
      body: JSON.stringify({ version: '1.2.0', cached: true }, null, 2),
    },
    tips: [
      'Indicates the response payload was modified by a transforming proxy',
      'Rarely used in direct client-server REST APIs',
      'Useful for caching proxies to signal modified metadata',
    ],
    useCase: 'Proxy caches, gateway intermediaries, headers modification',
    animationType: 'success',
  },
  {
    code: 204,
    name: 'No Content',
    family: '2xx',
    methods: ['PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    cacheable: true,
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
    code: 205,
    name: 'Reset Content',
    family: '2xx',
    methods: ['POST'],
    cacheable: false,
    tagline: 'Clear the form now',
    description:
      'The server successfully processed the request and requires that the requester reset the document view (e.g., clear a form) that caused the request to be sent.',
    scenario:
      'A user submits a feedback form. The server saves the feedback and returns 205, signaling the browser to clear all input fields so the user can enter another submission.',
    requestExample: {
      method: 'POST',
      path: '/api/feedback',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Great site!' }, null, 2),
    },
    responseExample: {
      headers: { 'Cache-Control': 'no-cache' },
    },
    tips: [
      'Tells the client/browser to reset the form inputs',
      'No response body should be returned',
      'Similar to 204 but explicitly demands a UI state reset',
    ],
    useCase: 'Data entry forms, resetting state machine UIs',
    animationType: 'success',
  },
  {
    code: 206,
    name: 'Partial Content',
    family: '2xx',
    methods: ['GET'],
    cacheable: true,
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
    code: 207,
    name: 'Multi-Status',
    family: '2xx',
    methods: ['PROPFIND', 'PROPPATCH', 'COPY'],
    cacheable: false,
    tagline: 'Multiple operations, multiple statuses',
    description:
      'Provides status for multiple independent operations in a single XML/JSON payload. Usually used in WebDAV where one request performs multiple operations (like deleting or moving multiple files).',
    scenario:
      'A WebDAV client sends PROPFIND on a folder to list properties of three files. The server returns 207 Multi-Status: two resources report 200 OK and one reports 404 Not Found.',
    requestExample: {
      method: 'PROPFIND',
      path: '/files/documents',
      headers: { Depth: '1' },
    },
    responseExample: {
      headers: { 'Content-Type': 'application/xml' },
      body: '<multistatus xmlns="DAV:">\n  <response>\n    <href>/files/doc1.txt</href>\n    <status>HTTP/1.1 200 OK</status>\n  </response>\n  <response>\n    <href>/files/doc2.txt</href>\n    <status>HTTP/1.1 404 Not Found</status>\n  </response>\n</multistatus>',
    },
    tips: [
      'Commonly used in WebDAV architectures',
      'The body contains individual status codes for each resource operated on',
      'Helps avoid sending multiple individual HTTP requests',
    ],
    useCase: 'Batch file operations, WebDAV protocols, multi-resource actions',
    animationType: 'success',
  },
  {
    code: 208,
    name: 'Already Reported',
    family: '2xx',
    methods: ['PROPFIND'],
    cacheable: false,
    tagline: 'Avoid repeating duplicate info',
    description:
      'Used inside a 207 Multi-Status response to avoid repeatedly listing the status of members of a binding or collection that have already been listed in an earlier part of the response.',
    scenario:
      'A client requests properties of a folder hierarchy containing circular symlinks. The server lists the directory once, and for the circular reference, returns 208 Already Reported.',
    requestExample: {
      method: 'PROPFIND',
      path: '/files/nested',
    },
    responseExample: {
      headers: { 'Content-Type': 'application/xml' },
      body: '<multistatus xmlns="DAV:">\n  <!-- ...previous response element... -->\n  <response>\n    <href>/files/nested/link-back</href>\n    <status>HTTP/1.1 208 Already Reported</status>\n  </response>\n</multistatus>',
    },
    tips: [
      'Saves bandwidth by avoiding duplicate XML elements in nested listings',
      'Defined by WebDAV binding extensions (RFC 5842)',
      'Rarely seen outside WebDAV systems',
    ],
    useCase: 'Recursive collections, WebDAV directory listings, avoiding circular reference loops',
    animationType: 'success',
  },
  {
    code: 226,
    name: 'IM Used',
    family: '2xx',
    methods: ['GET'],
    cacheable: false,
    tagline: 'Delta encoding successful',
    description:
      'The server has completed a GET request for the resource, and the response is a representation of the result of one or more instance-manipulations (deltas) applied to the current state.',
    scenario:
      'A client requests updates for a document since version 5. The server calculates the differences (deltas) and returns only the changes with status 226 IM Used (Instance Manipulations Used).',
    requestExample: {
      method: 'GET',
      path: '/api/document',
      headers: {
        A_IM: 'diffe',
        'If-None-Match': '"version-5"',
      },
    },
    responseExample: {
      headers: {
        'Content-Type': 'application/im-diff',
        IM: 'diffe',
      },
      body: '@@ -1,5 +1,6 @@\n-Hello World\n+Hello Beautiful World',
    },
    tips: [
      'Requires Delta encoding support in HTTP',
      'The client sends the A-IM header to indicate accepted manipulation algorithms',
      'Saves bandwidth by sending only modifications',
    ],
    useCase: 'Delta sync, Git-like diff sync over HTTP, high-efficiency data updates',
    animationType: 'success',
  },

  // ─── 3xx ───────────────────────────────────────────────────────────────────
  {
    code: 300,
    name: 'Multiple Choices',
    family: '3xx',
    methods: SAFE_READ_METHODS,
    cacheable: true,
    tagline: 'Choose one of the options',
    description:
      'Indicates multiple options for the resource from which the client may select. For example, it can be used to present different format options for video, list different language translations, or suggest word alternatives.',
    scenario:
      'A client requests a video file. The server has it in .mp4, .mkv, and .webm formats. It returns 300 Multiple Choices with a list of URLs for each format.',
    requestExample: {
      method: 'GET',
      path: '/media/video',
    },
    responseExample: {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        choices: [
          { format: 'mp4', url: '/media/video.mp4' },
          { format: 'webm', url: '/media/video.webm' }
        ]
      }, null, 2),
    },
    tips: [
      'Very rarely implemented automatically by browsers; usually requires custom frontend logic',
      'Can be used for content negotiation (formats, languages)',
      'Specify the options clearly in the response body',
    ],
    useCase: 'Content negotiation, multiple formats, multi-language entry pages',
    animationType: 'redirect',
  },
  {
    code: 301,
    name: 'Moved Permanently',
    family: '3xx',
    methods: SAFE_READ_METHODS,
    cacheable: true,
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
    methods: ['GET', 'HEAD', 'POST'],
    cacheable: false,
    tagline: 'Temporarily over here',
    description:
      'The resource is temporarily located at a different URL. Unlike 301, this redirect is not cached by browsers. The original URL should be used for future requests.',
    scenario:
      'After a user logs in successfully, the server returns 302 redirecting them to their dashboard. This is a temporary post-login redirect, not a permanent move.',
    requestExample: {
      method: 'POST',
      path: '/login',
      headers: { 'Content-Type': 'application/json' },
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
    code: 303,
    name: 'See Other',
    family: '3xx',
    methods: ['POST', 'PUT', 'DELETE'],
    cacheable: false,
    tagline: 'Redirecting to a GET endpoint',
    description:
      'The response to the request can be found under another URI and should be retrieved using a GET method. Used to redirect after a POST request so that reloading doesn\'t resubmit the form.',
    scenario:
      'A user submits a form to purchase an item. The server processes the POST, saves the transaction, and returns 303 pointing to /receipt. The browser performs a GET request to display the receipt.',
    requestExample: {
      method: 'POST',
      path: '/checkout',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cartId: 101 }, null, 2),
    },
    responseExample: {
      headers: { Location: '/receipt/101' },
    },
    tips: [
      'Crucial part of the Post/Redirect/Get (PRG) pattern',
      'Forces the subsequent request to be GET, even if the triggering request was POST',
      'Prevents double-submission of forms when users click refresh',
    ],
    useCase: 'Form submission redirects, database-altering actions, checkout flows',
    animationType: 'redirect',
  },
  {
    code: 304,
    name: 'Not Modified',
    family: '3xx',
    methods: SAFE_READ_METHODS,
    cacheable: false,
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
    code: 305,
    name: 'Use Proxy',
    family: '3xx',
    methods: ['GET'],
    cacheable: false,
    tagline: 'Access via the specified proxy',
    description:
      'The requested resource must be accessed through the proxy given by the Location field. Deprecated due to security concerns regarding in-browser proxy configuration.',
    scenario:
      'A legacy client attempts to access a restricted corporate network directly. The server returns 305 with the corporate proxy URL in the Location header.',
    requestExample: {
      method: 'GET',
      path: '/secure-data',
    },
    responseExample: {
      headers: { Location: 'http://proxy.corp.internal:8080' },
    },
    tips: [
      'Deprecated in HTTP/1.1 specification due to security risks',
      'Most modern browsers do not support or ignore this status code',
      'Avoid using this in modern APIs',
    ],
    useCase: 'Legacy corporate network configuration, deprecated proxy routing',
    animationType: 'redirect',
  },
  {
    code: 307,
    name: 'Temporary Redirect',
    family: '3xx',
    methods: COMMON_METHODS,
    cacheable: false,
    tagline: 'Same method, new temporary address',
    description:
      'Similar to 302, but guarantees the HTTP method is preserved. If a POST request gets a 307, the client sends a POST to the new URL (not a GET). Introduced to fix ambiguous 302 behavior.',
    scenario:
      'A payment API endpoint moved temporarily for maintenance. A POST to /pay returns 307 to /v2/pay — the client resends the POST with the same payment data.',
    requestExample: {
      method: 'POST',
      path: '/api/pay',
      headers: { 'Content-Type': 'application/json' },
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
    code: 308,
    name: 'Permanent Redirect',
    family: '3xx',
    methods: COMMON_METHODS,
    cacheable: true,
    tagline: 'Moved permanently, keep the method',
    description:
      'The resource has been permanently moved to the URL given by the Location header. Similar to 301, but guarantees that the HTTP method will not be changed (e.g. POST remains POST).',
    scenario:
      'An API updates its endpoint path permanently from /api/register to /api/v2/signup. A POST request to the old path returns 308. The client immediately resends the same POST payload to the new URL.',
    requestExample: {
      method: 'POST',
      path: '/api/register',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user: 'bob' }, null, 2),
    },
    responseExample: {
      headers: { Location: '/api/v2/signup' },
    },
    tips: [
      'Equivalent to 301 but strictly preserves the HTTP method',
      'Ideal for REST APIs where clients send POST/PUT requests',
      'Search engines will transfer SEO authority to the new URL',
    ],
    useCase: 'API endpoint migrations, permanent URL restructurings, SEO redirects for POST',
    animationType: 'redirect',
  },

  // ─── 4xx ───────────────────────────────────────────────────────────────────
  {
    code: 400,
    name: 'Bad Request',
    family: '4xx',
    methods: COMMON_METHODS,
    cacheable: false,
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
    methods: COMMON_METHODS,
    cacheable: false,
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
    code: 402,
    name: 'Payment Required',
    family: '4xx',
    methods: COMMON_METHODS,
    cacheable: false,
    tagline: 'Payment is needed to proceed',
    description:
      'Reserved for future use. The original intention was that this code might be used as part of some form of digital cash or micropayment scheme, but that has not happened, and this code is not usually used. However, some platforms use it for subscription walls.',
    scenario:
      'A user tries to access a premium API endpoint without an active subscription. The API returns 402 with instructions on how to pay.',
    requestExample: {
      method: 'GET',
      path: '/api/v1/analytics',
      headers: { Authorization: 'Bearer basic-token' },
    },
    responseExample: {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'PaymentRequired', message: 'Subscription required. Upgrade your plan at /billing' }, null, 2),
    },
    tips: [
      'Originally intended for digital cash/micropayments',
      'Currently used by SaaS companies as a subscription block',
      'Can include details of payment status in response body',
    ],
    useCase: 'Subscription/paywall enforcement, premium API endpoints',
    animationType: 'client-error',
  },
  {
    code: 403,
    name: 'Forbidden',
    family: '4xx',
    methods: COMMON_METHODS,
    cacheable: false,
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
    methods: COMMON_METHODS,
    cacheable: true,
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
    methods: COMMON_METHODS,
    cacheable: true,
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
    code: 406,
    name: 'Not Acceptable',
    family: '4xx',
    methods: SAFE_READ_METHODS,
    cacheable: false,
    tagline: 'Cannot generate acceptable representation',
    description:
      'The target resource does not have a current representation that would be acceptable to the user agent, according to the Accept-* headers sent in the request.',
    scenario:
      'A client requests a document in French (Accept-Language: fr), but the server only has it in English and Spanish. The server responds with 406.',
    requestExample: {
      method: 'GET',
      path: '/api/documents/readme',
      headers: { 'Accept-Language': 'fr' },
    },
    responseExample: {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'NotAcceptable', message: 'Available languages: en, es' }, null, 2),
    },
    tips: [
      'Used for proactive content negotiation',
      'Response can include list of available representations in the body',
      'Often ignored in favor of default configurations (like fallback to English)',
    ],
    useCase: 'Language negotiation, specific file formats requests',
    animationType: 'client-error',
  },
  {
    code: 407,
    name: 'Proxy Authentication Required',
    family: '4xx',
    methods: COMMON_METHODS,
    cacheable: false,
    tagline: 'Authenticate with the proxy first',
    description:
      'Similar to 401 Unauthorized, but indicates that the client must first authenticate itself with the proxy in order to gain access.',
    scenario:
      'A user inside a corporate network attempts to access the public web. The corporate gateway intercepts the request and returns 407, demanding company credentials.',
    requestExample: {
      method: 'GET',
      path: 'http://public-internet.com/index.html',
    },
    responseExample: {
      headers: {
        'Proxy-Authenticate': 'Basic realm="corp-proxy"',
        'Proxy-Connection': 'keep-alive',
      },
    },
    tips: [
      'Must include a Proxy-Authenticate header with credentials request details',
      'Used by corporate firewall proxies and VPN systems',
      'Clients must send Proxy-Authorization header in subsequent requests',
    ],
    useCase: 'Corporate network filtering, gateway proxies, internet access control',
    animationType: 'client-error',
  },
  {
    code: 408,
    name: 'Request Timeout',
    family: '4xx',
    methods: COMMON_METHODS,
    cacheable: false,
    tagline: 'You took too long to send the request',
    description:
      'The server timed out waiting for the request from the client. The client did not produce a request within the time that the server was prepared to wait.',
    scenario:
      'A client opens a TCP connection to the server but delays sending the HTTP headers. After 15 seconds of inactivity, the server closes the connection and returns 408.',
    requestExample: {
      method: 'GET',
      path: '/streaming',
    },
    responseExample: {
      headers: { Connection: 'close' },
      body: 'Request Timeout',
    },
    tips: [
      'Different from 504 Gateway Timeout (which is a server-to-server timeout)',
      'The client can retry the request without modifications later',
      'Servers usually close the connection after sending this status',
    ],
    useCase: 'Connection cleanup, idle connection timeouts, slow network connections',
    animationType: 'client-error',
  },
  {
    code: 409,
    name: 'Conflict',
    family: '4xx',
    methods: WRITE_METHODS,
    cacheable: false,
    tagline: 'State conflict, resolve and try again',
    description:
      'The request could not be completed due to a conflict with the current state of the target resource. This code is used in situations where the user might be able to resolve the conflict and resubmit the request.',
    scenario:
      'Two users try to update the same document at the exact same time. The server detects that the document version has changed and rejects the second request with a 409 Conflict.',
    requestExample: {
      method: 'PUT',
      path: '/api/docs/1',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ version: 1, text: 'User B changes' }, null, 2),
    },
    responseExample: {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Conflict', message: 'Version mismatch. The document has been modified by another user.', currentVersion: 2 }, null, 2),
    },
    tips: [
      'Essential for implementing Optimistic Concurrency Control (OCC)',
      'Include information in the response to help the client resolve the conflict (e.g. diffs or current state)',
      'Commonly occurs with PUT requests or database unique constraint failures',
    ],
    useCase: 'Database conflicts, version control systems, double-booking prevention',
    animationType: 'client-error',
  },
  {
    code: 410,
    name: 'Gone',
    family: '4xx',
    methods: COMMON_METHODS,
    cacheable: true,
    tagline: 'Resource is gone and won\'t be back',
    description:
      'The target resource is no longer available at the origin server and this condition is likely to be permanent. Used when resources have been intentionally removed and should be purged.',
    scenario:
      'A web store removes a product permanently. Instead of redirecting to the homepage, it returns 410 so search engine bots know to delete the URL from their index.',
    requestExample: {
      method: 'GET',
      path: '/items/vintage-phone',
    },
    responseExample: {
      headers: { 'Cache-Control': 'max-age=86400' },
      body: 'Product discontinued.',
    },
    tips: [
      'Signals search engines (Googlebot) to instantly remove the link from indexes (unlike 404 which retries)',
      'Use this instead of 404 if the deletion is permanent and intentional',
      'No redirect URL is expected',
    ],
    useCase: 'Discontinued products, user account deletion, purging old API endpoints',
    animationType: 'client-error',
  },
  {
    code: 411,
    name: 'Length Required',
    family: '4xx',
    methods: BODY_METHODS,
    cacheable: false,
    tagline: 'Content-Length header is missing',
    description:
      'The server refuses to accept the request without a defined Content-Length header in the request.',
    scenario:
      'A client sends a POST request with a body but omits the Content-Length header. The server rejects it with 411 to prevent reading an infinite or invalid stream.',
    requestExample: {
      method: 'POST',
      path: '/api/data',
      headers: { 'Content-Type': 'text/plain' },
      body: 'Some payload',
    },
    responseExample: {
      headers: { Connection: 'close' },
      body: 'Length Required',
    },
    tips: [
      'Required when the body is present and no chunked transfer-encoding is used',
      'Protects servers against certain denial of service attacks',
      'Most HTTP library clients set this header automatically',
    ],
    useCase: 'Security enforcement, strict API input validation',
    animationType: 'client-error',
  },
  {
    code: 412,
    name: 'Precondition Failed',
    family: '4xx',
    methods: ['PUT', 'PATCH', 'DELETE'],
    cacheable: false,
    tagline: 'One of your preconditions failed',
    description:
      'One or more conditions given in the request header fields evaluated to false when tested on the server. Used for optimistic locking.',
    scenario:
      'A client tries to update a file but specifies If-Match: "v1". The file has already been updated to "v2" by someone else, so the server returns 412.',
    requestExample: {
      method: 'PUT',
      path: '/files/document.txt',
      headers: { 'If-Match': '"v1"', 'Content-Type': 'text/plain' },
      body: 'Updated text content...',
    },
    responseExample: {
      headers: { 'Content-Type': 'text/plain' },
      body: 'Precondition Failed',
    },
    tips: [
      'Commonly used with conditional headers: If-Match, If-None-Match, If-Modified-Since',
      'Prevents mid-air collisions (two writers overwriting each other\'s edits)',
      'Returns a 412 when the state on the server doesn\'t match the client\'s expected state',
    ],
    useCase: 'Optimistic locking, conditional file uploads, cache consistency',
    animationType: 'client-error',
  },
  {
    code: 413,
    name: 'Payload Too Large',
    family: '4xx',
    methods: BODY_METHODS,
    cacheable: false,
    tagline: 'Your request body is too big',
    description:
      'The server is refusing to process a request because the request payload is larger than the server is willing or able to process.',
    scenario:
      'A user tries to upload a 10 GB file to a service that only allows uploads up to 100 MB. The server aborts the connection and returns 413.',
    requestExample: {
      method: 'POST',
      path: '/api/upload',
      headers: { 'Content-Length': '10737418240' },
    },
    responseExample: {
      headers: {
        Connection: 'close',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ error: 'PayloadTooLarge', message: 'Maximum file size allowed is 100MB' }, null, 2),
    },
    tips: [
      'The server can close the connection to prevent the client from continuing to send data',
      'Include limits in your API documentation and error body response',
      'Configure proxy layers (like Nginx client_max_body_size) appropriately to throw this error early',
    ],
    useCase: 'File upload limits, payload size restriction, protecting server memory',
    animationType: 'client-error',
  },
  {
    code: 414,
    name: 'URI Too Long',
    family: '4xx',
    methods: SAFE_READ_METHODS,
    cacheable: true,
    tagline: 'The URL requested is too long',
    description:
      'The server is refusing to service the request because the request-target (URL) is longer than the server is willing to interpret.',
    scenario:
      'A search form generates a URL with 10,000 characters of query parameters. The server rejects the request with 414 because the URL exceeds its buffer size.',
    requestExample: {
      method: 'GET',
      path: '/search?q=' + 'a'.repeat(10000),
    },
    responseExample: {
      headers: { Connection: 'close' },
      body: 'URI Too Long',
    },
    tips: [
      'Often caused by excessive GET query parameters or redos attacks',
      'If you have large amounts of data to send, use a POST request instead of a GET request with query params',
      'Servers have configurable limits on URI size (e.g. 8KB in Apache/Nginx)',
    ],
    useCase: 'Defending against buffer overflow attacks, request sanitization',
    animationType: 'client-error',
  },
  {
    code: 415,
    name: 'Unsupported Media Type',
    family: '4xx',
    methods: BODY_METHODS,
    cacheable: false,
    tagline: 'Unsupported format or media type',
    description:
      'The origin server is refusing to service the request because the payload is in a format not supported by this method on the target resource.',
    scenario:
      'A client uploads an XML file (Content-Type: application/xml) to an API endpoint that only accepts JSON (application/json). The server responds with 415.',
    requestExample: {
      method: 'POST',
      path: '/api/users',
      headers: { 'Content-Type': 'application/xml' },
      body: '<user><name>John</name></user>',
    },
    responseExample: {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'UnsupportedMediaType', message: 'API only supports application/json content type' }, null, 2),
    },
    tips: [
      'Check the Content-Type header on the incoming request',
      'Also inspect Content-Encoding headers (e.g. gzip) if the compression type is unsupported',
      'Clearly indicate the supported types in the error message',
    ],
    useCase: 'Input media filtering, REST API payload validation',
    animationType: 'client-error',
  },
  {
    code: 416,
    name: 'Range Not Satisfiable',
    family: '4xx',
    methods: ['GET'],
    cacheable: false,
    tagline: 'Requested byte range is invalid',
    description:
      'The client requested a byte range that cannot be satisfied by the server (e.g. range starts after the end of the file or is out of bounds).',
    scenario:
      'A video player asks for bytes 5000–6000 of a video, but the video file is only 4000 bytes in total. The server returns 416.',
    requestExample: {
      method: 'GET',
      path: '/video.mp4',
      headers: { Range: 'bytes=5000-6000' },
    },
    responseExample: {
      headers: { 'Content-Range': 'bytes */4000' },
    },
    tips: [
      'The response should include a Content-Range header indicating the total size',
      'Clients should reset their offset or request the entire file in case of 416',
      'Prevents clients from fetching out of bounds memory',
    ],
    useCase: 'Streaming chunk validation, resumable download error recovery',
    animationType: 'client-error',
  },
  {
    code: 417,
    name: 'Expectation Failed',
    family: '4xx',
    methods: BODY_METHODS,
    cacheable: false,
    tagline: 'Expectation in header could not be met',
    description:
      'The expectation given in the Expect request-header field could not be met by at least one of the inbound servers.',
    scenario:
      'A client sends a request with Expect: 100-continue, but the server\'s load balancer does not support this extension and rejects the request with 417.',
    requestExample: {
      method: 'POST',
      path: '/data',
      headers: { Expect: '100-invalid-expectation' },
    },
    responseExample: {
      body: 'Expectation Failed',
    },
    tips: [
      'Most commonly related to the "Expect: 100-continue" header',
      'If a proxy cannot fulfill the expectation, it must return this status',
      'Rarely encountered in standard modern web development',
    ],
    useCase: 'Proxy protocol negotiation, HTTP extension checking',
    animationType: 'client-error',
  },
  {
    code: 418,
    name: "I'm a Teapot",
    family: '4xx',
    methods: ['BREW'],
    cacheable: false,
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
  {
    code: 421,
    name: 'Misdirected Request',
    family: '4xx',
    methods: COMMON_METHODS,
    cacheable: false,
    tagline: 'Sent to a server unable to respond',
    description:
      'The request was directed at a server that is not able to produce a response (e.g. due to connection reuse on different hosts).',
    scenario:
      'A browser attempts to reuse an existing HTTP/2 connection for a different domain, but the server\'s SSL certificate does not cover the new domain. The server returns 421.',
    requestExample: {
      method: 'GET',
      path: '/',
      headers: { Host: 'another-domain.com' },
    },
    responseExample: {
      headers: { Connection: 'close' },
      body: 'Misdirected Request',
    },
    tips: [
      'Common in HTTP/2 and HTTP/3 where single TCP/UDP connections can handle multiple domains',
      'Tells the client to open a new connection for the requested host',
      'Ensures security and proper SNI verification',
    ],
    useCase: 'TLS connection reuse control, HTTP/2 multiplexing management',
    animationType: 'client-error',
  },
  {
    code: 422,
    name: 'Unprocessable Entity',
    family: '4xx',
    methods: BODY_METHODS,
    cacheable: false,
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
    code: 423,
    name: 'Locked',
    family: '4xx',
    methods: ['PUT', 'PATCH', 'DELETE', 'PROPPATCH', 'COPY'],
    cacheable: false,
    tagline: 'The resource is locked and inaccessible',
    description:
      'The source or destination resource of a method is locked. Used in WebDAV protocol to lock files during editing.',
    scenario:
      'A user tries to edit an online document that is currently checked out and locked by another author. The server returns 423.',
    requestExample: {
      method: 'PUT',
      path: '/documents/spec.pdf',
    },
    responseExample: {
      headers: { 'Content-Type': 'application/xml' },
      body: '<error xmlns="DAV:"><lock-token-submitted/></error>',
    },
    tips: [
      'Defined in WebDAV extensions (RFC 4918)',
      'Indicates a concurrent edit lock is in place',
      'Wait or obtain the lock token before attempting modifications',
    ],
    useCase: 'Document collaboration locking, file system concurrency control',
    animationType: 'client-error',
  },
  {
    code: 424,
    name: 'Failed Dependency',
    family: '4xx',
    methods: ['PROPPATCH'],
    cacheable: false,
    tagline: 'Dependency failed, request aborted',
    description:
      'The method could not be performed on the resource because the requested action depended on another action and that action failed. Used in WebDAV.',
    scenario:
      'In a WebDAV batch request, the creation of a folder fails. Consequently, the files inside that folder cannot be created and return 424.',
    requestExample: {
      method: 'PROPPATCH',
      path: '/files/project',
    },
    responseExample: {
      headers: { 'Content-Type': 'application/xml' },
      body: '<response><href>/files/project/subfile.txt</href><status>HTTP/1.1 424 Failed Dependency</status></response>',
    },
    tips: [
      'Usually occurs in multi-command transactions where a prior step fails',
      'Saves overhead by cascading failures immediately',
      'Common in complex batch execution API designs',
    ],
    useCase: 'Batch transaction pipelines, WebDAV filesystem commands',
    animationType: 'client-error',
  },
  {
    code: 425,
    name: 'Too Early',
    family: '4xx',
    methods: COMMON_METHODS,
    cacheable: false,
    tagline: 'Request sent too early over TLS',
    description:
      'The server is unwilling to risk processing a request that might be replayed (e.g. during TLS early data handshake).',
    scenario:
      'A client sends a POST request using TLS 1.3 Early Data. The server rejects it with 425 to prevent potential replay attacks.',
    requestExample: {
      method: 'POST',
      path: '/api/transactions',
      headers: { Early_Data: '1', 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: 50 }, null, 2),
    },
    responseExample: {
      body: 'Too Early',
    },
    tips: [
      'Introduced in RFC 8470 to combat replay attacks in TLS 1.3 0-RTT',
      'Clients should automatically retry this over a normal TLS connection',
      'Avoid processing state-altering requests (POST/PUT) in early handshake data',
    ],
    useCase: 'Replay attack prevention, TLS 1.3 handshake security',
    animationType: 'client-error',
  },
  {
    code: 426,
    name: 'Upgrade Required',
    family: '4xx',
    methods: COMMON_METHODS,
    cacheable: false,
    tagline: 'Upgrade to a newer protocol',
    description:
      'The server refuses to perform the request using the current protocol but might be willing to do so after the client upgrades to a different protocol.',
    scenario:
      'An API requires HTTP/2. A client connects using HTTP/1.1. The server responds with 426 and an Upgrade header containing "HTTP/2.0".',
    requestExample: {
      method: 'GET',
      path: '/api/v2/stream',
    },
    responseExample: {
      headers: {
        Upgrade: 'HTTP/2.0, HTTPS/1.3',
        Connection: 'Upgrade',
      },
      body: 'Upgrade Required',
    },
    tips: [
      'The response MUST include an Upgrade header indicating target protocols',
      'Mainly used to enforce HTTPS or higher version HTTP protocols',
      'Different from 101 Switching Protocols (which is the server agreeing to upgrade)',
    ],
    useCase: 'Enforcing HTTP/2 or WebSocket upgrades, secure-only connections',
    animationType: 'client-error',
  },
  {
    code: 428,
    name: 'Precondition Required',
    family: '4xx',
    methods: ['PUT', 'PATCH', 'DELETE'],
    cacheable: false,
    tagline: 'Server requires conditional request',
    description:
      'The origin server requires the request to be conditional. Prevents the \'lost update\' problem, where a client GETs a resource\'s state, modifies it, and PUTs it back, while a third party has modified the state.',
    scenario:
      'A server requires all PUT requests to include an If-Match header to guarantee that clients do not overwrite each other\'s changes. It rejects requests without it using 428.',
    requestExample: {
      method: 'PUT',
      path: '/posts/1',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'New Title' }),
    },
    responseExample: {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'PreconditionRequired', message: 'This endpoint requires conditional headers like If-Match' }, null, 2),
    },
    tips: [
      'Prevents race conditions / "lost updates" between multiple writers',
      'The client should supply If-Match or If-Unmodified-Since headers',
      'Improves integrity of RESTful resource manipulation',
    ],
    useCase: 'Race condition prevention, concurrency control enforcement',
    animationType: 'client-error',
  },
  {
    code: 429,
    name: 'Too Many Requests',
    family: '4xx',
    methods: COMMON_METHODS,
    cacheable: false,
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
    code: 431,
    name: 'Request Header Fields Too Large',
    family: '4xx',
    methods: COMMON_METHODS,
    cacheable: false,
    tagline: 'Your headers are too large',
    description:
      'The server refuses to process the request because either an individual header field, or all the header fields collectively, are too large.',
    scenario:
      'A client has accumulated too many cookies over time, making the Cookie header exceed 16 KB. The server rejects the request with 431.',
    requestExample: {
      method: 'GET',
      path: '/api/v1/profile',
      headers: { Cookie: 'session=' + 'x'.repeat(16384) },
    },
    responseExample: {
      body: 'Request Header Fields Too Large',
    },
    tips: [
      'Commonly occurs due to cookie bloat or heavy OAuth tokens',
      'Clearing browser cookies usually resolves the issue for users',
      'Web servers have configurable header buffer limits',
    ],
    useCase: 'Web server security, preventing header buffer overflow exploits',
    animationType: 'client-error',
  },
  {
    code: 451,
    name: 'Unavailable For Legal Reasons',
    family: '4xx',
    methods: SAFE_READ_METHODS,
    cacheable: false,
    tagline: 'Blocked due to legal demands',
    description:
      'The server operator has received a legal demand to deny access to a resource or a set of resources. Reference to Fahrenheit 451.',
    scenario:
      'A news website is ordered by a local court to block access to a specific article within a certain country. Users from that country receive a 451 status.',
    requestExample: {
      method: 'GET',
      path: '/news/banned-story',
    },
    responseExample: {
      headers: { 'Content-Type': 'text/html' },
      body: '<html><body><h1>451 Unavailable For Legal Reasons</h1><p>Blocked by court order no. 12345.</p></body></html>',
    },
    tips: [
      'Named after the novel Fahrenheit 451',
      'Should include a description of the legal authority and the reason for restriction in the body',
      'Allows search engines to index that the block is due to legal requirements rather than a technical error',
    ],
    useCase: 'Geoblocking compliance, court order enforcements, copyright/DMCA takedowns',
    animationType: 'client-error',
  },

  // ─── 5xx ───────────────────────────────────────────────────────────────────
  {
    code: 500,
    name: 'Internal Server Error',
    family: '5xx',
    methods: COMMON_METHODS,
    cacheable: false,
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
    code: 501,
    name: 'Not Implemented',
    family: '5xx',
    methods: COMMON_METHODS,
    cacheable: true,
    tagline: 'We don\'t support this action yet',
    description:
      'The server does not support the functionality required to fulfill the request. This is the appropriate response when the server does not recognize the request method.',
    scenario:
      'A client sends a PATCH request to a simple static file server that only supports GET and POST. The server returns 501.',
    requestExample: {
      method: 'PATCH',
      path: '/static-doc.txt',
      headers: { 'Content-Type': 'text/plain' },
      body: 'Modified text',
    },
    responseExample: {
      body: 'Not Implemented',
    },
    tips: [
      'Different from 405 Method Not Allowed (405 means the server knows the method but forbids it on the resource; 501 means the server doesn\'t support the method at all)',
      'Implies a future capability or unsupported protocol extensions',
      'Good default response for skeleton/boilerplate API stubs',
    ],
    useCase: 'Unimplemented API endpoints, unsupported HTTP methods',
    animationType: 'server-error',
  },
  {
    code: 502,
    name: 'Bad Gateway',
    family: '5xx',
    methods: COMMON_METHODS,
    cacheable: false,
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
    methods: COMMON_METHODS,
    cacheable: false,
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
      'Not cacheable by default — CDNs only store it with explicit Cache-Control headers',
    ],
    useCase: 'Maintenance windows, server overload, circuit breaker pattern',
    animationType: 'server-error',
  },
  {
    code: 504,
    name: 'Gateway Timeout',
    family: '5xx',
    methods: COMMON_METHODS,
    cacheable: false,
    tagline: 'The upstream took too long',
    description:
      'A gateway or proxy did not receive a timely response from an upstream server. The gateway gave up waiting. The request may or may not have been processed by the backend.',
    scenario:
      'An API gateway waits up to 30 seconds for a microservice. The microservice is stuck on a slow database query. After 30 seconds, the gateway returns 504.',
    requestExample: {
      method: 'POST',
      path: '/api/generate-report',
      headers: { 'Content-Type': 'application/json' },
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
    code: 505,
    name: 'HTTP Version Not Supported',
    family: '5xx',
    methods: COMMON_METHODS,
    cacheable: false,
    tagline: 'HTTP version is not supported',
    description:
      'The server does not support, or refuses to support, the major version of HTTP that was used in the request message.',
    scenario:
      'A client attempts to use HTTP/3 on a server that only supports HTTP/1.1 and HTTP/2. The server responds with 505.',
    requestExample: {
      method: 'GET',
      path: '/',
      headers: { 'HTTP-Version': 'HTTP/3.0' },
    },
    responseExample: {
      body: 'HTTP Version Not Supported',
    },
    tips: [
      'Indicates protocol incompatibility between client and server',
      'Modern reverse proxies (like Cloudflare or Nginx) handle this automatically',
      'Verify HTTP protocol settings in client request settings if this occurs',
    ],
    useCase: 'Protocol enforcement, legacy server environments',
    animationType: 'server-error',
  },
  {
    code: 506,
    name: 'Variant Also Negotiates',
    family: '5xx',
    methods: SAFE_READ_METHODS,
    cacheable: false,
    tagline: 'Circular content negotiation detected',
    description:
      'Transparent content negotiation for the request results in a circular reference, making the chosen variant an inappropriate negotiator.',
    scenario:
      'The server is misconfigured so that a requested representation of a page itself points to a negotiation endpoint, causing an infinite loop. The server breaks the loop and returns 506.',
    requestExample: {
      method: 'GET',
      path: '/index.html',
    },
    responseExample: {
      body: 'Variant Also Negotiates',
    },
    tips: [
      'Defined in RFC 2295 (Transparent Content Negotiation)',
      'Indicates a server configuration error in content negotiation rules',
      'Check your server content negotation config to resolve',
    ],
    useCase: 'Content negotiation debug, server configuration protection',
    animationType: 'server-error',
  },
  {
    code: 507,
    name: 'Insufficient Storage',
    family: '5xx',
    methods: ['POST', 'PUT', 'PATCH', 'PROPPATCH', 'COPY'],
    cacheable: false,
    tagline: 'Out of disk space or storage',
    description:
      'The server is unable to store the representation needed to complete the request. Used in WebDAV.',
    scenario:
      'A user tries to upload a file to a cloud storage service, but the server\'s partition is completely full. The server returns 507.',
    requestExample: {
      method: 'PUT',
      path: '/files/movie.avi',
      headers: { 'Content-Length': '734003200' },
    },
    responseExample: {
      body: 'Insufficient Storage',
    },
    tips: [
      'Defined in WebDAV extensions (RFC 4918)',
      'Indicates server-side storage allocation or physical disk full error',
      'Check server disk space, quotas, or mount partition status',
    ],
    useCase: 'Disk quota enforcement, file server administration',
    animationType: 'server-error',
  },
  {
    code: 508,
    name: 'Loop Detected',
    family: '5xx',
    methods: ['PROPFIND', 'COPY'],
    cacheable: false,
    tagline: 'Infinite loop detected in operation',
    description:
      'The server terminated an operation because it encountered an infinite loop while processing a WebDAV request with "Depth: infinity".',
    scenario:
      'A WebDAV client attempts to copy a folder into one of its own subfolders. The server detects the infinite recursion and aborts with 508.',
    requestExample: {
      method: 'COPY',
      path: '/files/docs',
      headers: { Destination: '/files/docs/subdocs', Depth: 'infinity' },
    },
    responseExample: {
      body: 'Loop Detected',
    },
    tips: [
      'Defined in WebDAV binding extensions (RFC 5842)',
      'Protects servers from infinite loops or stack overflows during recursive filesystem runs',
      'Make sure directory links do not form a cycle',
    ],
    useCase: 'Recursive filesystem protection, WebDAV server reliability',
    animationType: 'server-error',
  },
  {
    code: 510,
    name: 'Not Extended',
    family: '5xx',
    methods: COMMON_METHODS,
    cacheable: false,
    tagline: 'Further extensions required',
    description:
      'Further extensions to the request are required for the server to fulfill it.',
    scenario:
      'An API requires a specific authentication extension header that the client didn\'t send. The server returns 510 to indicate that the request must be extended.',
    requestExample: {
      method: 'GET',
      path: '/protected-data',
    },
    responseExample: {
      body: 'Not Extended',
    },
    tips: [
      'Defined in the HTTP Extension Framework (RFC 2774)',
      'Used to indicate that the server requires further protocol extensions to process the request',
      'Rarely used in production environments today',
    ],
    useCase: 'Custom protocol/middleware extensions check',
    animationType: 'server-error',
  },
  {
    code: 511,
    name: 'Network Authentication Required',
    family: '5xx',
    methods: ['GET'],
    cacheable: false,
    tagline: 'Log in to the network first',
    description:
      'The client needs to authenticate to gain network access. Used by intercepting proxies to control access to the network (e.g. Wi-Fi captive portals).',
    scenario:
      'A user connects to an airport Wi-Fi hotspot and tries to load a page. The captive portal intercepts the request and returns 511, redirecting them to the login form.',
    requestExample: {
      method: 'GET',
      path: 'http://example.com/',
    },
    responseExample: {
      headers: {
        'Content-Type': 'text/html',
        Location: 'https://airport-wifi.portal/login',
      },
      body: '<html><body><h1>511 Network Authentication Required</h1><p>You must log in to the network at <a href="https://airport-wifi.portal/login">here</a>.</p></body></html>',
    },
    tips: [
      'Defined in RFC 6585 to allow captive portals to signal their presence standardly',
      'The response should redirect to a login/acceptance web page',
      'Helps OS network checkers identify captive portals',
    ],
    useCase: 'Wi-Fi captive portals, network gatekeeping, paywall intercepts',
    animationType: 'server-error',
  },
]

/**
 * Idempotency belongs to the request method, not the status code, so it is
 * derived: true when every method that commonly yields the code is idempotent.
 */
export function isIdempotentStatus(status: HttpStatusCode): boolean {
  return status.methods.every((m) => IDEMPOTENT_HTTP_METHODS.has(m))
}

export function getStatusByCode(code: number): HttpStatusCode | undefined {
  return HTTP_STATUS_CODES.find((s) => s.code === code)
}

export function getStatusesByFamily(family: StatusFamily): HttpStatusCode[] {
  return HTTP_STATUS_CODES.filter((s) => s.family === family)
}

export function getFamilyColor(family: StatusFamily): string {
  return `var(--status-${family})`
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
        'Evita desperdiciar ancho de banda enviando un cuerpo grande a un servidor que lo recharía',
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
    102: {
      name: 'Processing',
      tagline: 'Trabajando en ello, por favor espera',
      description: 'Una respuesta provisional utilizada para informar al cliente de que el servidor ha aceptado la petición completa, pero aún no la ha completado y no hay ninguna representación disponible todavía.',
      scenario: 'Un cliente solicita una operación compleja y de larga duración, como una limpieza de base de datos. El servidor envía 102 para evitar que el cliente agote el tiempo de espera mientras trabaja.',
      useCase: 'Operaciones de larga duración, estado de procesamiento del servidor',
      tips: [
        'Se utiliza principalmente en WebDAV (Web Distributed Authoring and Versioning)',
        'Evita que la conexión del cliente agote el tiempo de espera durante operaciones largas',
        'Se enviará una respuesta final una vez finalizado el procesamiento',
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
    202: {
      name: 'Accepted',
      tagline: 'Petición recibida, procesamiento posterior',
      description: 'La petición ha sido aceptada para su procesamiento, pero este no se ha completado. La petición puede o no ser procesada finalmente, ya que podría ser rechazada cuando el procesamiento realmente ocurra.',
      scenario: 'Un usuario solicita la generación de un informe que tarda 10 minutos. El servidor responde 202 Accepted con un enlace para verificar el estado, luego ejecuta el trabajo en segundo plano.',
      useCase: 'Tareas asíncronas, procesamiento de trabajos por lotes, generación de informes',
      tips: [
        'Perfecto para tareas asíncronas o en segundo plano',
        'Devuelve siempre un endpoint de estado o un ID de trabajo en la respuesta',
        'Evita bloquear al cliente en operaciones de larga duración',
      ]
    },
    203: {
      name: 'Non-Authoritative Information',
      tagline: 'Modificado por un proxy',
      description: 'El servidor procesó con éxito la petición, pero devuelve información que puede proceder de otra fuente (como un proxy o caché) en lugar de hacerlo directamente del servidor de origen.',
      scenario: 'Un proxy intercepta una petición GET de datos de configuración, modifica una cabecera para añadir metadatos de geolocalización y reenvía la respuesta con un estado 203.',
      useCase: 'Cachés proxy, intermediarios de puerta de enlace, modificación de cabeceras',
      tips: [
        'Indica que el cuerpo de la respuesta fue modificado por un proxy transformador',
        'Rara vez se utiliza en APIs REST directas de cliente-servidor',
        'Útil para proxies de caché para señalar metadatos modificados',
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
    205: {
      name: 'Reset Content',
      tagline: 'Limpia el formulario ahora',
      description: 'El servidor procesó con éxito la petición y requiere que el remitente restablezca la vista del documento (por ejemplo, vaciar un formulario) que causó el envío de la petición.',
      scenario: 'Un usuario envía un formulario de comentarios. El servidor guarda los comentarios y devuelve 205, indicando al navegador que borre todos los campos de entrada para que el usuario pueda escribir otro.',
      useCase: 'Formularios de entrada de datos, restablecimiento del estado de interfaces de usuario',
      tips: [
        'Indica al cliente/navegador que restablezca los campos del formulario',
        'No se debe devolver ningún cuerpo de respuesta',
        'Similar a 204 pero exige explícitamente un restablecimiento del estado de la interfaz de usuario',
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
    207: {
      name: 'Multi-Status',
      tagline: 'Múltiples operaciones, múltiples estados',
      description: 'Proporciona el estado de varias operaciones independientes en un único cuerpo de respuesta (generalmente XML o JSON). Se utiliza comúnmente en WebDAV.',
      scenario: 'Un cliente WebDAV envía PROPFIND sobre una carpeta para listar propiedades de tres archivos. El servidor devuelve 207 Multi-Status: dos recursos reportan 200 OK y uno reporta 404 Not Found.',
      useCase: 'Operaciones de archivos por lotes, protocolos WebDAV, acciones multirrecurso',
      tips: [
        'Comúnmente utilizado en arquitecturas WebDAV',
        'El cuerpo contiene los códigos de estado individuales de cada recurso operado',
        'Ayuda a evitar el envío de múltiples peticiones HTTP individuales',
      ]
    },
    208: {
      name: 'Already Reported',
      tagline: 'Evita repetir información duplicada',
      description: 'Utilizado dentro de una respuesta 207 Multi-Status para evitar listar repetidamente el estado de los miembros de una colección que ya han sido listados anteriormente en la respuesta.',
      scenario: 'Un cliente solicita las propiedades de una jerarquía de carpetas que contiene enlaces simbólicos circulares. El servidor lista el directorio una vez, y para la referencia circular, devuelve 208 Already Reported.',
      useCase: 'Colecciones recursivas, listados de directorios WebDAV, prevención de bucles de referencia circular',
      tips: [
        'Ahorra ancho de banda evitando elementos XML duplicados en listados anidados',
        'Definido por las extensiones de enlace de WebDAV (RFC 5842)',
        'Rara vez se ve fuera de sistemas WebDAV',
      ]
    },
    226: {
      name: 'IM Used',
      tagline: 'Codificación delta exitosa',
      description: 'El servidor ha completado una petición GET para el recurso y la respuesta es una representación del resultado de una o más manipulaciones de instancia (deltas) aplicadas al estado actual.',
      scenario: 'Un cliente solicita actualizaciones para un documento desde la versión 5. El servidor calcula las diferencias (deltas) y devuelve solo los cambios con el estado 226 IM Used.',
      useCase: 'Sincronización delta, sincronización de diferencias al estilo Git sobre HTTP, actualizaciones de datos de alta eficiencia',
      tips: [
        'Requiere soporte de codificación Delta en HTTP',
        'El cliente envía la cabecera A-IM para indicar los algoritmos de manipulación aceptados',
        'Ahorra ancho de banda enviando únicamente modificaciones',
      ]
    },
    300: {
      name: 'Multiple Choices',
      tagline: 'Elige una de las opciones',
      description: 'Indica múltiples opciones para el recurso de entre las cuales el cliente puede seleccionar (por ejemplo, diferentes formatos de video, traducciones de idiomas o alternativas de palabras).',
      scenario: 'Un cliente solicita un archivo de video. El servidor lo tiene en formatos .mp4, .mkv y .webm. Devuelve 300 Multiple Choices con una lista de URLs para cada formato.',
      useCase: 'Negociación de contenido, formatos múltiples, páginas de entrada multi-idioma',
      tips: [
        'Rara vez lo implementan de forma automática los navegadores; suele requerir lógica personalizada en el frontend',
        'Se puede utilizar para la negociación de contenido (formatos, idiomas)',
        'Especifica las opciones claramente en el cuerpo de la respuesta',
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
    303: {
      name: 'See Other',
      tagline: 'Redirigiendo a un endpoint GET',
      description: 'La respuesta a la petición se puede encontrar bajo otro URI y debe recuperarse utilizando el método GET. Se utiliza para redirigir después de una petición POST para que recargar la página no vuelva a enviar el formulario.',
      scenario: 'Un usuario envía un formulario para comprar un artículo. El servidor procesa el POST, guarda la transacción y devuelve 303 apuntando a /receipt. El navegador realiza una petición GET para mostrar el recibo.',
      useCase: 'Redirecciones de envío de formularios, acciones que alteran la base de datos, flujos de pago',
      tips: [
        'Parte crucial del patrón Post/Redirect/Get (PRG)',
        'Fuerza a que la siguiente petición sea GET, incluso si la petición desencadenante fue POST',
        'Evita el doble envío de formularios cuando los usuarios refrescan la página',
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
    305: {
      name: 'Use Proxy',
      tagline: 'Acceso a través del proxy especificado',
      description: 'El recurso solicitado debe ser accedido a través del proxy proporcionado en la cabecera Location. Deprecado debido a preocupaciones de seguridad en la configuración de proxies en el navegador.',
      scenario: 'Un cliente heredado intenta acceder a una red corporativa restringida directamente. El servidor devuelve 305 con la URL del proxy corporativo en la cabecera Location.',
      useCase: 'Configuración de red corporativa heredada, enrutamiento de proxy deprecado',
      tips: [
        'Deprecado en la especificación HTTP/1.1 debido a riesgos de seguridad',
        'La mayoría de navegadores modernos no soportan o ignoran este código de estado',
        'Evita usar este código en APIs modernas',
      ]
    },
    307: {
      name: 'Temporary Redirect',
      tagline: 'Mismo método, nueva dirección temporal',
      description: 'Similar a 302, pero garantiza que el método HTTP se conserve. Si una petición POST recibe un 307, el cliente envía un POST a la nueva URL (no un GET). Introducido para solucionar el comportamiento ambiguo de 302.',
      scenario: 'Un endpoint de la API de pagos se movió temporalmente por mantenimiento. Un POST a /pay devuelve 307 a /v2/pay — el cliente vuelve a enviar el POST con los mismos datos de pago.',
      useCase: 'Versiones de API, cambios temporales de endpoints, enrutamiento de microservicios',
      tips: [
        'Se conserva el método — POST sigue siendo POST, GET sigue siendo GET',
        'El 302 a menudo cambiaba incorrectamente POST a GET en navegadores antiguos',
        '307 es la redirección temporal "correcta" para métodos que no son GET',
      ]
    },
    308: {
      name: 'Permanent Redirect',
      tagline: 'Movido permanentemente, conserva el método',
      description: 'El recurso se ha movido permanentemente a la URL indicada en la cabecera Location. Es equivalente a 301, pero garantiza que el método HTTP no cambie (por ejemplo, un POST sigue siendo POST).',
      scenario: 'Una API actualiza su ruta de endpoint permanentemente de /api/register a /api/v2/signup. Un POST a la ruta antigua devuelve 308. El cliente reenvía de inmediato el mismo POST a la nueva URL.',
      useCase: 'Migraciones de endpoints de API, reestructuración permanente de URLs, redirecciones SEO para POST',
      tips: [
        'Equivalente a 301 pero conserva estrictamente el método HTTP',
        'Ideal para APIs REST donde los clientes envían peticiones POST/PUT',
        'Los motores de búsqueda transferirán la autoridad SEO a la nueva URL',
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
    402: {
      name: 'Payment Required',
      tagline: 'Se requiere pago para proceder',
      description: 'Reservado para uso futuro. La intención original era que este código se utilizara como parte de algún esquema de dinero digital o micropagos, pero eso no ha sucedido y no se suele utilizar. Sin embargo, algunas plataformas de software lo usan para bloquear accesos según la suscripción.',
      scenario: 'Un usuario intenta acceder a un endpoint premium de la API sin una suscripción activa. La API devuelve 402 con instrucciones sobre cómo pagar o actualizar el plan.',
      useCase: 'Control de suscripciones/muros de pago, endpoints de API de pago/premium',
      tips: [
        'Pensado originalmente para micropagos y dinero digital',
        'Actualmente lo usan las plataformas SaaS como bloqueo de facturación',
        'Puede incluir información sobre el estado de la cuenta en el cuerpo de la respuesta',
      ]
    },
    403: {
      name: 'Forbidden',
      tagline: 'Sé quién eres, pero no tienes permiso',
      description: 'El cliente está autenticado pero no tiene permiso para acceder al recurso solicitado. A diferencia de un 401, volver a autenticarse no servirá de nada — el servidor del destino entendió la petición pero se niega a autorizarla.',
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
    406: {
      name: 'Not Acceptable',
      tagline: 'No se puede generar una representación aceptable',
      description: 'El recurso de destino no tiene una representación disponible que sea aceptable para el navegador, según las cabeceras Accept-* enviadas en la petición.',
      scenario: 'Un cliente solicita un documento en francés (Accept-Language: fr), pero el servidor solo lo tiene en inglés y español. El servidor responde con 406.',
      useCase: 'Negociación de idioma, solicitudes de formatos de archivo específicos',
      tips: [
        'Utilizado para negociación de contenido proactiva',
        'La respuesta puede incluir un listado de formatos disponibles en el cuerpo',
        'Suele ignorarse a favor de una configuración por defecto (como devolver inglés)',
      ]
    },
    407: {
      name: 'Proxy Authentication Required',
      tagline: 'Autentícate primero con la pasarela (proxy)',
      description: 'Similar a 401 Unauthorized, pero indica que el cliente debe autenticarse primero con el proxy en lugar de directamente con el servidor de destino.',
      scenario: 'Un usuario dentro de una red corporativa intenta acceder a la web pública. La puerta de enlace corporativa intercepta la petición y devuelve 407, exigiendo credenciales de la empresa.',
      useCase: 'Filtrado de red corporativa, proxies de acceso, control de salida a internet',
      tips: [
        'Debe incluir una cabecera Proxy-Authenticate con información del inicio de sesión',
        'Utilizado por cortafuegos corporativos y sistemas de VPN',
        'Los clientes deben enviar la cabecera Proxy-Authorization en peticiones posteriores',
      ]
    },
    408: {
      name: 'Request Timeout',
      tagline: 'Tardaste demasiado en enviar la petición',
      description: 'El servidor agotó el tiempo de espera esperando la petición del cliente. El cliente no produjo una petición dentro del tiempo que el servidor estaba preparado para esperar.',
      scenario: 'Un cliente abre una conexión TCP con el servidor pero retrasa el envío de las cabeceras HTTP. Después de 15 segundos de inactividad, el servidor cierra la conexión y devuelve 408.',
      useCase: 'Limpieza de conexiones, desconexión por inactividad, conexiones de red lentas',
      tips: [
        'Diferente de 504 Gateway Timeout (este es un timeout entre servidores internos)',
        'El cliente puede reintentar la petición más tarde sin modificaciones',
        'Los servidores suelen cerrar la conexión tras enviar este código de estado',
      ]
    },
    409: {
      name: 'Conflict',
      tagline: 'Conflicto de estado, resuelve y reintenta',
      description: 'La petición no se pudo completar debido a un conflicto con el estado actual del recurso. Este código se utiliza en situaciones donde el usuario podría resolver el conflicto y volver a enviar la petición.',
      scenario: 'Dos usuarios intentan actualizar el mismo documento exactamente al mismo tiempo. El servidor detecta que la versión del documento ha cambiado y rechaza la segunda petición con un 409 Conflict.',
      useCase: 'Conflictos en base de datos, sistemas de control de versiones, prevención de duplicados',
      tips: [
        'Esencial para implementar Control de Concurrencia Optimista (OCC)',
        'Incluye información de resolución en el cuerpo de la respuesta (ej. diferencias)',
        'Suele ocurrir con peticiones PUT o fallos en restricciones únicas de bases de datos',
      ]
    },
    410: {
      name: 'Gone',
      tagline: 'El recurso ya no existe y no volverá',
      description: 'El recurso solicitado ya no está disponible en el servidor de origen y es probable que esta condición sea permanente. Indica que el recurso fue borrado intencionadamente.',
      scenario: 'Una tienda web elimina un producto de forma permanente. En lugar de redirigir a la página de inicio, devuelve 410 para que los bots de los motores de búsqueda sepan que deben eliminar la URL de su índice.',
      useCase: 'Productos descatalogados, borrado de cuentas de usuario, purga de endpoints antiguos',
      tips: [
        'Indica a los motores de búsqueda (Googlebot) que eliminen el enlace de inmediato (a diferencia del 404 que reintenta)',
        'Úsalo en vez del 404 si la eliminación es permanente e intencionada',
        'No se espera proporcionar ninguna URL de redirección',
      ]
    },
    411: {
      name: 'Length Required',
      tagline: 'Falta la cabecera Content-Length',
      description: 'El servidor se niega a aceptar la petición sin una cabecera Content-Length definida en las cabeceras de la petición.',
      scenario: 'Un cliente envía una petición POST con cuerpo pero omite la cabecera Content-Length. El servidor la rechaza con 411 para evitar leer un flujo infinito o inválido.',
      useCase: 'Cumplimiento de seguridad, validación estricta de entradas de API',
      tips: [
        'Obligatorio cuando hay un cuerpo de petición y no se usa chunked transfer-encoding',
        'Protece a los servidores contra ciertos ataques de denegación de servicio',
        'La mayoría de librerías de cliente HTTP añaden esta cabecera automáticamente',
      ]
    },
    412: {
      name: 'Precondition Failed',
      tagline: 'Falló una de tus condiciones previas',
      description: 'Una o más condiciones dadas en las cabeceras de la petición se evaluaron como falsas en el servidor. Se utiliza para bloqueo optimista.',
      scenario: 'Un cliente intenta actualizar un archivo pero especifica If-Match: "v1". El archivo ya ha sido actualizado a "v2" por otra persona, por lo que el servidor devuelve 412.',
      useCase: 'Bloqueo optimista, subidas condicionales de archivos, consistencia de caché',
      tips: [
        'Comúnmente usado con cabeceras condicionales: If-Match, If-None-Match, If-Modified-Since',
        'Evita colisiones de escritura (dos usuarios sobrescribiendo cambios cruzados)',
        'Devuelve 412 cuando el estado en el servidor no coincide con el esperado por el cliente',
      ]
    },
    413: {
      name: 'Payload Too Large',
      tagline: 'El cuerpo de la petición es demasiado grande',
      description: 'El servidor se niega a procesar la petición porque la carga útil (payload) es más grande de lo que el servidor está dispuesto o puede procesar.',
      scenario: 'Un usuario intenta subir un archivo de 10 GB a un servicio que solo permite subidas de hasta 100 MB. El servidor aborta la conexión y devuelve 413.',
      useCase: 'Límites de subida de archivos, restricción de tamaño del payload, protección de memoria',
      tips: [
        'El servidor puede cortar la conexión a la mitad para evitar que el cliente siga enviando datos',
        'Especifica los límites en la documentación y en el cuerpo del mensaje de error',
        'Configura adecuadamente las capas proxy (como client_max_body_size en Nginx) para lanzar este error antes',
      ]
    },
    414: {
      name: 'URI Too Long',
      tagline: 'La URL solicitada es demasiado larga',
      description: 'El servidor se niega a atender la petición porque el objetivo de la petición (URL) es más largo de lo que el servidor está dispuesto a interpretar.',
      scenario: 'Un formulario de búsqueda genera una URL con 10,000 caracteres de parámetros de consulta. El servidor rechaza la petición con 414 porque la URL supera el tamaño de su búfer.',
      useCase: 'Defensa contra ataques de desbordamiento de búfer, saneamiento de peticiones',
      tips: [
        'Suele ocurrir por exceso de parámetros de consulta en peticiones GET o ataques de denegación de servicio',
        'Si necesitas enviar grandes cantidades de datos, usa POST en lugar de GET con parámetros de URL',
        'Los servidores tienen límites de tamaño configurables para las URIs (ej. 8KB en Apache/Nginx)',
      ]
    },
    415: {
      name: 'Unsupported Media Type',
      tagline: 'Formato o tipo de medio no soportado',
      description: 'El servidor de origen se niega a atender la petición porque la carga útil está en un formato no soportado por este método en el recurso de destino.',
      scenario: 'Un cliente sube un archivo XML (Content-Type: application/xml) a un endpoint de API que solo acepta JSON (application/json). El servidor responde con 415.',
      useCase: 'Filtro de formato de entrada, validación de payloads en APIs REST',
      tips: [
        'Comprueba la cabecera Content-Type de la petición entrante',
        'Revisa también las cabeceras de codificación (ej. gzip) si no se soporta ese formato de compresión',
        'Indica claramente los tipos soportados en el cuerpo del error',
      ]
    },
    416: {
      name: 'Range Not Satisfiable',
      tagline: 'El rango de bytes solicitado no es válido',
      description: 'El cliente solicitó un rango de bytes que no puede ser satisfecho por el servidor (por ejemplo, el rango comienza después del final del archivo o está fuera de los límites).',
      scenario: 'Un reproductor de video solicita los bytes 5000-6000 de un video, pero el archivo de video solo tiene 4000 bytes en total. El servidor devuelve 416.',
      useCase: 'Validación de fragmentos en streaming, recuperación de errores de descarga',
      tips: [
        'La respuesta debe incluir la cabecera Content-Range indicando el tamaño total del archivo',
        'El cliente debe restablecer su desplazamiento (offset) o pedir el archivo entero ante un 416',
        'Evita que los clientes intenten acceder a partes de memoria no válidas',
      ]
    },
    417: {
      name: 'Expectation Failed',
      tagline: 'No se pudo cumplir la expectativa de la cabecera',
      description: 'La expectativa dada en la cabecera de petición Expect no pudo ser satisfecha por al menos uno de los servidores de destino.',
      scenario: 'Un cliente envía una petición con Expect: 100-continue, pero el balanceador de carga del servidor no admite esta extensión y rechaza la petición con 417.',
      useCase: 'Negociación de protocolos proxy, comprobación de extensiones HTTP',
      tips: [
        'Mayormente relacionado con la cabecera "Expect: 100-continue"',
        'Si un proxy intermedio no puede cumplir con la expectativa, debe devolver este estado',
        'Poco común en el desarrollo web moderno',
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
    421: {
      name: 'Misdirected Request',
      tagline: 'Petición dirigida a un servidor incapaz de responder',
      description: 'La petición se dirigió a un servidor que no puede producir una respuesta (por ejemplo, debido a la reutilización de conexiones en diferentes hosts).',
      scenario: 'Un navegador intenta reutilizar una conexión HTTP/2 existente para un dominio diferente, pero el certificado SSL del servidor no cubre el nuevo dominio. El servidor devuelve 421.',
      useCase: 'Control de reutilización de conexiones TLS, gestión de multiplexación HTTP/2',
      tips: [
        'Común en HTTP/2 e HTTP/3, donde una sola conexión TCP/UDP atiende a varios dominios',
        'Indica al cliente que debe abrir una nueva conexión para el host solicitado',
        'Garantiza la seguridad y la correcta verificación del SNI',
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
    423: {
      name: 'Locked',
      tagline: 'El recurso está bloqueado y es inaccesible',
      description: 'El recurso de origen o destino de un método está bloqueado. Se utiliza en el protocolo WebDAV para bloquear archivos mientras se editan.',
      scenario: 'Un usuario intenta editar un documento en línea que actualmente está extraído y bloqueado por otro autor. El servidor devuelve 423.',
      useCase: 'Bloqueo de documentos en colaboración, control de concurrencia en sistemas de archivos',
      tips: [
        'Definido en las extensiones WebDAV (RFC 4918)',
        'Indica que hay un bloqueo de edición concurrente activo',
        'Espera o adquiere el token de bloqueo antes de realizar modificaciones',
      ]
    },
    424: {
      name: 'Failed Dependency',
      tagline: 'Falló la dependencia, petición abortada',
      description: 'El método no se pudo realizar en el recurso porque la acción solicitada dependía de otra acción y esa acción falló. Se utiliza en WebDAV.',
      scenario: 'En una petición por lotes de WebDAV, falla la creación de una carpeta. En consecuencia, los archivos dentro de esa carpeta no pueden crearse y devuelven 424.',
      useCase: 'Procesamiento de transacciones por lotes, comandos WebDAV de archivos',
      tips: [
        'Suele ocurrir en transacciones con múltiples comandos donde falla un paso previo',
        'Ahorra procesamiento al propagar el fallo inmediatamente',
        'Común en el diseño de APIs que ejecutan lotes complejos de tareas',
      ]
    },
    425: {
      name: 'Too Early',
      tagline: 'Petición enviada demasiado pronto sobre TLS',
      description: 'El servidor no está dispuesto a arriesgarse a procesar una petición que podría ser repetida (por ejemplo, durante el saludo de datos tempranos de TLS).',
      scenario: 'Un cliente envía una petición POST utilizando TLS 1.3 Early Data. El servidor la rechaza con 425 para evitar posibles ataques de repetición.',
      useCase: 'Prevención de ataques de repetición, seguridad en handshakes TLS 1.3',
      tips: [
        'Introducido en la RFC 8470 para combatir ataques de repetición en TLS 1.3 0-RTT',
        'Los clientes deberían reintentar esto automáticamente sobre una conexión TLS normal',
        'Evita procesar peticiones que alteren el estado (POST/PUT) en los datos tempranos del saludo',
      ]
    },
    426: {
      name: 'Upgrade Required',
      tagline: 'Se requiere actualizar a un protocolo más nuevo',
      description: 'El servidor se niega a realizar la petición utilizando el protocolo actual, pero podría estar dispuesto a hacerlo después de que el cliente se actualice a un protocolo diferente.',
      scenario: 'Una API requiere HTTP/2. Un cliente se conecta usando HTTP/1.1. El servidor responde con 426 y una cabecera Upgrade que contiene "HTTP/2.0".',
      useCase: 'Imposición de HTTP/2 o WebSockets, conexiones exclusivas seguras',
      tips: [
        'La respuesta DEBE incluir una cabecera Upgrade que indique los protocolos requeridos',
        'Usado principalmente para forzar HTTPS o versiones más altas de HTTP',
        'Diferente del estado 101 (donde el servidor acepta actualizar el protocolo)',
      ]
    },
    428: {
      name: 'Precondition Required',
      tagline: 'El servidor requiere una petición condicional',
      description: 'El servidor de origen requiere que la petición sea condicional. Evita el problema de la \'actualización perdida\', donde un cliente obtiene el estado de un recurso, lo modifica y lo vuelve a subir, mientras un tercero ha modificado el estado en el intermedio.',
      scenario: 'Un servidor requiere que todas las peticiones PUT incluyan una cabecera If-Match para garantizar que los clientes no sobrescriban los cambios de los demás. Rechaza las peticiones sin ella usando 428.',
      useCase: 'Prevención de condiciones de carrera, control obligatorio de concurrencia',
      tips: [
        'Evita condiciones de carrera / "actualizaciones perdidas" entre múltiples redactores',
        'El cliente debe proporcionar cabeceras como If-Match o If-Unmodified-Since',
        'Mejora la integridad en la manipulación de recursos RESTful',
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
    431: {
      name: 'Request Header Fields Too Large',
      tagline: 'Tus cabeceras son demasiado grandes',
      description: 'El servidor se niega a procesar la petición porque un campo de cabecera individual, o todas las cabeceras en conjunto, son demasiado grandes.',
      scenario: 'Un cliente ha acumulado demasiadas cookies a lo largo del tiempo, lo que hace que la cabecera Cookie supere los 16 KB. El servidor rechaza la petición con 431.',
      useCase: 'Seguridad de servidor web, prevención de desbordamiento en búfer de cabeceras',
      tips: [
        'Suele ocurrir por exceso de cookies acumuladas o tokens OAuth muy grandes',
        'Borrar las cookies del navegador suele solucionar el problema para el usuario',
        'Los servidores web tienen límites de tamaño configurables para las cabeceras',
      ]
    },
    451: {
      name: 'Unavailable For Legal Reasons',
      tagline: 'Bloqueado debido a demandas legales',
      description: 'El operador del servidor ha recibido una demanda legal para denegar el acceso a un recurso o conjunto de recursos. Es una referencia a Fahrenheit 451.',
      scenario: 'Un sitio web de noticias recibe una orden de un tribunal local para bloquear el acceso a un artículo específico dentro de cierto país. Los usuarios de ese país reciben un estado 451.',
      useCase: 'Cumplimiento de geobloqueo, mandatos judiciales, reclamaciones de derechos de autor/DMCA',
      tips: [
        'Llamado así por la novela Fahrenheit 451',
        'Debería incluir en el cuerpo una explicación de la autoridad legal y los motivos del bloqueo',
        'Permite a los buscadores indexar que el bloqueo es por razones legales y no por un error técnico',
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
    501: {
      name: 'Not Implemented',
      tagline: 'Aún no soportamos esta acción',
      description: 'El servidor no admite la funcionalidad requerida para cumplir con la petición. Esta es la respuesta adecuada cuando el servidor no reconoce el método de la petición.',
      scenario: 'Un cliente envía una petición PATCH a un servidor de archivos estáticos simple que solo admite GET y POST. El servidor devuelve 501.',
      useCase: 'Endpoints de API no implementados, métodos HTTP no soportados',
      tips: [
        'Diferente de 405 Method Not Allowed (405 indica que el servidor conoce el método pero lo prohíbe en ese recurso; 501 indica que el servidor no lo soporta en absoluto)',
        'Sugiere una funcionalidad futura o la falta de extensiones de protocolo',
        'Buena respuesta por defecto para stubs o esqueletos de desarrollo de APIs',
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
      description: 'El servidor no puede manejar la petición temporalmente, generalmente debido a mantenimiento o sobrecarga. Include una cabecera Retry-After si se espera que el tiempo de inactividad sea breve.',
      scenario: 'El servidor está en mantenimiento programado a las 2 AM. Todas las peticiones devuelven 503 con una cabecera Retry-After que indica cuándo se reanudará el servicio.',
      useCase: 'Ventanas de mantenimiento, sobrecarga del servidor, patrón de interruptor (circuit breaker)',
      tips: [
        'Incluye Retry-After para indicar a los clientes cuándo reintentar',
        'Utilízalo para ventanas de mantenimiento programadas',
        'No se almacena en caché por defecto — las CDNs solo la guardan con cabeceras Cache-Control explícitas',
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
    },
    505: {
      name: 'HTTP Version Not Supported',
      tagline: 'Versión de HTTP no soportada',
      description: 'El servidor no admite, o se niega a admitir, la versión principal de HTTP que se utilizó en el mensaje de la petición.',
      scenario: 'Un cliente intenta utilizar HTTP/3 en un servidor que solo admite HTTP/1.1 y HTTP/2. El servidor responde con 505.',
      useCase: 'Control de versiones del protocolo, entornos de servidor heredados',
      tips: [
        'Indica incompatibilidad de protocolo entre el cliente y el servidor',
        'Los proxies inversos modernos (como Cloudflare o Nginx) manejan esto automáticamente',
        'Comprueba los ajustes del protocolo HTTP del cliente si ocurre este error',
      ]
    },
    506: {
      name: 'Variant Also Negotiates',
      tagline: 'Negociación de contenido circular detectada',
      description: 'La negociación de contenido transparente para la petición da como resultado una referencia circular, lo que hace que el recurso elegido sea un negociador inapropiado.',
      scenario: 'El servidor está mal configurado de modo que una representación solicitada de una página apunta a su vez a un endpoint de negociación, causando un bucle infinito. El servidor rompe el bucle y devuelve 506.',
      useCase: 'Depuración de negociación de contenido, protección de configuración de servidores',
      tips: [
        'Definido en la RFC 2295 (Negociación de Contenido Transparente)',
        'Indica un error de configuración del servidor en las reglas de negociación',
        'Revisa la configuración de negociación de contenidos de tu servidor para resolverlo',
      ]
    },
    507: {
      name: 'Insufficient Storage',
      tagline: 'Sin espacio de disco o almacenamiento',
      description: 'El servidor no puede almacenar la representación necesaria para completar la petición. Se utiliza en WebDAV.',
      scenario: 'Un usuario intenta subir un archivo a un servicio de almacenamiento en la nube, pero la partición del servidor está completamente llena. El servidor devuelve 507.',
      useCase: 'Límite de cuota de disco, administración de servidores de almacenamiento',
      tips: [
        'Definido en las extensiones WebDAV (RFC 4918)',
        'Indica un error por almacenamiento del lado del servidor o disco físico lleno',
        'Revisa el espacio en disco del servidor, las cuotas o el estado de montaje de particiones',
      ]
    },
    508: {
      name: 'Loop Detected',
      tagline: 'Bucle infinito detectado en la operación',
      description: 'El servidor terminó una operación porque encontró un bucle infinito mientras procesaba una petición WebDAV con "Depth: infinity".',
      scenario: 'Un cliente WebDAV intenta copiar una carpeta dentro de una de sus propias subcarpetas. El servidor de origen detecta la recursividad infinita y aborta con 508.',
      useCase: 'Protección de sistemas de archivos recursivos, fiabilidad de servidores WebDAV',
      tips: [
        'Definido en las extensiones de WebDAV (RFC 5842)',
        'Protege los servidores de bucles infinitos durante ejecuciones recursivas',
        'Asegúrate de que los enlaces de directorios no formen un ciclo',
      ]
    },
    510: {
      name: 'Not Extended',
      tagline: 'Se requieren extensiones adicionales',
      description: 'Se requieren más extensiones en la petición para que el servidor pueda cumplirla.',
      scenario: 'Una API requiere una cabecera de extensión de autenticación específica que el cliente no envió. El servidor devuelve 510 para indicar que la petición debe ampliarse.',
      useCase: 'Validación de extensiones de protocolo/middleware',
      tips: [
        'Definido en el Marco de Extensión HTTP (RFC 2774)',
        'Se usa para indicar que el servidor requiere más extensiones de protocolo para procesar la petición',
        'Rara vez se utiliza hoy en día en entornos de producción',
      ]
    },
    511: {
      name: 'Network Authentication Required',
      tagline: 'Inicia sesión primero en la red',
      description: 'El cliente necesita autenticarse para obtener acceso a la red. Se utiliza por proxies de interceptación para controlar el acceso a la red (por ejemplo, portales cautivos de Wi-Fi).',
      scenario: 'Un usuario se conecta al punto de acceso Wi-Fi de un aeropuerto e intenta cargar una página. El portal cautivo intercepta la petición y devuelve 511, redirigiéndolo al formulario de inicio de sesión.',
      useCase: 'Portales cautivos de Wi-Fi, control de acceso de red, intercepciones de muro de pago',
      tips: [
        'Definido en la RFC 6585 para permitir que los portales cautivos indiquen su presencia de forma estándar',
        'La respuesta debería redirigir a una página web de aceptación o inicio de sesión',
        'Ayuda a los comprobadores de red de los sistemas operativos a identificar portales cautivos',
      ]
    }
  }
};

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

