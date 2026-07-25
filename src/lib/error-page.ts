export function renderErrorPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>PRANA — Server Error</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #F7F2EA; color: #2B2623; display: flex; items-center: center; justify-content: center; height: 100vh; margin: 0; }
    .card { background: #FFFDF9; padding: 2rem; border-radius: 1.5rem; text-align: center; max-width: 400px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
    h1 { color: #A88567; margin-bottom: 0.5rem; }
  </style>
</head>
<body>
  <div class="card">
    <h1>PRANA</h1>
    <p>Something unexpected occurred on the server. Please try refreshing.</p>
  </div>
</body>
</html>`;
}
