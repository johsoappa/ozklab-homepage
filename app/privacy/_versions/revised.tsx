import AnalyticsSettingsButton from "../../components/AnalyticsSettingsButton";
import type { LegalSection } from "../../components/LegalPage";
import { CONSENT_DAYS } from "../../lib/analytics";
import { ANALYTICS_ITEMS, analyticsTransfer, type TransferRows } from "../../lib/privacy-policy";
import type { PrivacyRevision } from "../../lib/privacy-revision";
import { SECTIONS_20261103 } from "./2026-11-03";

/* 바뀌지 않는 항목은 이전 방침의 본문을 그대로 쓴다. */
const unchanged = (number: number) => SECTIONS_20261103[number - 1];

const ACCESS_LOG_ITEMS = "IP 주소와 이를 바탕으로 한 대략적인 위치, 브라우저·기기 정보, 접속한 주소와 시각";

function Transfer({ title, rows, basis }: { title: string; rows: TransferRows; basis: string }) {
  return (
    <div className="rounded-lg border border-gray-200 p-4">
      <p className="font-semibold text-gray-900">{title}</p>
      <dl className="mt-1">
        {[...rows, ["이전 근거", basis]].map(([label, text]) => (
          <div key={label}>
            <dt className="inline font-semibold">{label}: </dt>
            <dd className="inline">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* collecting은 이 빌드에서 방문 통계를 실제로 수집하는지 여부다. 꺼져 있으면 본문에도 그렇게 적는다. */
export function revisedSections(revision: PrivacyRevision, collecting: boolean): LegalSection[] {
  const { accessLogRetention, mail, transferBasis, analytics } = revision;

  return [
    {
      title: "처리하는 개인정보 항목과 수집 방법",
      body: (
        <>
          <p>회사는 별도의 회원가입 없이 웹사이트를 운영하며, 아래 정보만 처리합니다.</p>
          <ul>
            <li>
              <strong>기업·매장 상담(카카오톡 채널, contact@ozklab.com)</strong>: 카카오톡 프로필 이름 또는 보내는
              분의 이메일 주소와 이름, 관심 서비스와 문의 내용, 직접 적은 연락처, 직접 보낸 자가진단 요약
            </li>
            <li>
              <strong>교육기관의 XR 체험·제휴 문의(kkumddara@ozklab.com)</strong>: 보내는 분의 이메일 주소와 이름, 문의
              종류와 내용, 직접 적은 기관명과 연락처
            </li>
            <li>
              <strong>웹사이트 접속 기록</strong>: {ACCESS_LOG_ITEMS}
            </li>
            {analytics && (
              <li>
                <strong>방문 통계(허용한 방문자만)</strong>: 6항에서 안내하는 항목
              </li>
            )}
          </ul>
          <p>
            기업·매장 상담은 카카오톡 채널 또는 contact@ozklab.com으로, 교육기관의 XR 체험·제휴 문의는
            kkumddara@ozklab.com으로 받습니다. 홈페이지에서 내용을 작성하거나 복사하는 것만으로는 접수되지 않습니다.
            카카오톡이나 메일에서 직접 보내신 내용만 회사에 전달됩니다.
          </p>
          <p>교육기관 문의에는 학생 이름이나 명단 등 개인정보를 적지 말아 주세요.</p>
          <p>
            업무 자가진단의 답변과 점수 계산은 이용자의 브라우저에서만 처리하며, 회사 서버로 전송하거나 저장하지
            않습니다. 화면을 닫거나 새로고침하면 사라집니다. 진단 요약을 카카오톡으로 직접 보내신 경우에는 상담 정보로
            처리합니다.
          </p>
        </>
      ),
    },
    {
      title: "개인정보의 처리 목적과 근거",
      body: (
        <ul>
          <li>
            상담 문의 답변, 상담 진행, 견적·계약 협의: 이용자가 요청한 상담과 계약 준비에 필요한 조치(「개인정보
            보호법」 제15조제1항제4호)
          </li>
          <li>웹사이트 제공, 장애와 부정 접속 확인: 회사의 정당한 이익(같은 항 제6호)</li>
          {analytics && <li>방문 통계 분석과 웹사이트 개선: 이용자의 선택 동의(같은 항 제1호)</li>}
        </ul>
      ),
    },
    {
      title: "보유 및 이용 기간",
      body: (
        <>
          <ul>
            <li>상담 문의 정보(기업·매장, 교육기관): 상담 종료 후 1년간 보관한 뒤 지체 없이 파기</li>
            <li>
              계약이 체결된 경우 계약 관련 정보: 「전자상거래 등에서의 소비자보호에 관한 법률」 등 관련 법령이 정한 기간
              동안 보관
            </li>
            <li>
              웹사이트 접속 기록: 회사가 호스팅 관리 화면에서 확인할 수 있는 기간은 {accessLogRetention}이며, 이후
              호스팅 사업자의 기준에 따라 삭제
            </li>
            {analytics && (
              <li>
                방문 통계: Google Analytics에서 {analytics.retentionMonths}개월, 분석 쿠키와 허용·거부 선택값은 이용자의
                브라우저에서 {CONSENT_DAYS}일
              </li>
            )}
          </ul>
          <p>이용자가 삭제를 요청하는 경우 법령상 보관 의무가 없다면 지체 없이 파기합니다.</p>
        </>
      ),
    },
    unchanged(4),
    {
      title: "개인정보 처리의 위탁 및 국외 이전",
      body: (
        <>
          <p>회사는 웹사이트 운영과 상담을 위해 아래 외부 서비스를 이용합니다.</p>
          <ul>
            <li>Vercel Inc.: 웹사이트 호스팅</li>
            <li>{mail.recipient}: 문의 이메일 수신과 보관</li>
            <li>(주)카카오: 카카오톡 채널 상담</li>
            {analytics && <li>Google LLC: 방문 통계(Google Analytics 4)</li>}
          </ul>
          <p>이 가운데 해외 사업자에게 이전되는 정보는 다음과 같습니다.</p>
          <Transfer
            title="웹사이트 호스팅"
            basis={transferBasis.hosting}
            rows={[
              ["이전받는 자", "Vercel Inc. (privacy@vercel.com)"],
              ["이전 항목", ACCESS_LOG_ITEMS],
              ["이전 국가", "미국 등 Vercel이 시설을 운영하는 국가"],
              ["이전 시기와 방법", "웹사이트에 접속할 때 암호화된 통신으로 전송"],
              ["이용 목적과 보유 기간", "웹사이트 제공, 장애와 부정 접속 확인. 보유 기간은 3항의 접속 기록과 같음"],
              [
                "거부 방법과 효과",
                "웹사이트를 여는 데 필요한 이전이므로 원하지 않으면 접속을 중단해야 합니다. 이 경우에도 카카오톡 채널이나 이메일로 문의할 수 있습니다.",
              ],
            ]}
          />
          <Transfer
            title="문의 이메일"
            basis={transferBasis.mail}
            rows={[
              ["이전받는 자", `${mail.recipient} (${mail.contact})`],
              ["이전 항목", "보내는 분의 이메일 주소와 이름, 이메일에 적은 문의 내용"],
              ["이전 국가", mail.country],
              ["이전 시기와 방법", "이용자가 문의 이메일을 보낼 때 전송"],
              ["이용 목적과 보유 기간", "문의 이메일 수신과 보관, 상담 종료 후 1년"],
              [
                "거부 방법과 효과",
                "이메일을 보내지 않으면 이전되지 않습니다. 기업·매장 상담은 카카오톡 채널로도 할 수 있습니다.",
              ],
            ]}
          />
          {analytics && (
            <Transfer title="방문 통계" basis={analytics.transferBasis} rows={analyticsTransfer(analytics)} />
          )}
        </>
      ),
    },
    {
      id: "analytics",
      title: "쿠키 사용과 거부 방법",
      body: analytics ? (
        <>
          {!collecting && (
            <p>
              <strong>현재는 방문 통계를 수집하지 않습니다.</strong> 수집을 시작하면 아래 기준을 따릅니다.
            </p>
          )}
          <p>
            방문자가 화면 아래 안내에서 허용한 경우에만 Google Analytics로 방문 통계를 수집합니다. 선택하지 않거나
            거부하면 분석을 위한 통신과 쿠키가 발생하지 않으며, 상담과 자가진단을 똑같이 이용할 수 있습니다.
          </p>
          <ul>
            <li>수집 항목: {ANALYTICS_ITEMS}</li>
            <li>수집하지 않는 정보: 이름, 연락처, 문의 내용, 자가진단 답변과 결과</li>
            <li>목적: 방문한 페이지와 상담 버튼 이용 현황을 분석해 웹사이트 개선. 맞춤 광고에는 쓰지 않음</li>
            <li>
              저장 기간: 분석 쿠키(_ga, _ga_로 시작)와 허용·거부 선택값은 {CONSENT_DAYS}일, 유입 구분은 탭을 닫을
              때까지, Google Analytics의 통계는 {analytics.retentionMonths}개월
            </li>
          </ul>
          <p>
            허용한 뒤에도 [분석 설정]에서 언제든지 거부로 바꿀 수 있습니다. 바꾸면 바로 수집을 멈추고 이 브라우저의 분석
            쿠키와 유입 구분을 지웁니다. 이미 수집된 통계는 이 선택으로 삭제되지 않으며, 8항의 방법으로 삭제를 요청할 수
            있습니다. 브라우저 설정에서 쿠키를 막거나 지울 수도 있습니다.
          </p>
          <AnalyticsSettingsButton className="btn btn-line" />
        </>
      ) : (
        <p>회사는 방문 통계를 수집하지 않으며, 분석을 위한 쿠키를 사용하지 않습니다.</p>
      ),
    },
    unchanged(7),
    unchanged(8),
    unchanged(9),
    unchanged(10),
    unchanged(11),
  ];
}

/* 신구 대조표. 여기 없는 항목은 바뀌지 않는다. */
export function revisedChanges({ accessLogRetention, analytics }: PrivacyRevision) {
  return [
    {
      item: "1. 처리하는 개인정보 항목과 수집 방법",
      before:
        "이메일과 카카오톡 채널 문의를 하나로 묶어 이름, 회사명, 연락처, 이메일 주소, 문의 내용을 안내. 웹사이트 이용 시 통계 정보와 쿠키를 자동 수집(Google Analytics 사용 시)",
      after: `기업·매장 상담과 교육기관 문의를 나누고 창구마다 받는 항목을 안내. 웹사이트 접속 기록을 추가하고, 방문 통계는 ${
        analytics ? "허용한 방문자만 수집" : "수집하지 않음"
      }. 작성하거나 복사하는 것만으로는 접수되지 않는다는 점과, 직접 보낸 진단 요약은 상담 정보로 처리한다는 점을 추가`,
    },
    {
      item: "2. 개인정보의 처리 목적과 근거",
      before: "처리 목적만 안내",
      after: "처리 목적마다 법적 근거를 함께 안내",
    },
    {
      item: "3. 보유 및 이용 기간",
      before: "상담 문의 정보는 상담 종료 후 1년, 이용 통계는 Google Analytics의 보관 설정에 따름",
      after: `상담 문의 정보는 상담 종료 후 1년으로 같고 교육기관 문의에도 적용. 웹사이트 접속 기록은 ${accessLogRetention}${
        analytics ? `, 방문 통계는 ${analytics.retentionMonths}개월로 구분해 안내` : "으로 안내하고, 이용 통계 문구는 삭제"
      }`,
    },
    {
      item: "5. 개인정보 처리의 위탁 및 국외 이전",
      before: "Vercel, Google(이용 통계), 카카오를 안내하고, 정보가 국외 서버에서 처리될 수 있다고 표시",
      after:
        "문의 이메일 서비스를 추가하고, 해외 사업자마다 이전 항목, 국가, 시기와 방법, 목적과 보유 기간, 거부 방법과 효과를 안내",
    },
    {
      item: "6. 쿠키 사용과 거부 방법",
      before: "이용 통계 분석을 위해 쿠키를 사용할 수 있으며, 브라우저 설정에서 거부할 수 있음",
      after: analytics
        ? "허용한 방문자만 방문 통계를 수집하고, [분석 설정]에서 언제든지 거부로 바꿀 수 있음. 수집 항목과 저장 기간을 안내"
        : "방문 통계를 수집하지 않으며 분석을 위한 쿠키를 사용하지 않음",
    },
  ];
}
