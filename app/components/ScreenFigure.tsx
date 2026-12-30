import Image from "next/image";
import type { Screen } from "../lib/solutions";

export default function ScreenFigure({
  screen,
  sizes,
  eager = false,
  showCaption = true,
  className = "",
}: {
  screen: Screen;
  sizes: string;
  eager?: boolean;
  showCaption?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <Image
        src={screen.src}
        width={screen.width}
        height={screen.height}
        alt={screen.alt}
        sizes={sizes}
        {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
        className="h-auto w-full rounded-lg border border-line bg-white"
      />
      {showCaption && <figcaption className="mt-2.5 text-sm text-body">{screen.caption}</figcaption>}
    </figure>
  );
}
