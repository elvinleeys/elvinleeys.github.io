import type { Episode } from "./types.ts";

// 배열 순서 = 화 번호. 뒤에 추가하면 목록과 이전/다음 화가 자동으로 맞춰진다.
export const soridam: Episode[] = [
  {
    title: "실시간 소음 측정의 잦은 리렌더링과 차트 반영 지연",
    summary: "전환 렌더링 4.5ms → 1.3~2.3ms / 차트 반영 간격 250ms → 100ms",
    measured: true,
    tags: ["프론트엔드", "렌더링 성능", "실시간 차트"],
    video: { placeholder: "측정 화면 녹화, React Profiler 캡처", src: "/videos/soridam/episode-1.mp4" },
    thumbnail: { placeholder: "측정 화면", src: "/images/soridam/episode-1.webp" },
    problem: [
      "마이크 입력이 짧은 주기로 계속 들어와 상태가 과도하게 갱신됐습니다. 측정값이 바뀔 때마다 여러 컴포넌트가 함께 다시 그려져 한 번에 최대 17.4ms가 걸렸고, 소음이 차트에 표시되지 않는 문제도 있었습니다.",
      "갱신 횟수를 줄이려고 setInterval로 값을 모아 넘기자, 이번에는 측정을 시작한 직후부터 소음 변화가 차트에 늦게 나타났습니다.",
    ],
    cause: [
      "setInterval은 정해진 간격이 지나야 실행됩니다. 250ms 동안 모은 값의 평균을 넘겼기 때문에 첫 측정값도 250ms를 기다려야 했고, 순간적인 소음 변화는 평균에 묻혔습니다.",
      "소리를 읽는 일과 화면을 갱신하는 일이 한 hook에 묶여 있어, 둘의 주기를 따로 조절하기 어려웠습니다.",
      "차트와 준비 화면을 전환할 때 쓴 AnimatePresence의 렌더링 비용도 더해졌습니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "소리를 읽는 AudioEngine과 화면 갱신 주기를 정하는 scheduler를 분리했습니다.",
          "소리는 requestAnimationFrame으로 화면 프레임마다 읽습니다. requestAnimationFrame은 브라우저가 화면을 새로 그리기 직전에 실행되는 함수입니다.",
          "화면에는 평균을 기다리지 않고 100ms마다 가장 최근 값을 넘겨, 반영은 빠르게 하면서 상태 갱신은 초당 약 10번으로 제한했습니다.",
          "차트와 통계 컴포넌트가 Zustand 상태에서 필요한 값만 골라 구독하게 하고, 화면 전환은 AnimatePresence 대신 opacity로 바꿨습니다.",
        ],
      },
      {
        type: "code",
        code: `// AudioEngine: 화면 프레임마다 소리를 읽는다
private loop = (listener: (db: number) => void) => {
  this.analyser.getFloatTimeDomainData(dataArray);
  // … 데시벨(finalDb) 계산
  listener(finalDb);
  this.animationFrame = requestAnimationFrame(() => this.loop(listener));
};

// scheduler: 100ms마다 가장 최근 값만 화면에 넘긴다
const push = (db: number) => {
  latestDb = db;
};
const start = () => {
  timer = setInterval(() => onUpdate(latestDb), 100);
};`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "실시간 측정 화면",
            point: "문제 발견, 방향 결정",
            mine: "잦은 리렌더링과 차트 반영 지연을 발견하고, 소리를 읽는 주기와 화면을 갱신하는 주기를 나누는 방향을 정함",
            ai: "후보 제시와 코드 초안 작성",
          },
        ],
      },
    ],
    result: [
      "소리는 프레임마다 읽으면서도 화면은 100ms마다 갱신해, 리렌더링을 제한하면서 소음 변화를 더 빨리 보여 줍니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["차트에 넘기는 값", "250ms 동안 모은 값의 평균", "100ms마다 가장 최근 값"],
          ["소리 읽기와 화면 갱신", "hook 하나에서 함께 처리", "AudioEngine과 scheduler로 분리"],
        ],
      },
      {
        type: "bars",
        title: "차트와 준비 화면 전환의 렌더링 비용",
        groups: [
          {
            bars: [
              { label: "개선 전", value: "4.5ms", percent: 100, before: true },
              { label: "개선 후", value: "1.3~2.3ms", percent: 40 },
            ],
          },
        ],
      },
      { type: "note", text: "100ms는 코드에 설정한 갱신 간격이며, 실제 반영 지연 시간은 따로 측정하지 않았습니다." },
    ],
    learned: [
      "setInterval은 시작하자마자 실행되지 않고, 첫 실행도 정해진 간격만큼 기다린다는 점을 배웠습니다. 화면이 다시 그려지는 주기(보통 1초에 60번)보다 자주 상태를 바꾸면 보이지 않는 렌더링만 늘어난다는 점과, 이 주기에 맞춰 실행되는 requestAnimationFrame도 알게 됐습니다.",
    ],
  },
  {
    title: "멈춘 화면처럼 보이는 측정 시작 지연",
    summary: "평균 2.8초의 준비 시간을 '준비 중' 상태로 안내",
    tags: ["프론트엔드", "사용자 경험"],
    video: { placeholder: "측정 시작 화면 녹화, 준비 중 안내", src: "/videos/soridam/episode-2.mp4" },
    thumbnail: { placeholder: "측정 시작 화면", src: "/images/soridam/episode-2.webp" },
    problem: [
      "측정 버튼을 누른 뒤 첫 소음이 입력되기까지 평균 약 2.8초가 걸렸습니다. 그동안 화면에는 '측정 중'이라고 나오지만 데시벨은 00에 멈춰 있어, 사용자가 멈춘 것으로 오해할 수 있었습니다. 소리를 읽지 못하는 동안에도 15초 측정 시간은 줄어들었습니다.",
    ],
    cause: [
      "측정을 시작할 때 AudioContext를 만들고 마이크를 연결하는 과정이 끝나야 소리를 읽을 수 있었습니다. AudioContext는 브라우저에서 소리를 분석하는 객체입니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "페이지를 그릴 때 AudioContext를 미리 준비해 두는 방식을 실험해, 시작 시간을 2.8초에서 24ms까지 줄였습니다.",
          "하지만 마이크까지 미리 연결하면 측정하지 않을 때도 마이크가 켜져 있어 리소스가 낭비될 수 있다고 판단해 채택하지 않았습니다.",
          "대신 준비 과정을 '준비 중' 상태로 따로 두어 마이크 아이콘과 안내 문구를 보여 주고, 준비하는 동안에도 취소할 수 있게 했습니다.",
        ],
      },
      {
        type: "code",
        code: `const start = async () => {
  startPreparing(); // 버튼을 누르면 바로 '준비 중'을 보여 준다

  try {
    const engine = engineRef.current;
    await engine.prepare(); // AudioContext 생성, 마이크 연결
    // … 준비 중에 취소했으면 종료

    startMeasurement(); // 준비가 끝나면 '측정 중'으로 바꾼다
    // … 소리 읽기 시작
  } catch {
    resetMeasurement(); // 마이크 연결에 실패하면 처음 상태로 되돌린다
  }
};`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "측정 준비 과정",
            point: "실험 결과 판단",
            mine: "미리 준비하는 방식의 속도와 마이크가 계속 켜지는 부담을 비교해, 속도 대신 '준비 중' 안내를 선택",
            ai: "후보 제시와 코드 초안 작성",
          },
        ],
      },
    ],
    result: [
      "준비 시간 자체는 줄이지 않았지만, 버튼을 누르면 바로 '준비 중' 화면이 나타나 기다리는 이유를 알 수 있습니다.",
      {
        type: "table",
        title: "화면 변화",
        rows: [
          ["준비하는 동안의 화면", "'측정 중' 안내, 데시벨은 00", "마이크 아이콘과 '마이크를 준비하고 있어요' 안내"],
          ["15초 측정 시작", "버튼을 누른 즉시", "마이크 준비가 끝난 뒤"],
          ["마이크가 켜지는 시점", "측정 버튼을 누른 뒤", "그대로 유지"],
        ],
      },
      {
        type: "bars",
        title: "미리 준비하는 방식의 실험 결과 (미채택)",
        groups: [
          {
            bars: [
              { label: "적용 전", value: "2.8초", percent: 100, before: true },
              { label: "실험", value: "24ms", percent: 0.8 },
            ],
          },
        ],
      },
    ],
    learned: [
      "setInterval과 코드 구조를 차례로 의심한 끝에, AudioContext를 준비하고 마이크를 연결하는 과정 자체에 시간이 걸린다는 점을 알게 됐습니다. 마이크를 계속 켜 두면 소리 처리가 멈추지 않아 휴대폰 배터리가 빨리 닳을 수 있다는 점도 배웠습니다.",
    ],
  },
  {
    title: "불러올 때마다 평균을 다시 계산하는 소음 지도",
    summary: "LCP 18~20초 → 2.4~3.3초",
    measured: true,
    tags: ["프론트엔드", "백엔드", "지도 성능"],
    video: { placeholder: "소음 지도 화면 녹화, Lighthouse 캡처", src: "/videos/soridam/episode-3.mp4" },
    thumbnail: { placeholder: "소음 지도 화면", src: "/images/soridam/episode-3.webp" },
    problem: [
      "지도를 열거나 움직일 때마다 마커가 늦게 나타났고, 마커 API 응답은 최대 2.9초까지 걸렸습니다.",
      "Lighthouse 기준 LCP가 18~20초, TBT가 2~3초였습니다. LCP는 화면의 가장 큰 요소가 그려지기까지 걸린 시간, TBT는 화면이 입력에 반응하지 못한 시간입니다.",
    ],
    cause: [
      "서버가 마커 요청을 받을 때마다 장소별 측정 기록을 모아 평균 소음을 다시 계산했습니다.",
      "화면에서는 지도를 움직일 때마다 요청과 마커 생성이 반복됐고, Kakao SDK를 중복으로 불러올 가능성도 있었습니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "백엔드: 소음 데이터를 저장할 때 장소(Place)의 평균값(avgDecibelCached)을 함께 갱신해, 마커 요청은 저장된 값만 읽게 했습니다.",
          "프론트엔드: 지도 이동이 250ms 동안 멈췄을 때만 현재 화면 영역의 마커를 요청하도록 디바운스를 적용했습니다. 디바운스는 연속된 동작의 마지막 한 번만 실행하는 방법입니다.",
          "프론트엔드: 마커 이미지를 캐시하고, 이미 있는 마커는 다시 만들지 않고 바뀐 것만 갱신했습니다. SDK도 한 번만 불러오게 했습니다.",
        ],
      },
      {
        type: "code",
        code: `// 서버: 저장할 때 평균을 갱신한다
const avg = updatedPlace.totalDecibel / updatedPlace.measurementCount;
await Place.updateOne(
  { _id: updatedPlace._id },
  { $set: { avgDecibelCached: Number(avg.toFixed(2)) } },
);

// 화면: 같은 마커 이미지는 한 번만 만든다
export function getCachedMarkerImage(src: string, size: number) {
  const key = \`\${src}-\${size}\`;
  const cached = markerImageCache.get(key);
  if (cached) return cached;
  // … 이미지를 만들어 캐시에 저장
}`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "평균 소음 저장",
            point: "원인 진단, 구조 변경",
            mine: "AI가 낸 원인 후보를 검증해 스키마 문제로 좁히고, 통계를 저장 시점에 갱신하는 구조를 제안",
            ai: "원인 후보 목록 제시, 코드 초안 작성",
          },
          {
            feature: "지도 요청과 마커",
            point: "방식 선택, 결과 측정",
            mine: "직접 써 보며 조금만 움직여도 다시 불러오는 문제를 찾고, 마커 이미지 캐시와 화면 영역 기준 요청을 선택, 빌드 후 Lighthouse로 결과 측정",
            ai: "처리 방법 후보 제안, 코드 초안 작성, 네트워크 Timing 교차 확인 추천",
          },
        ],
      },
    ],
    result: [
      "LCP는 빌드한 뒤 Lighthouse로 10회 측정한 평균이며, 측정이 맞는지 네트워크 Timing으로 데이터 응답 지연도 함께 확인했습니다.",
      {
        type: "bars",
        title: "개선 전후 비교 (범위 값은 중간값으로 그렸습니다)",
        groups: [
          {
            title: "LCP",
            bars: [
              { label: "개선 전", value: "18~20초", percent: 100, before: true },
              { label: "개선 후", value: "2.4~3.3초 (약 80~87%↓)", percent: 15 },
            ],
          },
          {
            title: "Marker API 응답",
            bars: [
              { label: "개선 전", value: "최대 2.9초", percent: 100, before: true },
              { label: "개선 후", value: "약 20~30ms (약 99%↓)", percent: 0.8 },
            ],
          },
          {
            title: "TBT",
            bars: [
              { label: "개선 전", value: "2~3초", percent: 100, before: true },
              { label: "개선 후", value: "330~700ms (약 70~85%↓)", percent: 20.7 },
            ],
          },
          {
            title: "Rendering",
            bars: [
              { label: "개선 전", value: "652ms", percent: 100, before: true },
              { label: "개선 후", value: "177ms (73%↓)", percent: 27.2 },
            ],
          },
          {
            title: "Scripting",
            bars: [
              { label: "개선 전", value: "140ms", percent: 100, before: true },
              { label: "개선 후", value: "54ms (61%↓)", percent: 38.5 },
            ],
          },
        ],
      },
    ],
    learned: [
      "프론트엔드 최적화만으로는 한계가 있어 백엔드 스키마 설계로 함께 보완했습니다. 병목을 프론트엔드와 백엔드로 나누지 않고 찾아 해결하는 경험을 얻었습니다.",
    ],
  },
  {
    title: "조회할 때마다 측정 기록을 다시 집계하는 장소 상세",
    summary: "시간대별 통계 계산 O(N) → O(1)",
    tags: ["백엔드", "데이터 구조"],
    video: { placeholder: "장소 상세 화면, 서버 처리 시간 측정", src: "/videos/soridam/episode-4.mp4" },
    thumbnail: { placeholder: "장소 상세 화면", src: "/images/soridam/episode-4.webp" },
    problem: [
      "장소 상세를 열 때마다 그 장소에 쌓인 측정 기록을 모두 훑어 시간대별 평균을 계산했습니다.",
      "장소의 측정 기록이 N개면 계산량도 N에 비례해 늘어나는 O(N) 구조라, 기록이 쌓일수록 느려질 우려가 있었습니다.",
    ],
    cause: ["장소에는 통계가 저장되어 있지 않아, 조회할 때마다 측정 기록을 시간대별로 묶어 평균을 구해야 했습니다."],
    solution: [
      {
        type: "steps",
        items: [
          "장소(Place)에 누적 소음 합계(totalDecibel)와 시간대별 합계, 개수(timeSlotStats) 필드를 추가했습니다.",
          "소음 데이터를 등록하면 MongoDB의 $inc로 합계와 개수를 더하고, 삭제하면 같은 값을 빼도록 했습니다.",
          "조회할 때는 집계하지 않고 장소 한 건을 읽어, 시간대별 합계를 개수로 나누기만 합니다.",
        ],
      },
      {
        type: "code",
        code: `// 등록: 합계와 개수를 함께 더한다 (삭제할 때는 같은 값을 뺀다)
await Place.findByIdAndUpdate(place._id, {
  $inc: {
    measurementCount: 1,
    totalDecibel: avgDecibel,
    [\`timeSlotStats.\${slot}.count\`]: 1,
    [\`timeSlotStats.\${slot}.totalDecibel\`]: avgDecibel,
  },
});

// 조회: 저장된 합계를 개수로 나눈다
const stat = place.timeSlotStats[slot];
const db = stat.count > 0 ? Math.round(stat.totalDecibel / stat.count) : 0;`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "장소 통계 구조",
            point: "원인 진단, 구조 변경",
            mine: "스켈레톤이 오래 남는 문제를 발견하고, AI가 낸 원인 후보를 검증해 스키마 문제로 좁힌 뒤 통계 필드를 저장 시점에 갱신하는 구조를 제안",
            ai: "원인 후보 목록 제시, 코드 초안 작성",
          },
        ],
      },
    ],
    result: [
      "시간대별 통계는 측정 기록이 몇 개든 장소 한 건만 읽어 계산합니다. 더미 데이터로 비교하니 평균 조회 시간이 1만 건에서 약 34%, 5만 건에서 약 25% 줄었습니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["시간대별 평균", "측정 기록 전체를 집계, O(N)", "장소 한 건의 합계와 개수로 계산, O(1)"],
          ["등록과 삭제", "측정 기록만 변경", "측정 기록과 장소 통계를 함께 변경"],
        ],
      },
      {
        type: "bars",
        title: "더미 데이터 규모별 평균 조회 시간",
        groups: [
          {
            title: "1만 건 (약 34% 감소)",
            bars: [
              { label: "개선 전", value: "27.811ms", percent: 100, before: true },
              { label: "개선 후", value: "18.234ms", percent: 65.6 },
            ],
          },
          {
            title: "5만 건 (약 25% 감소)",
            bars: [
              { label: "개선 전", value: "19.713ms", percent: 100, before: true },
              { label: "개선 후", value: "14.815ms", percent: 75.2 },
            ],
          },
        ],
      },
      {
        type: "note",
        text: "O(1)은 시간대별 통계 계산에만 해당합니다. 최근 한줄평 20개는 여전히 측정 기록에서 찾습니다.",
      },
    ],
    learned: [
      "데이터가 많아질수록 조회할 때마다 집계하는 비용이 커진다는 점을 배웠습니다. 정보처리기사를 공부하며 익힌 반정규화를 직접 적용해 보며, 조회가 빨라지는 대신 등록과 삭제 때 통계도 함께 맞춰야 한다는 점을 경험했습니다.",
    ],
  },
  {
    title: "부모 요소의 스타일에 영향받는 Modal과 SideBar",
    summary: "React Portal로 본문 밖의 전용 컨테이너에 렌더링",
    tags: ["프론트엔드", "컴포넌트 설계"],
    video: { placeholder: "Modal과 SideBar 화면 녹화, DOM 구조 비교", src: "/videos/soridam/episode-5.mp4" },
    thumbnail: { placeholder: "Modal 화면", src: "/images/soridam/episode-5.webp" },
    problem: [
      "Modal과 SideBar는 화면에서 가장 위에 보여야 하지만, DOM에서는 여러 부모 요소 안쪽 깊은 곳에 있어 부모의 스타일에 영향을 받을 수 있었습니다.",
    ],
    cause: [
      "부모에 transform이 있으면 position: fixed의 기준이 화면이 아니라 그 부모로 바뀝니다. 부모가 opacity 등으로 별도의 쌓임 맥락(겹치는 순서를 따로 정하는 묶음)을 만들면, 안쪽 요소의 z-index를 아무리 높여도 그 묶음 밖의 요소보다 위로 올라갈 수 없습니다.",
      "소리담은 페이지를 전환할 때 본문 전체에 opacity 애니메이션을 적용해, 본문 안에 둔 요소가 이런 영향을 받을 수 있는 구조였습니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "React의 createPortal로 지정한 컨테이너에 화면을 그리는 ClientOnlyPortal을 만들었습니다.",
          "Modal은 body 바로 아래에, SideBar는 본문 내용과 분리된 전용 컨테이너에 렌더링했습니다.",
          "서버에는 document가 없으므로 브라우저에서 화면이 나타난 뒤에만 Portal을 실행하게 했습니다.",
          "필터와 장소 상세 BottomSheet에도 같은 컴포넌트를 재사용했습니다.",
        ],
      },
      {
        type: "code",
        code: `export default function ClientOnlyPortal({ children, containerId }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => setIsClient(true), []);
  if (!isClient) return null; // 서버에서는 그리지 않는다

  const container = document.getElementById(containerId);
  if (!container) return null;

  return createPortal(children, container);
}

// 어느 화면에서 열어도 body 아래의 #modal에 그려진다
<ClientOnlyPortal containerId="modal">
  <InfoModal isOpen={currentModal === "info"} onClose={closeModal} />
</ClientOnlyPortal>`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "Portal 적용",
            point: "문제 발견, 방법 선택",
            mine: "Modal과 SideBar가 부모 스타일에 영향받을 수 있는 구조를 발견하고, React Portal로 분리하는 방법을 선택",
            ai: "Portal 컴포넌트 코드 작성",
          },
        ],
      },
    ],
    result: [
      "Modal은 페이지 본문의 스타일과 상관없이 표시되고, SideBar도 본문 내용과 분리되어 부모 스타일에 영향받을 가능성이 줄었습니다.",
      {
        type: "table",
        title: "DOM 위치 변화",
        rows: [
          ["Modal", "페이지 본문 안쪽", "body 바로 아래의 #modal"],
          ["SideBar", "페이지 본문 안쪽", "저장 화면 레이아웃의 #sidebar"],
        ],
      },
      {
        type: "note",
        text: "SideBar의 컨테이너는 아직 페이지 전환 영역 안에 있어, Modal처럼 body 바로 아래로 옮기는 일이 남아 있습니다.",
      },
    ],
    learned: [
      "그동안 Modal과 SideBar를 조건부 렌더링으로만 구현했는데, DOM에서 놓인 위치에 따라 상위 요소의 스타일에 영향을 받을 수 있다는 점을 배웠습니다. 특히 상위 요소의 transform이나 opacity가 위치 기준과 겹치는 순서를 바꿀 수 있어, Portal로 분리하는 이유를 이해했습니다.",
    ],
  },
  {
    title: "차트 가운데에 값을 넣기 어려운 Chart.js",
    summary: "Chart.js → react-circular-progressbar, Recharts",
    tags: ["프론트엔드", "차트", "디자인 시스템"],
    video: { placeholder: "측정 차트와 장소 상세 차트, 교체 전후 비교", src: "/videos/soridam/episode-6.mp4" },
    thumbnail: { placeholder: "측정 차트와 시간대별 차트", src: "/images/soridam/episode-6.webp" },
    problem: [
      "디자인대로라면 소음 측정 화면은 원형 차트 가운데에 현재 데시벨과 남은 시간을, 장소 상세 BottomSheet는 막대 가운데에 측정 데이터 수를 보여 줘야 했습니다.",
      "해커톤 때 쓴 Chart.js로는 차트 안의 원하는 위치에 원하는 모양으로 글자를 넣기 어려웠습니다.",
    ],
    cause: [
      "Chart.js는 차트를 canvas에 그림처럼 그립니다. 차트 안에 React 요소를 바로 넣을 수 없어, 가운데 글자를 넣으려면 플러그인으로 직접 그리거나 차트 위에 요소를 겹치고 위치를 맞춰야 합니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "SVG로 그리는 라이브러리로 교체했습니다. SVG는 도형과 글자가 각각 요소로 남아 위치와 스타일을 따로 정할 수 있습니다.",
          "소음 측정: react-circular-progressbar의 CircularProgressbarWithChildren을 써서 원 안에 데시벨과 시간을 React 요소로 넣었습니다.",
          "장소 상세: Recharts의 LabelList로 막대 가운데에는 데이터 수를, 현재 시간대의 막대 위에는 데시벨을 표시했습니다.",
          "두 차트를 디자인 시스템 패키지에 넣고 Storybook으로 문서화했습니다.",
        ],
      },
      {
        type: "code",
        code: `// 소음 측정: 원 안에 React 요소를 그대로 넣는다
<CircularProgressbarWithChildren value={progressValue} maxValue={120}>
  <p>{displayDb}</p>
  <p>{time}</p>
</CircularProgressbarWithChildren>

// 장소 상세: 막대의 위치와 크기를 받아 가운데에 데이터 수를 그린다
const renderCountLabel = ({ x, y, width, height, value }) => (
  <text x={x + width / 2} y={y + height / 2} textAnchor="middle">
    {value}
  </text>
);

<Bar dataKey="db">
  <LabelList dataKey="count" content={renderCountLabel} />
</Bar>`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "차트 라이브러리 교체",
            point: "문제 발견, 방법 선택",
            mine: "Chart.js로는 디자인을 맞추기 어렵다고 판단해, SVG 기반 원형 차트 라이브러리와 Recharts로 교체하기로 결정",
            ai: "차트 컴포넌트 코드 작성",
          },
        ],
      },
    ],
    result: [
      "디자인대로 원형 차트 가운데에는 데시벨과 시간을, 막대 가운데에는 데이터 수를 표시했습니다.",
      {
        type: "table",
        title: "차트 변화",
        rows: [
          ["소음 측정", "Chart.js 선 그래프, 값은 차트 밖에 표시", "원형 차트 가운데에 데시벨과 시간 표시"],
          ["장소 상세", "Chart.js 막대그래프, 막대 위에 글자 표시", "Recharts 막대 가운데에 데이터 수 표시"],
          ["그리는 방식", "canvas", "SVG"],
        ],
      },
    ],
    learned: [
      "라이브러리를 고를 때는 기능뿐 아니라 화면을 그리는 방식도 확인해야 한다는 점을 배웠습니다. canvas는 차트를 한 장의 그림처럼 그려 안쪽에 요소를 넣기 어렵지만, SVG는 도형과 글자가 각각 요소로 남아 위치와 스타일을 따로 정할 수 있습니다.",
    ],
  },
];
