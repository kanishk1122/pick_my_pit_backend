const assert = require("node:assert/strict");
const { test } = require("node:test");
const express = require("express");

test("Express recognizes loopback addresses as trusted proxies", () => {
  const app = express();
  app.set("trust proxy", "loopback");

  const trustProxy = app.get("trust proxy fn");
  assert.equal(trustProxy("127.0.0.1"), true);
  assert.equal(trustProxy("::1"), true);
  assert.equal(trustProxy("192.0.2.1"), false);
});
