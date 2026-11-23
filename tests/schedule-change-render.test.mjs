import assert from "node:assert/strict";
import { test } from "node:test";

const url = process.env.WY_EMAIL_TEST_URL ?? "http://127.0.0.1:3012/api/render";
const single = "schedule_change_single";
const multi = "schedule_change_multi";
const detailsLink = "https://joga.yoga/account/bookings/052a7e05-5db2-485f-a83d-07f19a40946c";
const listLink = "https://joga.yoga/account/bookings";

const summer = {
  changeType: "cancelled",
  date: "2026-09-03T23:30:00+02:00",
  endTime: "2026-09-04T00:30:00+02:00",
};
const winter = {
  changeType: "rescheduled",
  date: "2026-11-23T22:15:00Z",
  oldStartTime: "2026-11-23T21:15:00Z",
  newStartTime: "2026-11-23T22:15:00Z",
  endTime: "2026-11-23T23:15:00Z",
};

async function render(templateName, templateData, expectedStatus = 200) {
  const secret = process.env.RENDER_SECRET_KEY;
  assert.ok(secret, "Set the same RENDER_SECRET_KEY on the local renderer and test process.");
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", "x-render-secret": secret },
    body: JSON.stringify({ templateName, templateData }),
    signal: AbortSignal.timeout(30_000),
  });
  const result = await response.json();
  assert.equal(response.status, expectedStatus, result.error);
  return result;
}

function assertButton(html, label, href) {
  const buttons = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].filter(([, , content]) => {
    const text = content
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<[^>]*>/g, "")
      .replace(/[\u200B\uFEFF]/g, "")
      .trim();
    return text === label;
  });
  assert.equal(buttons.length, 1, label);
  assert.equal(buttons[0][1].match(/\bhref="([^"]*)"/)?.[1], href);
}

test("single cancellation renders the exact booking CTA and the summer Warsaw slot", async () => {
  const { html } = await render(single, {
    ...summer,
    classTitle: "Joga",
    scheduleLink: detailsLink,
    scheduleLinkLabel: "Zobacz rezerwację",
  });
  assertButton(html, "Zobacz rezerwację", detailsLink);
  assert.match(html, />23:30</);
  assert.match(html, /3 września/);
  assert.match(html, /60 min/);
});

test("multiple changes render the booking-list CTA and both Warsaw dates and times", async () => {
  const { html } = await render(multi, {
    sessions: [summer, winter],
    scheduleLink: listLink,
    scheduleLinkLabel: "Moje rezerwacje",
  });
  assertButton(html, "Moje rezerwacje", listLink);
  assert.match(html, /3 września/);
  assert.match(html, /23 listopada/);
  assert.match(html, />23:30</);
  assert.match(html, />22:15</);
  assert.match(html, />23:15</);
});

for (const [name, data] of [
  [single, summer],
  [multi, { sessions: [summer, winter] }],
]) {
  test(name + " keeps the default CTA when the label is omitted", async () => {
    const { html } = await render(name, { ...data, scheduleLink: listLink });
    assertButton(html, "Zobacz grafik", listLink);
  });

  test(name + " validates the optional label as a string", async () => {
    const result = await render(
      name,
      { ...data, scheduleLink: listLink, scheduleLinkLabel: 5 },
      400,
    );
    assert.deepEqual(result.details, ["scheduleLinkLabel must be a string or null"]);
  });
}
