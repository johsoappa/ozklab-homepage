"use client";

import { useRef, useState } from "react";
import { track } from "../lib/track";

const STATUSES = ["완료", "진행", "보류"] as const;
type Status = (typeof STATUSES)[number];

const INITIAL: { date: string; owner: string; task: string; status: Status }[] = [
  { date: "01-05", owner: "담당자 A", task: "거래처 자료 정리", status: "완료" },
  { date: "01-06", owner: "담당자 B", task: "재고 대장 갱신", status: "진행" },
  { date: "01-07", owner: "담당자 C", task: "주문 내역 검수", status: "보류" },
  { date: "01-08", owner: "담당자 A", task: "월간 보고서 초안", status: "진행" },
];

/* 입력 → 집계 → 보고 문장으로 이어지는 흐름을 직접 눌러 볼 수 있는 작은 예시. 저장·전송 없음. */
export default function SheetDemo() {
  const [rows, setRows] = useState(INITIAL);
  const tracked = useRef(false);

  const count = (s: Status) => rows.filter((r) => r.status === s).length;
  const rate = Math.round((count("완료") / rows.length) * 100);

  function update(index: number, status: Status) {
    setRows((prev) => prev.map((r, i) => (i === index ? { ...r, status } : r)));
    /* 여러 번 바꿔도 한 번만 남긴다. */
    if (!tracked.current) {
      tracked.current = track("demo_click", { segment: "business", service: "spreadsheet", location: "sheet_demo" });
    }
  }

  return (
    <figure>
      <div className="overflow-hidden rounded-lg border border-line bg-white">
        <p className="border-b border-line bg-brand-soft px-4 py-3 text-[15px] font-semibold text-brand-ink">
          상태를 바꿔 보세요. 아래 집계와 보고 문장이 함께 바뀝니다.
        </p>
        <table className="w-full text-left text-[15px]">
          <thead className="border-b border-line text-sm text-body">
            <tr>
              <th scope="col" className="hidden px-4 py-2.5 font-semibold sm:table-cell">날짜</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">작업</th>
              <th scope="col" className="hidden px-4 py-2.5 font-semibold sm:table-cell">담당</th>
              <th scope="col" className="px-4 py-2.5 font-semibold">상태</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.date} className="border-b border-line">
                <td className="hidden whitespace-nowrap px-4 py-2 tabular-nums text-body sm:table-cell">{r.date}</td>
                <td className="px-4 py-2 text-ink">{r.task}</td>
                <td className="hidden whitespace-nowrap px-4 py-2 text-body sm:table-cell">{r.owner}</td>
                <td className="px-4 py-2">
                  <select
                    aria-label={`${r.task} 상태`}
                    value={r.status}
                    onChange={(e) => update(i, e.target.value as Status)}
                    className="min-h-11 rounded-md border border-gray-400 bg-white px-2 text-base text-ink"
                  >
                    {STATUSES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div aria-live="polite" className="bg-mist px-4 py-4">
          <dl className="flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
            {STATUSES.map((s) => (
              <div key={s} className="flex gap-1.5">
                <dt className="text-body">{s}</dt>
                <dd className="font-bold tabular-nums text-ink">{count(s)}건</dd>
              </div>
            ))}
            <div className="flex gap-1.5">
              <dt className="text-body">완료율</dt>
              <dd className="font-bold tabular-nums text-ink">{rate}%</dd>
            </div>
          </dl>
          <p className="mt-2 text-[15px] leading-relaxed text-ink">
            이번 주 작업 {rows.length}건 중 {count("완료")}건을 마쳤고, {count("진행")}건은 진행 중, {count("보류")}건은
            보류입니다.
          </p>
        </div>
      </div>
      <figcaption className="mt-2.5 text-sm text-body">입력과 집계 예시, 가상 데이터</figcaption>
    </figure>
  );
}
