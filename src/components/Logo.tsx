const plane =
  "M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z";

export default function Logo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="22" fill="#F5C842" />
      <g fill="#fff">
        <path transform="translate(9 7) rotate(90 8 8) scale(0.7)" d={plane} />
        <path transform="translate(9 21) rotate(-90 8 8) scale(0.7)" d={plane} />
      </g>
    </svg>
  );
}
