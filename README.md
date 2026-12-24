# Vitest browser mode: an uncaught error is lost when a test stubs `WebSocket`

```sh
npm ci
npx playwright install chromium
npx vitest run stub-restored   # exits 0, "boom" is never printed
npx vitest run stub-left       # about 60 s, then "Cannot connect to the server in 60 seconds"
```

Seen on 5.2.0-beta.3. On 5.1.2 the first run exits 1 and prints `Error: boom`, and the second passes in under 2 s. To compare, set the three Vitest packages to 5.1.2 and run `npm install`.
