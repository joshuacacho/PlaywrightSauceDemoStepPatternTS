# Rules for `.env.example`

- Include every variable the code needs (`process.env.X` or `requireEnv('X')`), so the file stays the single list of what's required. When you add a new variable to the code, add it to `.env.example` too.
- Use empty values or obvious placeholders (`SAUCE_PASSWORD=`, `API_KEY=your-key-here`), never real credentials.
- For SauceDemo, `secret_sauce` is a public demo password, so putting it as the value would be harmless, but leaving it blank keeps the habit right for real apps.