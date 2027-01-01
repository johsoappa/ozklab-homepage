/*
 * 예전 시연 화면의 주소. 북마크로 들어온 방문자를 제품 소개로 보낸다.
 * next.config.ts의 redirects()는 쿼리를 그대로 넘기므로, 요청 내용과 관계없이 정해 둔 곳으로만 응답한다.
 */
export function GET() {
  return new Response(null, { status: 307, headers: { Location: "/worknote" } });
}
