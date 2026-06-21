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
