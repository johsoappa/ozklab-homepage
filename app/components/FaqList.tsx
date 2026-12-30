import { ChevronDown } from "lucide-react";

export type FaqItem = { q: string; a: string };

export default function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold text-ink sm:text-lg [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDown
              size={20}
              aria-hidden="true"
              className="shrink-0 text-gray-500 transition-transform group-open:rotate-180"
            />
          </summary>
          <p className="max-w-2xl pb-6 text-base leading-[1.75] text-body">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
