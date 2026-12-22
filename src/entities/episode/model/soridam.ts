import type { Episode } from "./types.ts";

// 배열 순서 = 화 번호. 뒤에 추가하면 목록과 이전/다음 화가 자동으로 맞춰진다.
export const soridam: Episode[] = [
  {
    title: "실시간 소음 측정 중 과도한 리렌더링",
    summary: "AnimatePresence 4.5ms → 1.3~2.3ms",
    measured: true,
    tags: ["프론트엔드", "렌더링 성능"],
    video: { placeholder: "측정 화면 녹화, React Profiler 캡처" },
    thumbnail: { placeholder: "측정 화면" },
    problem: [
      "마이크 입력이 짧은 주기로 들어오면서 상태가 과도하게 갱신됐고, 측정값이 바뀔 때마다 여러 컴포넌트가 동시에 다시 그려져 한 번에 최대 17.4ms가 걸렸습니다.",
    ],
    cause: [
      "측정값이 바뀌면 화면 전체가 다시 그려지는 구조였고, 차트와 준비 화면 전환에 쓴 AnimatePresence의 비용도 더해졌습니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "Zustand 상태와 컴포넌트를 역할별로 나눠, 값이 바뀐 부분만 다시 그리게 했습니다.",
          "차트와 준비 화면 전환을 AnimatePresence 대신 opacity 전환으로 바꿔 비용을 줄였습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: 역할별 store 분리 예시]" },
    ],
    result: [
      "측정값이 바뀌면 관련된 컴포넌트만 다시 그려집니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [["다시 그려지는 범위", "측정값이 바뀌면 화면 전체", "관련된 컴포넌트만"]],
      },
      {
        type: "bars",
        title: "AnimatePresence 렌더링 비용",
        groups: [
          {
            bars: [
              { label: "개선 전", value: "4.5ms", percent: 100, before: true },
              { label: "개선 후", value: "1.3~2.3ms", percent: 40 },
            ],
          },
        ],
      },
    ],
    learned: ["실시간 데이터에서는 다시 그려지는 범위를 줄이는 것이 체감 성능에 가장 크게 작용했습니다."],
  },
  {
    title: "데이터가 늘수록 느려지는 장소 상세 조회",
    summary: "10만 건 기준 서버 처리 약 30% 감소",
    measured: true,
    tags: ["백엔드", "데이터 구조"],
    video: { placeholder: "장소 상세 화면, 서버 처리 시간 측정" },
    thumbnail: { placeholder: "장소 상세 화면" },
    problem: ["장소 상세를 조회할 때마다 측정 데이터 전체를 훑어 시간대별 평균을 계산했습니다."],
    cause: [
      "조회하는 순간에 집계하는 구조라, 데이터가 늘수록 조회 비용도 함께 커지는 O(N) 구조였습니다. O(N)은 데이터 수에 비례해 처리 시간이 늘어난다는 뜻입니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "장소(Place)에 누적 합계(totalDecibel)와 시간대별 통계(timeSlotStats) 필드를 추가했습니다.",
          "소음 데이터를 등록하거나 삭제할 때 MongoDB $inc로 통계를 바로 갱신했습니다.",
          "조회할 때는 집계 대신 장소 한 건만 읽도록 바꿨습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: $inc로 시간대별 통계 갱신 예시]" },
    ],
    result: [
      "10만 건 환경에서 서버 처리 시간을 약 30% 줄였고, 데이터가 늘어도 조회가 느려지지 않는 구조가 됐습니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["조회 방식", "전체 스캔 → 그룹 집계 → 시간대별 평균 계산", "장소 한 건 조회, 저장된 통계값 사용"],
          ["데이터 증가 영향", "큼 (O(N))", "거의 없음 (O(1))"],
        ],
      },
      { type: "note", text: "약 30%는 서버 처리 시간 기준이라는 한계가 있습니다." },
    ],
    learned: [{ type: "aside", text: "[작성]" }],
  },
  {
    title: "실시간 차트의 반영 지연",
    summary: "실험 단계 · 수치 측정 전",
    tags: ["프론트엔드", "실시간 차트"],
    video: { placeholder: "측정 차트 녹화, 반영 속도 비교" },
    thumbnail: { placeholder: "측정 차트" },
    problem: ["상태 갱신을 줄이려고 setInterval로 데이터량을 줄이자, 소음 변화가 차트에 늦게 반영됐습니다."],
    cause: [
      "setInterval은 정해진 간격마다만 값을 넘겨서, 간격 사이에 생긴 소음 변화는 다음 주기가 올 때까지 차트에 나타나지 않았습니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "requestAnimationFrame 구조로 바꿔, 차트가 소리 변화에 더 빨리 반응하도록 실험했습니다. requestAnimationFrame은 브라우저가 화면을 새로 그리기 직전마다 실행되는 함수입니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: requestAnimationFrame 갱신 루프 예시]" },
    ],
    result: [
      "아직 실험 단계라 반영 속도를 수치로 측정하지 않았습니다.",
      { type: "note", text: "측정 결과: [반영 지연 측정값]" },
    ],
    learned: [{ type: "aside", text: "[작성]" }],
  },
  {
    title: "측정 시작까지 평균 2.8초 걸리는 지연",
    summary: "선생성 3.6초 → 24ms · 위험 때문에 보류",
    measured: true,
    tags: ["프론트엔드", "초기화"],
    video: { placeholder: "측정 시작 화면 녹화, 준비 중 안내" },
    thumbnail: { placeholder: "측정 시작 화면" },
    problem: ["마이크 연결과 AudioContext 초기화 때문에, 측정을 시작하기까지 평균 약 2.8초가 걸렸습니다."],
    cause: [
      "AudioContext는 브라우저에서 소리를 분석하는 객체로, 측정을 시작할 때 마이크 연결과 함께 만들어지면서 시간이 걸렸습니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "AudioContext를 미리 만들어 두는 선생성을 실험해 3.6초에서 24ms까지 줄였습니다.",
          "하지만 메모리 누수 위험이 있어 선생성은 채택하지 않았습니다.",
          "대신 측정이 준비되는 동안 '준비 중' 안내를 보여 주도록 보완했습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: 준비 중 안내 상태 처리 예시]" },
    ],
    result: [
      "속도보다 안정성을 택해 선생성은 보류했고, 기다리는 동안 무엇이 진행 중인지 안내합니다.",
      {
        type: "bars",
        title: "AudioContext 선생성 실험 (미채택)",
        groups: [
          {
            bars: [
              { label: "개선 전", value: "3.6초", percent: 100, before: true },
              { label: "개선 후", value: "24ms", percent: 0.8 },
            ],
          },
        ],
      },
    ],
    learned: ["속도만 좇지 않고 안정성과 사용자 안내를 함께 고려하는 선택을 배웠습니다."],
  },
  {
    title: "소음 지도 초기 로딩이 느린 문제",
    summary: "LCP 18~20초 → 2.4~3.3초",
    measured: true,
    tags: ["프론트엔드", "백엔드", "지도 성능"],
    video: { placeholder: "소음 지도 화면 녹화, Lighthouse 캡처" },
    thumbnail: { placeholder: "소음 지도 화면" },
    problem: [
      "Lighthouse 기준 LCP가 18~20초, TBT가 2~3초였고, 마커 API 응답은 최대 2.9초까지 걸렸습니다. LCP는 화면의 가장 큰 요소가 그려지기까지 걸린 시간, TBT는 화면이 입력에 반응하지 못한 시간입니다.",
    ],
    cause: [
      "프론트엔드에서는 지도를 움직일 때마다 마커를 다시 만들었고, Kakao SDK를 중복으로 불러올 가능성이 있었습니다.",
      "백엔드에서는 마커 요청마다 MongoDB에서 평균 소음을 계산했습니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "프론트엔드: SDK를 한 번만 불러오고, 마커 이미지를 캐시하고, debounce와 화면 영역(bounds) 기준으로 요청했습니다.",
          "프론트엔드: FSD 구조로 역할을 나눴습니다 (createMapController, MarkerManager).",
          "백엔드: 기록을 저장할 때 avgDecibel을 미리 갱신해, 마커 요청은 계산 없이 바로 응답하게 했습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: bounds 기준 요청과 avgDecibel 갱신 예시]" },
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
];
