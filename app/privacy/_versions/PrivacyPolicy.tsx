import Link from "next/link";
import LegalPage from "../../components/LegalPage";
import { ANALYTICS } from "../../lib/analytics-gate";
import { CURRENT_POLICY_DATE, POLICY_PHASE, REVISION, formatDate } from "../../lib/privacy-policy";
import { SECTIONS_20261103 } from "./2026-11-03";
import { revisedChanges, revisedSections } from "./revised";

const linkClass = "font-semibold text-gray-900 underline underline-offset-2";

/*
 * 시행일(version)에 해당하는 방침을 보여 준다.
 * 안내 문구는 날짜로 적어, 시행일이 지난 뒤 다시 배포하기 전에도 틀린 말이 되지 않게 한다.
 */
export default function PrivacyPolicy({ version, archive = false }: { version: string; archive?: boolean }) {
  const revision = POLICY_PHASE === "current" ? null : REVISION;
  const revised = revision?.effectiveOn === version ? revision : null;

  return (
    <LegalPage
      title="개인정보 처리방침"
      effectiveDate={formatDate(version)}
      intro="오즈케이랩(이하 '회사')은 개인정보보호법 등 관련 법령을 지키며, 이용자의 개인정보를 안전하게 처리하기 위해 아래와 같이 처리방침을 정합니다."
      sections={revised ? revisedSections(revised, ANALYTICS !== null) : SECTIONS_20261103}
      notice={
        <div className="mb-10 space-y-2 rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm leading-relaxed text-gray-700">
          {revised ? (
            <p>
              {formatDate(version)}부터 적용되는 방침입니다. {formatDate(version, -1)}까지는{" "}
              <Link href={`/privacy/${CURRENT_POLICY_DATE}`} className={linkClass}>
                {formatDate(CURRENT_POLICY_DATE)} 시행 방침
              </Link>
              이 적용됩니다.
            </p>
          ) : (
            revision && (
              <p>
                {formatDate(revision.effectiveOn, -1)}까지 적용되는 방침입니다. {formatDate(revision.effectiveOn)}부터는
                개정 방침이 적용됩니다.
              </p>
            )
          )}
          {!revised && !ANALYTICS && <p>현재 이 웹사이트는 방문 통계(Google Analytics)를 수집하지 않습니다.</p>}
          {revision && !(revised && archive) && (
            <p>
              <Link href={`/privacy/${revision.effectiveOn}`} className={linkClass}>
                개정 방침과 바뀌는 내용 보기
              </Link>
            </p>
          )}
          {revised && archive && <Changes rows={revisedChanges(revised)} />}
        </div>
      }
    />
  );
}

function Changes({ rows }: { rows: ReturnType<typeof revisedChanges> }) {
  return (
    <table className="w-full table-fixed border-collapse text-left">
      <caption className="pb-2 pt-3 text-left font-semibold text-gray-900">바뀌는 내용 (그 밖의 항목은 같습니다)</caption>
      <thead>
        <tr className="border-y border-gray-300">
          <th scope="col" className="py-2 pr-3 font-semibold">
            {formatDate(CURRENT_POLICY_DATE)} 시행
          </th>
          <th scope="col" className="py-2 font-semibold">
            개정
          </th>
        </tr>
      </thead>
      {rows.map((row) => (
        <tbody key={row.item} className="border-b border-gray-200 align-top">
          <tr>
            <th scope="rowgroup" colSpan={2} className="pt-3 font-semibold text-gray-900">
              {row.item}
            </th>
          </tr>
          <tr>
            <td className="pb-3 pr-3 pt-1">{row.before}</td>
            <td className="pb-3 pt-1">{row.after}</td>
          </tr>
        </tbody>
      ))}
    </table>
  );
}
