import assert from "node:assert/strict";
import { afterEach, mock, test } from "node:test";
import nodemailer from "nodemailer";
import { POST } from "../api/contact.ts";

const valid = {
  name: "Rina",
  email: "rina@example.com",
  subject: "Hello\nthere",
  message: "<b>We would like to talk</b>",
};
const send = (body) =>
  POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );

console.error = () => {};
let login;
let sent;
const fakeGmail = (error) => {
  process.env.GMAIL_APP_PASSWORD = "abcd efgh ijkl mnop";
  sent = undefined;
  mock.method(nodemailer, "createTransport", (options) => ({
    sendMail: async (mail) => {
      if (error) throw error;
      login = options.auth;
      sent = mail;
    },
  }));
};
afterEach(() => {
  mock.restoreAll();
  delete process.env.GMAIL_APP_PASSWORD;
});

test("sends a valid message as plain text", async () => {
  fakeGmail();
  assert.equal((await send(valid)).status, 200);
  assert.equal(login.pass, "abcdefghijklmnop");
  assert.equal(sent.from.address, login.user);
  assert.equal(sent.to, login.user);
  assert.equal(sent.replyTo.address, valid.email);
  assert.equal(sent.subject, "Hello there");
  assert.ok(sent.text.includes(valid.message));
  assert.equal(sent.html, undefined);
});

test("rejects bad input without sending", async () => {
  fakeGmail();
  for (const body of [
    "not json",
    {},
    { ...valid, email: "nope" },
    { ...valid, message: "x".repeat(5001) },
  ])
    assert.equal((await send(body)).status, 400);
  assert.equal(sent, undefined);
});

test("reports a missing password and Gmail failures", async () => {
  assert.equal((await send(valid)).status, 500);
  fakeGmail(new Error("Invalid login"));
  assert.equal((await send(valid)).status, 502);
});
