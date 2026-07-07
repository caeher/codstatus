// Redirect root / → /en for static export compatibility
// Since we can't use middleware with output: "export", we use a client-side meta refresh.
export default function RootPage() {
  return (
    <html>
      <head>
        <meta httpEquiv="refresh" content="0; url=/en" />
        <title>Redirecting...</title>
      </head>
      <body />
    </html>
  )
}
