// El endpoint de captura de email: 503 sin destino configurado, 400 con un email
// inválido y un POST JSON transparente cuando NEWSLETTER_ENDPOINT existe.
// Sin red: `fetch` se reemplaza por un espía.

import { test } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../src/app/api/subscribe/route.ts";

function request(body: unknown, ip = "203.0.113.1"): Request {
  return new Request("https://getcloakview.com/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify(body),
  });
}

type Call = { url: string; init: RequestInit };

function stubFetch(response: Response) {
  const calls: Call[] = [];
  const original = globalThis.fetch;
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(input), init: init ?? {} });
    return response;
  }) as typeof fetch;
  return { calls, restore: () => void (globalThis.fetch = original) };
}

function clearEnv() {
  delete process.env.NEWSLETTER_ENDPOINT;
  delete process.env.NEWSLETTER_API_KEY;
  delete process.env.NEWSLETTER_EMAIL_FIELD;
  delete process.env.NEWSLETTER_AUTH_SCHEME;
  delete process.env.NEWSLETTER_METADATA_FIELD;
}

test("sin NEWSLETTER_ENDPOINT responde 503 y no rompe nada", async () => {
  clearEnv();
  const response = await POST(request({ email: "someone@example.com" }));
  assert.equal(response.status, 503);
  const body = (await response.json()) as { error: string; message: string };
  assert.equal(body.error, "not-configured");
  assert.match(body.message, /NEWSLETTER_ENDPOINT/);
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("un email inválido no se reenvía al proveedor", async () => {
  clearEnv();
  process.env.NEWSLETTER_ENDPOINT = "https://api.example.test/subscribers";
  const spy = stubFetch(Response.json({ ok: true }));
  try {
    for (const email of ["", "nope", "a@b", "a b@example.com", 42]) {
      const response = await POST(request({ email }, "203.0.113.9"));
      assert.equal(response.status, 400);
      assert.equal(((await response.json()) as { error: string }).error, "invalid-email");
    }
    assert.equal(spy.calls.length, 0);
  } finally {
    spy.restore();
    clearEnv();
  }
});

test("reenvía el email al proveedor como POST JSON y normaliza el caso", async () => {
  clearEnv();
  process.env.NEWSLETTER_ENDPOINT = "https://api.example.test/subscribers";
  process.env.NEWSLETTER_API_KEY = "test-key";
  const spy = stubFetch(Response.json({ ok: true }, { status: 201 }));
  try {
    const response = await POST(request({ email: "  Someone@Example.COM ", locale: "es" }));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true });
    assert.equal(spy.calls.length, 1);
    assert.equal(spy.calls[0].url, "https://api.example.test/subscribers");
    assert.equal(spy.calls[0].init.method, "POST");
    const headers = spy.calls[0].init.headers as Record<string, string>;
    assert.equal(headers.Authorization, "Bearer test-key");
    assert.deepEqual(JSON.parse(String(spy.calls[0].init.body)), {
      email: "someone@example.com",
      locale: "es",
      source: "getcloakview.com",
    });
  } finally {
    spy.restore();
    clearEnv();
  }
});

test("NEWSLETTER_EMAIL_FIELD cambia el nombre del campo (Buttondown)", async () => {
  clearEnv();
  process.env.NEWSLETTER_ENDPOINT = "https://api.buttondown.test/v1/subscribers";
  process.env.NEWSLETTER_EMAIL_FIELD = "email_address";
  const spy = stubFetch(Response.json({ ok: true }));
  try {
    const response = await POST(request({ email: "one@example.com" }, "203.0.113.20"));
    assert.equal(response.status, 200);
    const sent = JSON.parse(String(spy.calls[0].init.body)) as Record<string, string>;
    assert.equal(sent.email_address, "one@example.com");
    assert.equal(sent.email, undefined);
  } finally {
    spy.restore();
    clearEnv();
  }
});

test("NEWSLETTER_AUTH_SCHEME cambia el esquema (Buttondown usa Token)", async () => {
  clearEnv();
  process.env.NEWSLETTER_ENDPOINT = "https://api.buttondown.test/v1/subscribers";
  process.env.NEWSLETTER_API_KEY = "bd-key";
  process.env.NEWSLETTER_AUTH_SCHEME = "Token";
  const spy = stubFetch(Response.json({ ok: true }, { status: 201 }));
  try {
    const response = await POST(request({ email: "three@example.com" }, "203.0.113.40"));
    assert.equal(response.status, 200);
    const headers = spy.calls[0].init.headers as Record<string, string>;
    assert.equal(headers.Authorization, "Token bd-key");
  } finally {
    spy.restore();
    clearEnv();
  }
});

test("NEWSLETTER_METADATA_FIELD anida locale y source (Buttondown rechaza extras)", async () => {
  clearEnv();
  process.env.NEWSLETTER_ENDPOINT = "https://api.buttondown.test/v1/subscribers";
  process.env.NEWSLETTER_EMAIL_FIELD = "email_address";
  process.env.NEWSLETTER_METADATA_FIELD = "metadata";
  const spy = stubFetch(Response.json({ ok: true }, { status: 201 }));
  try {
    const response = await POST(request({ email: "four@example.com", locale: "en" }, "203.0.113.50"));
    assert.equal(response.status, 200);
    const sent = JSON.parse(String(spy.calls[0].init.body)) as Record<string, unknown>;
    assert.equal(sent.email_address, "four@example.com");
    assert.equal(sent.locale, undefined);
    assert.deepEqual(sent.metadata, { locale: "en", source: "getcloakview.com" });
  } finally {
    spy.restore();
    clearEnv();
  }
});

