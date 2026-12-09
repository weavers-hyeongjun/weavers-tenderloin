"use client";

import { useActionState, useEffect, useRef } from "react";
import { register, type RegisterState } from "../actions/register";
import { EVENT } from "../lib/event";

const inputClass =
  "w-full rounded-xl border border-white/15 bg-night px-4 py-3 text-base placeholder:text-cream/30 focus:border-neon focus:outline-none";

// 제출하면 Next.js 서버의 Server Action(register)이 DB에 저장합니다.
// 브라우저는 Supabase 에 직접 접근하지 않습니다.
// soldOut: 페이지를 그릴 때 이미 정원이 찼는지 (서버에서 조회)
export default function JoinForm({ soldOut = false }: { soldOut?: boolean }) {
  const [state, formAction, pending] = useActionState<RegisterState, FormData>(
    register,
    { status: "idle" },
  );

  // 제출했는데 그 사이 정원이 찬 경우: 모달로 알리고, 뒤에는 마감 안내를 깔아 둡니다.
  if (state.status === "full") {
    return (
      <>
        <SoldOutPanel />
        <SoldOutModal />
      </>
    );
  }

  if (state.status === "success") {
    return (
      <div className="py-6 text-center" role="status">
        <p className="font-display text-2xl neon-pink neon-steady">신청 완료!</p>
        <p className="mt-3 text-[15px] leading-relaxed text-cream/80">
          {state.name}님, 안심의 밤에서 만나요.
          <br />
          상세 장소와 입금 안내는 따로 연락드릴게요.
        </p>
      </div>
    );
  }

  if (soldOut) {
    return <SoldOutPanel />;
  }

  const fields = state.status === "error" ? state.fields : undefined;

  return (
    // 오류가 나면 React 가 폼을 비우므로, key 를 바꿔 입력값을 다시 채웁니다.
    <form key={JSON.stringify(fields ?? {})} action={formAction} className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm text-cream/80">
          이름
        </label>
        <input
          id="name"
          name="name"
          required
          maxLength={30}
          autoComplete="name"
          placeholder="홍길동"
          defaultValue={fields?.name}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm text-cream/80">
          쉐프에게 한마디
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={300}
          placeholder="굽기 취향, 응원, 신청곡 무엇이든 좋아요"
          defaultValue={fields?.message}
          className={`${inputClass} resize-none`}
        />
      </div>

      {state.status === "error" && (
        <p role="alert" className="text-sm text-neon">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-neon py-4 font-display text-lg text-night neon-glow-strong transition active:scale-[0.98] disabled:opacity-60"
      >
        {pending ? "신청하는 중…" : "안심의 밤 참여하기"}
      </button>
    </form>
  );
}

function SoldOutPanel() {
  return (
    <div className="py-6 text-center" role="status">
      <p className="font-display text-2xl text-cream/60">마감되었습니다</p>
      <p className="mt-3 text-[15px] leading-relaxed text-cream/80">
        선착순 {EVENT.capacity}명이 모두 찼어요.
        <br />
        {EVENT.soldOutNote}
      </p>
    </div>
  );
}

function SoldOutModal() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="sold-out-title"
      // 바깥(배경)을 눌러도 닫힙니다.
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-neon/50 bg-night-soft p-0 text-cream backdrop:bg-night/80 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 text-center">
        <p id="sold-out-title" className="font-display text-2xl neon-pink">
          앗, 방금 마감됐어요
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-cream/80">
          신청하시는 사이에 선착순 {EVENT.capacity}명이 모두 찼어요.
          <br />
          {EVENT.soldOutNote}
        </p>
        <form method="dialog" className="mt-6">
          <button
            type="submit"
            autoFocus
            className="w-full rounded-xl bg-neon py-3 font-display text-night"
          >
            확인
          </button>
        </form>
      </div>
    </dialog>
  );
}
