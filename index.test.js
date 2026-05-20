const add = require('./index');

test('1 + 2 が 3 になること', () => {
  expect(add(1, 2)).toBe(3);
});