test("un error del proveedor sale como 502, no como éxito", async () => {
  clearEnv();
  process.env.NEWSLETTER_ENDPOINT = "https://api.example.test/subscribers";
  const spy = stubFetch(new Response("boom", { status: 500 }));
  try {
    const response = await POST(request({ email: "two@example.com" }, "203.0.113.30"));
    assert.equal(response.status, 502);
    assert.equal(((await response.json()) as { error: string }).error, "upstream-error");
  } finally {
    spy.restore();
    clearEnv();
  }
});

test("list=windows viaja como metadato windows-waitlist; valores desconocidos se descartan", async () => {
  clearEnv();
  process.env.NEWSLETTER_ENDPOINT = "https://api.buttondown.test/v1/subscribers";
  process.env.NEWSLETTER_EMAIL_FIELD = "email_address";
  process.env.NEWSLETTER_METADATA_FIELD = "metadata";
  const spy = stubFetch(Response.json({ ok: true }, { status: 201 }));
  try {
    const ok = await POST(
      request({ email: "win@example.com", locale: "es", list: "windows" }, "203.0.113.60"),
    );
    assert.equal(ok.status, 200);
    const sent = JSON.parse(String(spy.calls[0].init.body)) as Record<string, unknown>;
    assert.deepEqual(sent.metadata, {
      locale: "es",
      source: "getcloakview.com",
      list: "windows-waitlist",
    });

    const bogus = await POST(
      request({ email: "win2@example.com", list: "texto-libre" }, "203.0.113.61"),
    );
    assert.equal(bogus.status, 200);
    const sent2 = JSON.parse(String(spy.calls[1].init.body)) as Record<string, unknown>;
    assert.deepEqual(sent2.metadata, { locale: "en", source: "getcloakview.com" });
  } finally {
    spy.restore();
    clearEnv();
  }
});

test("provider errors log only the allowlisted code, never provider detail or PII", async () => {
  clearEnv();
  process.env.NEWSLETTER_ENDPOINT = "https://api.example.test/subscribers";
  const originalError = console.error;
  const logs: string[] = [];
  console.error = (...args: unknown[]) => logs.push(args.map(String).join(" "));
  try {
    for (const [i, code] of ["newsletter_not_accepting_subscribers", "pii@example.com"].entries()) {
      const spy = stubFetch(Response.json({ code, detail: "secret detail", email: "pii@example.com" }, { status: 400 }));
      try {
        const result = await POST(request({ email: "test@example.com" }, `203.0.113.${70 + i}`));
        assert.equal(result.status, 502);
        assert.deepEqual(await result.json(), { error: "upstream-error" });
      } finally {
        spy.restore();
      }
    }
    assert.deepEqual(logs, [
      "[subscribe] provider responded 400 code=newsletter_not_accepting_subscribers",
      "[subscribe] provider responded 400 code=unknown",
    ]);
  } finally {
    console.error = originalError;
    clearEnv();
  }
});

test("Buttondown receives only Vercel's valid visitor IP, never client-supplied IP or generic-provider data", async () => {
  clearEnv();
  const originalVercel = process.env.VERCEL;
  process.env.VERCEL = "1";
  process.env.NEWSLETTER_EMAIL_FIELD = "email_address";
  process.env.NEWSLETTER_METADATA_FIELD = "metadata";
  const cases = [
    { endpoint: "https://api.buttondown.email/v1/subscribers", forwarded: "203.0.113.80", expected: "203.0.113.80" },
    { endpoint: "https://api.buttondown.com/v1/subscribers", forwarded: "2001:db8::1", expected: "2001:db8::1" },
    { endpoint: "https://api.buttondown.email.invalid/v1/subscribers", forwarded: "203.0.113.80" },
    { endpoint: "https://api.buttondown.email/v1/subscribers", forwarded: "not-an-ip" },
    { endpoint: "https://api.buttondown.email/v1/subscribers", forwarded: "203.0.113.80, 198.51.100.1" },
    { endpoint: "https://api.buttondown.email/v1/subscribers", forwarded: "" },
  ];
  try {
    for (const [i, c] of cases.entries()) {
      process.env.NEWSLETTER_ENDPOINT = c.endpoint;
      const spy = stubFetch(Response.json({ok:true}, {status:201}));
      try {
        const req = new Request("https://getcloakview.com/api/subscribe", {
          method: "POST",
          headers: {"content-type":"application/json","x-forwarded-for":`203.0.113.${100+i}`, "x-vercel-forwarded-for":c.forwarded},
          body: JSON.stringify({email:"sample@example.com", list:"windows", ip_address:"198.51.100.45"}),
        });
        assert.equal((await POST(req)).status, 200);
        const payload = JSON.parse(String(spy.calls[0].init.body));
        assert.equal(payload.ip_address, c.expected);
        assert.equal(payload.metadata.list, "windows-waitlist");
        assert.equal(spy.calls[0].init.redirect, c.expected ? "error" : undefined);
      } finally { spy.restore(); }
    }
  } finally {
    if (originalVercel === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = originalVercel;
    clearEnv();
  }
});
