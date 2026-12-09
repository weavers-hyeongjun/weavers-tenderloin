"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

// 현재 시각은 브라우저에서만 읽습니다 (cacheComponents 프리렌더 제약).
export default function EarlyBirdCountdown({ deadline }: { deadline: string }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const end = new Date(deadline).getTime();
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadline]);

  if (left === null) {
    return <p className="h-10" aria-hidden />;
  }

  if (left === 0) {
    return <p className="text-sm text-cream/70">얼리버드 할인이 마감되었습니다.</p>;
  }

  const s = Math.floor(left / 1000);
  const parts = [
    { v: Math.floor(s / 86400), u: "일" },
    { v: Math.floor((s % 86400) / 3600), u: "시간" },
    { v: Math.floor((s % 3600) / 60), u: "분" },
    { v: s % 60, u: "초" },
  ];

  return (
    <div className="flex justify-center gap-2" aria-label="얼리버드 마감까지 남은 시간">
      {parts.map(({ v, u }) => (
        <div key={u} className="w-16 rounded-xl bg-night/70 py-2 text-center">
          <div className="font-display text-2xl tabular-nums">{pad(v)}</div>
          <div className="text-[11px] text-cream/60">{u}</div>
        </div>
      ))}
    </div>
  );
}
