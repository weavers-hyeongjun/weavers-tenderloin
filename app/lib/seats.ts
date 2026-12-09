// 서버 전용 모듈입니다 (secret 키 사용). 클라이언트 컴포넌트에서 import 하지 마세요.
import { cache } from "react";
import { connection } from "next/server";
import { EVENT } from "./event";

export type Seats = { taken: number; remaining: number; soldOut: boolean };

// 신청 인원을 요청마다 DB에서 셉니다. 한 요청 안에서 여러 곳이 불러도 한 번만 조회합니다.
// 조회에 실패하면 null 을 돌려주고, 화면은 남은 자리 없이 기본 안내만 보여줍니다.
// (실제 정원 판정은 신청 시 register_guest 함수가 잠금을 걸고 다시 합니다.)
export const getSeats = cache(async (): Promise<Seats | null> => {
  // 빌드(프리렌더) 때는 여기서 멈추고, 실제 요청이 올 때만 조회합니다.
  await connection();
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    console.error("SUPABASE_URL 또는 SUPABASE_SECRET_KEY 가 설정되지 않았습니다.");
    return null;
  }

  try {
    const res = await fetch(`${url}/rest/v1/registrations?select=id`, {
      method: "HEAD",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: "count=exact",
        Range: "0-0",
      },
      cache: "no-store",
    });
    // Content-Range 예: "0-0/7" 또는 "*/0"
    const total = Number(res.headers.get("content-range")?.split("/")[1]);
    if (!res.ok || !Number.isFinite(total)) {
      console.error("신청 인원 조회 실패", res.status, res.headers.get("content-range"));
      return null;
    }
    const remaining = Math.max(0, EVENT.capacity - total);
    return { taken: total, remaining, soldOut: remaining === 0 };
  } catch (e) {
    console.error("신청 인원 조회 오류", e);
    return null;
  }
});
