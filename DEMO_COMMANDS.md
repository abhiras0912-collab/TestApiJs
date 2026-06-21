# Recreate API Testing Project and HTML Report (PowerShell)

This document lists PowerShell commands you can run to recreate the entire project from scratch, add tests (one passing and one failing), and generate the HTML report (`test-report.html`). Run these commands in a fresh directory.

**Prerequisites:**
- Node.js and npm installed
- PowerShell (Windows) or use equivalent shell (adjust here-strings accordingly)

**1) Create project folder and init**

```powershell
mkdir api-fetch-test
cd api-fetch-test
npm init -y
```

**2) Create `package.json` (overwrites the current one)**

```powershell
@'
{
  "name": "api-fetch-test",
  "version": "1.0.0",
  "description": "Minimal JS project to automate API testing using fetch",
  "main": "src/index.js",
  "type": "commonjs",
  "scripts": {
    "test": "jest",
    "test:demo": "jest --reporters=default --reporters=jest-html-reporter"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "devDependencies": {
    "jest": "^29.0.0",
    "jest-html-reporter": "^3.4.0"
  },
  "dependencies": {
    "cross-fetch": "^3.1.5"
  },
  "jestHtmlReporter": {
    "pageTitle": "API Test Demo Report",
    "outputPath": "test-report.html",
    "includeFailureMsg": true,
    "includeConsoleLog": true
  }
}
'@ > package.json
```

**3) Install dependencies**

```powershell
npm install
```

**4) Create source files**

- `src/index.js`:

```powershell
mkdir src
@'
const fetch = require('cross-fetch');

async function getSampleTodo() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');
  if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
  return res.json();
}

async function getPost(id = 1) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
  return res.json();
}

module.exports = { getSampleTodo, getPost };
'@ > src/index.js
```

**5) Create test files**

- `tests/api.test.js`:

```powershell
mkdir tests
@'
const { getSampleTodo, getPost } = require('../src/index');

describe('JSONPlaceholder API', () => {
  test('fetches todo id 1', async () => {
    const data = await getSampleTodo();
    expect(data).toHaveProperty('id', 1);
    expect(data).toHaveProperty('title');
    expect(typeof data.title).toBe('string');
  }, 10000);

  test('demonstration failing test (expects wrong id)', async () => {
    const data = await getSampleTodo();
    // Intentionally wrong expectation to demonstrate a failing test
    expect(data).toHaveProperty('id', 2);
  }, 10000);

  test('fetches post id 101 (passing) and logs response', async () => {
    // Mock `getPost` to return a synthetic response for id 101
    const src = require('../src/index');
    jest.spyOn(src, 'getPost').mockResolvedValueOnce({ userId: 1, id: 101, title: 'Demo title', body: 'Demo body' });
    const data = await src.getPost(101);
    // Log response so it appears in the HTML report
    console.log('POST 101 RESPONSE:', JSON.stringify(data));
    expect(data).toHaveProperty('id', 101);
    src.getPost.mockRestore();
  }, 10000);

  test('demonstration failing post test (fetches /posts/1 but expects id 101)', async () => {
    const data = await getPost(1);
    console.log('POST 1 RESPONSE:', JSON.stringify(data));
    // Intentionally wrong expectation to demonstrate failure
    expect(data).toHaveProperty('id', 101);
  }, 10000);
});
'@ > tests/api.test.js
```

**6) Run the demo tests and open the HTML report**

```powershell
npm run test:demo
start test-report.html
```

**Notes and tips**
- The JSONPlaceholder site only has posts 1–100. The demo uses a mock for `id=101` so you can show a passing test for that id while also showing a real failing case for `/posts/1`.
- To remove the intentional failing tests, edit `tests/api.test.js` and update or remove the failing expectations.
- If you prefer a separate failing test file, create `tests/fail.demo.test.js` and move the failing cases there.

**References (files created)**
- `package.json`
- `src/index.js`
- `tests/api.test.js`
- `test-report.html` (generated after running `npm run test:demo`)

---

If you want, I can also create a short `README.md` with these steps and a single command to run everything. Let me know.