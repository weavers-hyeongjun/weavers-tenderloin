// 남은 자리 수를 보여주는 서버 컴포넌트들입니다.
// 모두 요청마다 DB를 조회하므로 page.tsx 에서 <Suspense> 로 감싸 씁니다.
import { getSeats } from "../lib/seats";
import { EVENT } from "../lib/event";
import JoinForm from "./JoinForm";

// 핵심 정보 표의 '정원' 칸
export async function CapacityInfo() {
  const seats = await getSeats();
  return (
    <>
      선착순 {EVENT.capacity}명
      {seats && <SeatBadge remaining={seats.remaining} className="ml-2" />}
    </>
  );
}

export function SeatBadge({
  remaining,
  className = "",
}: {
  remaining: number;
  className?: string;
}) {
  return remaining > 0 ? (
    <span className={`whitespace-nowrap font-bold text-neon ${className}`}>
      {remaining}자리 남음
    </span>
  ) : (
    <span className={`whitespace-nowrap font-bold text-cream/50 ${className}`}>
      마감
    </span>
  );
}

// 참여 섹션: 남은 자리 + 신청 폼 (마감이면 폼 대신 마감 안내)
export async function JoinSection() {
  const seats = await getSeats();
  return (
    <>
      {seats && !seats.soldOut && (
        <p className="mb-4 text-center text-sm text-cream/70">
          {EVENT.capacity}자리 중{" "}
          <span className="font-display text-lg text-neon tabular-nums">
            {seats.remaining}
          </span>
          자리 남았어요
        </p>
      )}
      <JoinForm soldOut={seats?.soldOut ?? false} />
    </>
  );
}

export function JoinSectionFallback() {
  return (
    <div className="flex h-72 items-center justify-center text-sm text-cream/50">
      남은 자리를 확인하는 중…
    </div>
  );
}

// 하단 고정 바의 신청 버튼
export async function StickyCta() {
  const seats = await getSeats();
  if (seats?.soldOut) {
    return (
      <span className="rounded-xl bg-white/10 px-6 py-3 font-display text-cream/50">
        마감
      </span>
    );
  }
  return <StickyCtaLink />;
}

export function StickyCtaLink() {
  return (
    <a
      href="#join"
      className="rounded-xl bg-neon px-6 py-3 font-display text-night neon-glow-strong"
    >
      신청하기
    </a>
  );
}
