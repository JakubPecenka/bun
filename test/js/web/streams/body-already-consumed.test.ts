import { expect, test } from "bun:test";

test("ReadableStream.text() on consumed Response body throws instead of crashing", async () => {
  const resp = new Response("Hello");
  const body = resp.body!;
  // Consume the body via Response.bytes()
  await resp.bytes();
  // Calling text() on the now-consumed stream should throw, not crash
  expect(() => body.text()).toThrow("Body already consumed");
});
