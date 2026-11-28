export function GET() {
  const body = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title>Service temporarily unavailable | BINZEO</title>
  </head>
  <body>
    <main>
      <p>BINZEO · 500</p>
      <h1>Service temporarily unavailable</h1>
      <p>Please try again in a little while.</p>
      <p><a href="/">Return to BINZEO home</a></p>
    </main>
  </body>
</html>`;

  return new Response(body, {
    status: 500,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
