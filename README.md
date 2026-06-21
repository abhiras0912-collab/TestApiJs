# API Fetch Test

Minimal Node project that demonstrates automating an API test using `fetch` against `https://jsonplaceholder.typicode.com/todos/1`.

Quick start:

```powershell
cd api-fetch-test
npm install
npm test
```

Files:
- `src/index.js` - small function that fetches the sample API
- `tests/api.test.js` - Jest tests that call the function
- `tests/setupFetch.js` - sets up global `fetch` using `cross-fetch`
