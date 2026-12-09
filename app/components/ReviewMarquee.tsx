import { REVIEWS, REVIEWS_ARE_SAMPLES } from "../lib/event";

// 별 다섯 개를 회색으로 깔고, 그 위에 평점 비율만큼 잘라낸 금색 별을 겹칩니다(반 별 지원).
function Stars({ rating }: { rating: number }) {
  return (
    <div className="relative inline-block text-sm" aria-label={`5점 만점에 ${rating}점`}>
      <span className="text-cream/20" aria-hidden>
        ★★★★★
      </span>
      <span
        className="absolute inset-y-0 left-0 overflow-hidden whitespace-nowrap text-amber"
        style={{ width: `${(rating / 5) * 100}%` }}
        aria-hidden
      >
        ★★★★★
      </span>
    </div>
  );
}

function ReviewCard({
  text,
  author,
  rating,
}: {
  text: string;
  author: string;
  rating: number;
}) {
  return (
    <figure className="w-64 shrink-0 rounded-2xl border border-white/10 bg-night-soft p-4">
      <Stars rating={rating} />
      <blockquote className="mt-2 text-[15px] leading-relaxed">
        “{text}”
      </blockquote>
      <figcaption className="mt-3 text-xs text-cream/60">{author}</figcaption>
    </figure>
  );
}

export default function ReviewMarquee() {
  return (
    <section aria-labelledby="reviews-title" className="py-12">
      <div className="flex items-center gap-2 px-6">
        <h2 id="reviews-title" className="font-display text-2xl">
          먼저 맛본 사람들
        </h2>
        {REVIEWS_ARE_SAMPLES && (
          <span className="rounded-full border border-cream/30 px-2 py-0.5 text-[11px] text-cream/60">
            예시
          </span>
        )}
      </div>

      <div className="marquee mt-5 overflow-hidden">
        {/* 끊김 없이 돌도록 같은 목록을 두 번 이어 붙입니다. */}
        <div className="marquee-track flex w-max gap-3 px-3">
          {[...REVIEWS, ...REVIEWS].map((r, i) => (
            <div key={i} aria-hidden={i >= REVIEWS.length}>
              <ReviewCard {...r} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
