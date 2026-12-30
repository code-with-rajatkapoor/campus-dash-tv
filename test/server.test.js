"use strict";

const { after, before, test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "campus-dash-test-"));
process.env.DATA_DIR = dataDir;
const { app } = require("../server");

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
  fs.rmSync(dataDir, { recursive: true, force: true });
});

test("GET /api/data returns the initial dashboard data", async () => {
  const response = await fetch(`${baseUrl}/api/data`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.success, true);
  assert.equal(body.data.attendance.attended, 30);
  assert.equal(body.data.attendance.total, 36);
  assert.equal(body.data.notes.length, 2);
});

test("POST /api/notes rejects blank notes and persists valid notes", async () => {
  const invalidResponse = await fetch(`${baseUrl}/api/notes`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: "   " })
  });
  assert.equal(invalidResponse.status, 400);

  const validResponse = await fetch(`${baseUrl}/api/notes`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text: "  Review lecture notes  " })
  });
  const body = await validResponse.json();

  assert.equal(validResponse.status, 200);
  assert.equal(body.notes.at(-1), "Review lecture notes");

  const dataResponse = await fetch(`${baseUrl}/api/data`);
  const dataBody = await dataResponse.json();
  assert.equal(dataBody.data.notes.at(-1), "Review lecture notes");
});

test("POST /api/exam rejects an invalid date", async () => {
  const response = await fetch(`${baseUrl}/api/exam`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "Final exam", target: "not-a-date" })
  });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    success: false,
    error: "Exam date must be a valid date."
  });
});
