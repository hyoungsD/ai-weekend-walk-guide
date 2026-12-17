// 아이콘 스프라이트: App에서 한 번만 렌더링하고, <Icon name="..." />이 <use>로 참조한다.
// 모양은 design/*.html 시안의 <symbol>과 같다. 색은 currentColor라 CSS에서 정한다.
const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const CLOUD_HIGH = 'M7.5 14.5h9.5a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 6.2a4.2 4.2 0 0 0 .5 8.3z';

export function IconSprite() {
  return (
    <svg width="0" height="0" className="visually-hidden" aria-hidden="true" focusable="false">
      <symbol id="i-sun" viewBox="0 0 24 24">
        <g {...stroke}>
          <circle cx="12" cy="12" r="4.5" fill="currentColor" fillOpacity=".2" />
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
        </g>
      </symbol>
      <symbol id="i-cloud" viewBox="0 0 24 24">
        <g {...stroke}>
          <path d="M7.5 18.5h9.5a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 10.2a4.2 4.2 0 0 0 .5 8.3z" fill="currentColor" fillOpacity=".15" />
        </g>
      </symbol>
      <symbol id="i-rain" viewBox="0 0 24 24">
        <g {...stroke}>
          <path d={CLOUD_HIGH} fill="currentColor" fillOpacity=".15" />
          <path d="M9 17.5l-1 3M13 17.5l-1 3M17 17.5l-1 3" />
        </g>
      </symbol>
      <symbol id="i-snow" viewBox="0 0 24 24">
        <g {...stroke}>
          <path d={CLOUD_HIGH} fill="currentColor" fillOpacity=".15" />
          <circle cx="8.5" cy="18.5" r="1" fill="currentColor" />
          <circle cx="12.5" cy="20.5" r="1" fill="currentColor" />
          <circle cx="16.5" cy="18.5" r="1" fill="currentColor" />
        </g>
      </symbol>
      <symbol id="i-pin" viewBox="0 0 24 24">
        <g {...stroke}>
          <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" />
          <circle cx="12" cy="10" r="2.3" />
        </g>
      </symbol>
      <symbol id="i-ext" viewBox="0 0 24 24">
        <g {...stroke}>
          <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
        </g>
      </symbol>
      <symbol id="i-check" viewBox="0 0 24 24">
        <g {...stroke}>
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </g>
      </symbol>
      <symbol id="i-people" viewBox="0 0 24 24">
        <g {...stroke}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
          <circle cx="17" cy="9" r="2.5" />
          <path d="M15.5 14.2A4.5 4.5 0 0 1 21 18.5" />
        </g>
      </symbol>
      <symbol id="i-free" viewBox="0 0 24 24">
        <g {...stroke}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M8.3 9l1.8 6 1.9-6 1.9 6 1.8-6M7.6 12h8.8" />
        </g>
      </symbol>
      <symbol id="i-alert" viewBox="0 0 24 24">
        <g {...stroke}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7.5v5.5M12 16.2v.3" />
        </g>
      </symbol>
      <symbol id="i-calendar" viewBox="0 0 24 24">
        <g {...stroke}>
          <rect x="4" y="5.5" width="16" height="14.5" rx="2" />
          <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
        </g>
      </symbol>
      <symbol id="i-image" viewBox="0 0 24 24">
        <g {...stroke}>
          <rect x="3.5" y="5" width="17" height="14" rx="2" />
          <circle cx="9" cy="10" r="1.6" />
          <path d="M4 17l5-4.5 4 3.5 3-2.5 4 3.5" />
        </g>
      </symbol>
      <symbol id="i-arrow" viewBox="0 0 24 24">
        <g {...stroke}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </g>
      </symbol>
      <symbol id="i-retry" viewBox="0 0 24 24">
        <g {...stroke}>
          <path d="M4 12a8 8 0 0 1 14-5.3M20 4v4h-4M20 12a8 8 0 0 1-14 5.3M4 20v-4h4" />
        </g>
      </symbol>
    </svg>
  );
}
