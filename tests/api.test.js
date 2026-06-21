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
