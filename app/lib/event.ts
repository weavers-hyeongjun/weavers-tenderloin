// 행사 정보: docs/event-plan.md 기준. 문구나 숫자를 바꿀 때는 이 파일만 고치면 됩니다.

export const EVENT = {
  title: "위버스 안심의 밤",
  tagline: ["새해 첫 안심", "4cm 두께로 썰어드립니다"],
  dateLabel: "2027년 1월 15일 (금)",
  timeLabel: "저녁 7시 30분",
  place: "영등포구 파티룸",
  placeNote: "상세 장소는 확정 후 개별 안내",
  capacity: 10,
  price: 100000,
  priceIncludes: ["대관료", "음식", "주류"],
  // 마감 후 아쉬운 분들께 드리는 안내
  soldOutNote: "너무 아쉽다면 ABC 스쿼드 자리로 찾아와 주세요.",
};

// TODO: 얼리버드 가격은 임시값입니다. 확정 후 수정하세요. (마감일은 2026-12-10 확정)
// 얼리버드 가격으로 10명이 모두 신청하면 총수입은 capacity × earlyBirdPrice 입니다.
export const EARLY_BIRD = {
  price: 50000,
  deadline: "2026-12-13T23:59:59+09:00",
  deadlineLabel: "12월 13일(일) 자정까지",
};

export const CHEF = {
  name: "린라오쉬에",
  bio: "베이징과 서울의 맛을 한 접시에",
  // TODO: 쉐프 본인에게 확인받은 문구로 교체하세요. 현재는 초안입니다.
  message:
    "4cm는 타협하지 않았습니다. 2027년 1월의 금요일 밤, 제가 가장 자신 있는 안심 한 덩어리를 열 분 앞에서 직접 썰어 드리겠습니다. 배는 비우고, 목은 풀고 오세요.",
};

import burrata from "../../public/images/menu/1-burrata.jpg";
import steak from "../../public/images/menu/2-steak.jpg";
import potato from "../../public/images/menu/3-potato.jpg";
import mala from "../../public/images/menu/4-mala.jpg";
import carbonara from "../../public/images/menu/5-carbonara.jpg";
import cremeBrulee from "../../public/images/menu/6-creme-brulee.jpg";

export const COURSES = [
  { name: "부라타 치즈 샐러드", note: "가볍게 입맛을 여는 첫 접시", image: burrata },
  { name: "4cm 폭력 안심 스테이크", note: "오늘 밤의 주인공", image: steak, highlight: true },
  { name: "매쉬드 포테이토와 구운 야채", note: "스테이크의 든든한 짝", image: potato },
  { name: "자투리 고기 마라샹궈", note: "남김없이, 얼얼하게", image: mala },
  { name: "시그니처 명란 카르보나라", note: "쉐프의 시그니처", image: carbonara },
  { name: "크림 브륄레", note: "톡 깨뜨리는 달콤한 마무리", image: cremeBrulee },
];

export const STAGES = [
  { song: "바보에게 바보가", singer: "Mugeol Cho" },
  { song: "다시 만난 세계", singer: "Yena Song" },
  // 곡과 가수는 당일 공개합니다. 화면에서는 물음표 아이콘과 점선 테두리로 표시됩니다.
  { song: "당일 공개", singer: "비밀 초대 가수", secret: true },
];

// TODO: 예시 후기입니다. 실제 후기(예: 쉐프의 요리를 먹어본 분들)로 교체한 뒤
// REVIEWS_ARE_SAMPLES 를 false 로 바꾸세요. true 인 동안 화면에 '예시' 표시가 붙습니다.
export const REVIEWS_ARE_SAMPLES = false;

export const REVIEWS = [
  { text: "안심이 이렇게 두꺼울 수 있다는 걸 처음 알았어요.", author: "김○○", rating: 5 },
  { text: "마라샹궈에서 갑자기 베이징이 느껴졌습니다.", author: "이○○", rating: 4.5 },
  { text: "명란 카르보나라 레시피를 끝까지 안 알려주셨어요.", author: "박○○", rating: 4 },
  { text: "고기 굽는 소리만 들어도 오길 잘했다 싶었어요.", author: "최○○", rating: 5 },
  { text: "칼질하는 모습이 거의 공연이었습니다.", author: "정○○", rating: 4.5 },
  { text: "배불러서 노래를 못 부를 줄 알았는데 다 불렀어요.", author: "한○○", rating: 5 },
];

export const NOTICES = [
  `선착순 ${EVENT.capacity}명 한정으로 진행합니다.`,
  "참가비는 대관료, 음식, 주류를 모두 포함합니다.",
  "식재료를 미리 준비하는 행사로, 신청 후 환불은 불가합니다.",
  "상세 장소는 확정 후 참가자분께 개별 안내드립니다.",
];

export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
