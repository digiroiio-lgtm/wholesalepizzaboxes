import assert from "node:assert/strict";
import { test } from "node:test";
import { parseRequest } from "./request.ts";

const who = { name: "Ann", company: "Acme", email: "ann@acme.test", role: "Distributor or importer", quantity: "40,000" };
const quote = { ...who, product: "Pizza boxes, plain", supply: "Not sure yet", sizes: "16", destination: "08810" };
const samples = { ...who, needs: ["samples"], sampleSizes: ["16 inch"], sampleTypes: ["Kraft, B-flute"], sampleAddress: "1 Main St, Dayton NJ 08810" };
const bid = { ...quote, needs: ["bid"], bidDue: "2027-02-01", term: "12 months", vendorRole: "Main vendor" };

test("a form without needs is still a quote", () => assert.match((parseRequest(quote) as { subject: string }).subject, /^Quote: Acme/));
test("samples do not ask for quote fields", () => {
  const r = parseRequest(samples) as { subject: string; text: string };
  assert.match(r.subject, /^Samples/);
  assert.match(r.text, /Kraft, B-flute/);
  assert.doesNotMatch(r.text, /Destination port/);
});
test("samples need an address, a size and a type", () => {
  for (const k of ["sampleAddress", "sampleSizes", "sampleTypes"]) assert.match((parseRequest({ ...samples, [k]: k === "sampleAddress" ? "" : [] }) as { error: string }).error, /Please fill in/);
  assert.match((parseRequest({ ...samples, sampleTypes: ["a", "b", "c", "d", "e"] }) as { error: string }).error, /up to 4/);
});
test("a bid shows its due date in the subject", () => {
  assert.match((parseRequest(bid) as { subject: string }).subject, /^Bid due 2027-02-01/);
  assert.match((parseRequest({ ...bid, bidDue: "" }) as { error: string }).error, /bid due date/);
});
test("needs can be combined, and an empty choice is refused", () => {
  assert.match((parseRequest({ ...bid, ...samples, needs: ["bid", "samples"] }) as { subject: string }).subject, /^Samples \+ Bid due/);
  assert.match((parseRequest({ ...quote, needs: [] }) as { error: string }).error, /choose/);
});
test("header injection, bad email and bots are handled", () => {
  assert.doesNotMatch((parseRequest({ ...quote, company: "A\r\nBcc: x@y.z" }) as { subject: string }).subject, /[\r\n]/);
  assert.match((parseRequest({ ...quote, email: "x" }) as { error: string }).error, /email/);
  assert.deepEqual(parseRequest({ website: "x" }), { spam: true });
  assert.ok("error" in parseRequest(null));
});
