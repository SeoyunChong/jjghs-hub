// 24px 격자, 선 굵기 1.75. 색은 currentColor를 따라간다.
const paths = {
  // 1조 제주 바다 플로깅: 파도
  wave: (
    <>
      <path d="M2 10c1.67 0 1.67-2 3.33-2s1.67 2 3.34 2 1.66-2 3.33-2 1.67 2 3.33 2 1.67-2 3.34-2 1.66 2 3.33 2" />
      <path d="M2 16c1.67 0 1.67-2 3.33-2s1.67 2 3.34 2 1.66-2 3.33-2 1.67 2 3.33 2 1.67-2 3.34-2 1.66 2 3.33 2" />
    </>
  ),
  // 2조 오늘의 탄소배출량: 게이지
  gauge: (
    <>
      <path d="M3.5 17a8.5 8.5 0 0 1 17 0" />
      <path d="M12 17l3.5-4.5" />
      <path d="M13.4 17a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0z" fill="currentColor" stroke="none" />
    </>
  ),
  // 3조 제주그린루틴: 새싹
  sprout: (
    <>
      <path d="M12 20v-7.5" />
      <path d="M12 14C12 10.5 9.5 8 5.5 8c0 3.5 2.5 6 6.5 6z" />
      <path d="M12 12c0-3 2-5.5 6-5.5 0 3-2 5.5-6 5.5z" />
      <path d="M7.5 20h9" />
    </>
  ),
  // 4조 에코볼: 임시 펭귄 (실제 로고를 받으면 교체)
  penguin: (
    <>
      <path d="M12 3.5c-3.3 0-5.5 2.8-5.5 6.5v4.5c0 3.6 2.4 6 5.5 6s5.5-2.4 5.5-6V10c0-3.7-2.2-6.5-5.5-6.5z" />
      <path d="M12 11.5c-1.6 0-2.6 1.3-2.6 3.1v.6c0 1.7 1 2.75 2.6 2.75s2.6-1.05 2.6-2.75v-.6c0-1.8-1-3.1-2.6-3.1z" />
      <path d="M11.25 9 12 9.75l.75-.75" />
      <path d="M11.05 7.25a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0z" fill="currentColor" stroke="none" />
      <path d="M14.55 7.25a.8.8 0 1 1-1.6 0 .8.8 0 0 1 1.6 0z" fill="currentColor" stroke="none" />
    </>
  ),
}

export default function Icon({ name, className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  )
}
