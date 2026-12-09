import { Suspense } from "react";
import Image from "next/image";
import poster from "../public/images/poster.jpg";
import chefFace from "../public/images/chef-face.jpg";
import ReviewMarquee from "./components/ReviewMarquee";
import EarlyBirdCountdown from "./components/EarlyBirdCountdown";
import {
    CapacityInfo,
    JoinSection,
    JoinSectionFallback,
    StickyCta,
    StickyCtaLink,
} from "./components/SeatStatus";
import {
    CHEF,
    COURSES,
    EARLY_BIRD,
    EVENT,
    NOTICES,
    STAGES,
    won,
} from "./lib/event";

const discountRate = Math.round((1 - EARLY_BIRD.price / EVENT.price) * 100);

function SectionTitle({
    eyebrow,
    children,
}: {
    eyebrow: string;
    children: React.ReactNode;
}) {
    return (
        <div className="mb-6">
            <p className="text-xs tracking-[0.2em] text-amber">{eyebrow}</p>
            <h2 className="mt-1 font-display text-2xl">{children}</h2>
        </div>
    );
}

export default function Home() {
    return (
        <main className="mx-auto max-w-md pb-28">
            {/* 포스터 */}
            <Image
                src={poster}
                alt="위버스 안심의 밤, 2027년 1월 15일 금요일. 루프탑에서 쉐프가 안심 스테이크를 썰고 있는 포스터"
                priority
                placeholder="blur"
                sizes="(max-width: 448px) 100vw, 448px"
                className="h-auto w-full"
            />

            {/* 소개와 핵심 정보 */}
            <section className="px-6 pt-10">
                <p className="text-center font-display text-3xl leading-tight neon-amber neon-steady">
                    {/* 본문 폭이 최대 448px라 이 크기에서는 한 줄에 다 들어가지 않으므로 항상 두 줄로 나눕니다. */}
                    {EVENT.tagline[0]}
                    <br />
                    {EVENT.tagline[1]}
                </p>
                <p className="mt-4 text-center text-[15px] leading-relaxed text-cream/80">
                    쉐프가 단 {EVENT.capacity}명을 위해 준비한 맡김차림.
                    <br />
                    두툼한 안심과 노래가 있는 금요일 밤입니다.
                </p>

                <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 rounded-2xl border border-white/10 bg-night-soft p-5 text-[15px]">
                    <dt className="text-cream/50">일시</dt>
                    <dd>
                        {EVENT.dateLabel}{" "}
                        <span className="whitespace-nowrap">{EVENT.timeLabel}</span>
                    </dd>
                    <dt className="text-cream/50">장소</dt>
                    <dd>
                        {EVENT.place}
                        <span className="block text-xs text-cream/50">
                            {EVENT.placeNote}
                        </span>
                    </dd>
                    <dt className="text-cream/50">정원</dt>
                    <dd>
                        <Suspense fallback={<>선착순 {EVENT.capacity}명</>}>
                            <CapacityInfo />
                        </Suspense>
                    </dd>
                    <dt className="text-cream/50">참가비</dt>
                    <dd>
                        <span className="text-cream/50 line-through">
                            {won(EVENT.price)}
                        </span>{" "}
                        <span className="whitespace-nowrap font-bold text-neon">
                            얼리버드 {won(EARLY_BIRD.price)}
                        </span>
                        <span className="block text-xs text-cream/50">
                            {EVENT.priceIncludes.join(" · ")} 포함
                        </span>
                    </dd>
                </dl>
            </section>

            {/* 이용자 후기 롤링 */}
            <ReviewMarquee />

            {/* 맡김차림 */}
            <section className="px-6 py-12">
                <SectionTitle eyebrow="OMAKASE">
                    오늘 밤의 맡김차림
                </SectionTitle>
                <ol className="space-y-3">
                    {COURSES.map((c, i) => (
                        <li
                            key={c.name}
                            className={`flex items-center gap-4 rounded-2xl border p-4 ${
                                c.highlight
                                    ? "border-neon/60 bg-neon/10 neon-glow"
                                    : "border-white/10 bg-night-soft"
                            }`}
                        >
                            <div className="relative shrink-0">
                                <Image
                                    src={c.image}
                                    alt={c.name}
                                    sizes="80px"
                                    placeholder="blur"
                                    className="size-20 rounded-xl object-cover"
                                />
                                <span className="absolute -left-2 -top-2 flex size-7 items-center justify-center rounded-full bg-night font-display text-sm text-amber ring-1 ring-amber/60 tabular-nums">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                            </div>
                            <div>
                                <p
                                    className={
                                        c.highlight
                                            ? "font-bold neon-pink"
                                            : "font-medium"
                                    }
                                >
                                    {c.name}
                                </p>
                                <p className="mt-0.5 text-sm text-cream/60">
                                    {c.note}
                                </p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            {/* 쉐프의 한마디 */}
            <section className="px-6 py-12">
                <SectionTitle eyebrow="CHEF">쉐프의 한마디</SectionTitle>
                <div className="rounded-2xl border border-white/10 bg-night-soft p-5">
                    <div className="flex items-center gap-4">
                        <Image
                            src={chefFace}
                            alt={`${CHEF.name} 쉐프 캐릭터`}
                            className="size-16 rounded-full border-2 border-amber object-cover"
                            sizes="64px"
                        />
                        <div>
                            <p className="font-display text-lg">{CHEF.name}</p>
                            <p className="text-sm text-cream/60">{CHEF.bio}</p>
                        </div>
                    </div>
                    <blockquote className="mt-5 border-l-2 border-neon pl-4 text-[15px] leading-relaxed">
                        {CHEF.message}
                    </blockquote>
                </div>
            </section>

            {/* 초대 무대 */}
            <section className="px-6 py-12">
                <SectionTitle eyebrow="LIVE STAGE">초대 무대</SectionTitle>
                <ul className="space-y-3">
                    {STAGES.map((s) => (
                        <li
                            key={s.singer}
                            className={`flex items-center justify-between rounded-2xl border p-4 ${
                                s.secret
                                    ? "border-dashed border-amber/50 bg-night-soft"
                                    : "border-white/10 bg-night-soft"
                            }`}
                        >
                            <span className="flex items-center gap-3">
                                <span
                                    aria-hidden
                                    className="text-xl text-amber"
                                >
                                    {s.secret ? "?" : "♪"}
                                </span>
                                <span
                                    className={
                                        s.secret
                                            ? "font-medium text-cream/60"
                                            : "font-medium"
                                    }
                                >
                                    {s.song}
                                </span>
                            </span>
                            <span
                                className={
                                    s.secret
                                        ? "text-sm font-bold text-amber"
                                        : "text-sm text-cream/60"
                                }
                            >
                                {s.singer}
                            </span>
                        </li>
                    ))}
                </ul>
            </section>

            {/* 얼리버드 */}
            <section className="px-6 py-12">
                <div className="rounded-3xl border border-neon/50 bg-gradient-to-b from-neon/20 to-night-soft p-6 text-center neon-glow">
                    <p className="font-display text-lg neon-pink">EARLY BIRD</p>
                    <p className="mt-1 text-sm text-cream/70">
                        {EARLY_BIRD.deadlineLabel} 신청하면
                    </p>
                    <p className="mt-4 text-cream/50 line-through">
                        {won(EVENT.price)}
                    </p>
                    <p className="mt-1 flex items-baseline justify-center gap-2">
                        <span className="font-display text-xl text-neon">
                            {discountRate}%
                        </span>
                        <span className="font-display text-4xl">
                            {won(EARLY_BIRD.price)}
                        </span>
                    </p>
                    <div className="mt-6">
                        <EarlyBirdCountdown deadline={EARLY_BIRD.deadline} />
                    </div>
                    <p className="mt-4 text-xs text-cream/60">
                        선착순 {EVENT.capacity}명이 차면 조기 마감됩니다.
                    </p>
                </div>
            </section>

            {/* 안내 */}
            <section className="px-6 py-8">
                <SectionTitle eyebrow="NOTICE">꼭 확인해 주세요</SectionTitle>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-cream/70">
                    {NOTICES.map((n) => (
                        <li key={n}>{n}</li>
                    ))}
                </ul>
            </section>

            {/* 참여 폼 */}
            <section id="join" className="scroll-mt-6 px-6 py-12">
                <SectionTitle eyebrow="JOIN">안심의 밤에 참여하기</SectionTitle>
                <div className="rounded-2xl border border-white/10 bg-night-soft p-5">
                    <Suspense fallback={<JoinSectionFallback />}>
                        <JoinSection />
                    </Suspense>
                </div>
            </section>

            <footer className="px-6 pt-4 text-center text-xs text-cream/40">
                {EVENT.title} · {EVENT.dateLabel}{" "}
                <span className="whitespace-nowrap">{EVENT.timeLabel}</span>
            </footer>

            {/* 하단 고정 신청 버튼 */}
            <div className="fixed inset-x-0 bottom-0 z-10 border-t border-white/10 bg-night/90 backdrop-blur">
                <div className="mx-auto flex max-w-md items-center justify-between gap-3 px-5 py-3">
                    <div className="text-sm leading-tight">
                        <p className="text-cream/60">
                            얼리버드 · 선착순 {EVENT.capacity}명
                        </p>
                        <p className="font-bold">
                            {won(EARLY_BIRD.price)}{" "}
                            <span className="text-xs font-normal text-cream/40 line-through">
                                {won(EVENT.price)}
                            </span>
                        </p>
                    </div>
                    <Suspense fallback={<StickyCtaLink />}>
                        <StickyCta />
                    </Suspense>
                </div>
            </div>
        </main>
    );
}
