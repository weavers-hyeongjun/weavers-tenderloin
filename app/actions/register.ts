"use server";

import { refresh } from "next/cache";
import { EVENT } from "../lib/event";

export type RegisterState =
  | { status: "idle" }
  | { status: "success"; name: string }
  | { status: "full" }
  | { status: "error"; message: string; fields?: { name?: string; message?: string } };

const NAME_MAX = 30;
const MESSAGE_MAX = 300;

// 브라우저는 이 Server Action 만 호출하고, DB 쓰기는 서버에서 secret 키로만 합니다.
export async function register(
  _prev: RegisterState,
  formData: FormData,
): Promise<RegisterState> {
  const name = String(formData.get("name") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name) {
    return { status: "error", message: "이름을 입력해 주세요.", fields: { message } };
  }
  if (name.length > NAME_MAX || message.length > MESSAGE_MAX) {
    return {
      status: "error",
      message: `이름은 ${NAME_MAX}자, 한마디는 ${MESSAGE_MAX}자까지 입력할 수 있어요.`,
      fields: { name, message },
    };
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    console.error("SUPABASE_URL 또는 SUPABASE_SECRET_KEY 가 설정되지 않았습니다.");
    return { status: "error", message: "잠시 후 다시 시도해 주세요.", fields: { name, message } };
  }

  try {
    const res = await fetch(`${url}/rest/v1/rpc/register_guest`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ p_name: name, p_message: message, p_capacity: EVENT.capacity }),
      cache: "no-store",
    });

    if (!res.ok) {
      console.error("register_guest 실패", res.status, await res.text());
      return { status: "error", message: "신청 중 문제가 생겼어요. 잠시 후 다시 시도해 주세요.", fields: { name, message } };
    }

    const result = (await res.json()) as { ok: boolean; reason?: string };
    // 성공이든 마감이든 인원이 바뀌었을 수 있으니 페이지의 남은 자리 수를 다시 그립니다.
    refresh();
    if (!result.ok) {
      // 페이지를 연 뒤 제출하기 전 사이에 정원이 찬 경우
      return { status: "full" };
    }
    return { status: "success", name };
  } catch (e) {
    console.error("register_guest 요청 오류", e);
    return { status: "error", message: "신청 중 문제가 생겼어요. 잠시 후 다시 시도해 주세요.", fields: { name, message } };
  }
}
