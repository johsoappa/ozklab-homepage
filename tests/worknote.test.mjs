/*
 * 오즈 작업노트 연결 규칙 검사. 새 패키지 없이 Node(22.18 이상)의 테스트 실행기로 TypeScript 파일을 바로 읽는다.
 */
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

/* server-only는 Next가 빌드할 때 처리하는 이름이라 Node에서는 빈 모듈로 바꾼다. */
registerHooks({
  resolve: (specifier, context, nextResolve) =>
    specifier === "server-only"
      ? { url: "data:text/javascript,", shortCircuit: true }
      : nextResolve(specifier, context),
});

const PUBLIC_DEMO = "https://ozk-worknote.kim-oz.chatgpt.site/";

test("운영 배포에서만 공개 시연본으로, 그 밖에는 미집계 미리보기로 연결한다", async (t) => {
  t.mock.method(console, "warn", () => {});
  const saved = { ...process.env };
  t.after(() => {
    process.env = saved;
  });

  const cases = [
    ["production", "production", PUBLIC_DEMO],
    ["production", "preview", `${PUBLIC_DEMO}?preview=1`],
    ["production", undefined, `${PUBLIC_DEMO}?preview=1`],
    ["development", "production", `${PUBLIC_DEMO}?preview=1`],
  ];
  for (const [i, [nodeEnv, deployment, expected]] of cases.entries()) {
    process.env = { ...saved, NODE_ENV: nodeEnv };
    delete process.env.VERCEL_ENV;
    delete process.env.NEXT_PUBLIC_VERCEL_ENV;
    if (deployment) process.env.VERCEL_ENV = deployment;
    const { WORKNOTE_DEMO_HREF } = await import(`../app/lib/worknote.ts?case=${i}`);
    assert.equal(WORKNOTE_DEMO_HREF, expected, `${nodeEnv}, ${deployment}`);
  }
});

test("예전 시연 주소는 요청 내용과 관계없이 /worknote로만 보낸다", async () => {
  const { GET } = await import("../app/demo/service-flow.html/route.ts");
  const response = GET(new Request("https://example.com/demo/service-flow.html?ref=test&next=https://example.com"));
  assert.equal(response.status, 307);
  assert.equal(response.headers.get("location"), "/worknote");
});

test("상담 주제는 겹치지 않고, 서비스 페이지의 기본값은 선택지에 있다", async () => {
  const { BUSINESS_TOPICS, WORKNOTE_TOPICS } = await import("../app/lib/consult-topics.ts");
  const { SOLUTIONS } = await import("../app/lib/solutions.ts");
  const topics = [...Object.values(WORKNOTE_TOPICS), ...BUSINESS_TOPICS];
  assert.equal(new Set(topics).size, topics.length);
  for (const { name } of SOLUTIONS) assert.ok(BUSINESS_TOPICS.includes(name), name);
});

test("시연 버튼 이벤트에는 정해 둔 구분과 위치만 남는다", async () => {
  const { allowedParams } = await import("../app/lib/track.ts");
  for (const location of ["home_cases", "solution_hero", "worknote_hero", "worknote_bottom"]) {
    const params = { segment: "business", service: "worknote", location };
    assert.deepEqual(allowedParams({ ...params, url: PUBLIC_DEMO, amount: 78_000 }), params);
  }
});
