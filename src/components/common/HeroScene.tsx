// 홈 첫 화면 풍경 일러스트 (design/index.html 시안 그대로, 색은 tokens.css의 sc-* 클래스)
interface TreeProps {
  x: number;
  y: number;
  scale: number;
}

function Tree({ x, y, scale }: TreeProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect className="sc-trunk" x="-3" y="-6" width="6" height="18" rx="2" />
      <circle className="sc-tree-light" cx="-4" cy="-26" r="20" />
      <circle className="sc-tree" cx="2" cy="-22" r="18" />
    </g>
  );
}

const TREES: TreeProps[] = [
  { x: 110, y: 348, scale: 1.4 },
  { x: 180, y: 356, scale: 1.1 },
  { x: 1030, y: 334, scale: 1.5 },
  { x: 1110, y: 344, scale: 1.2 },
  { x: 330, y: 318, scale: 0.8 },
  { x: 760, y: 306, scale: 0.7 },
];

export function HeroScene() {
  return (
    <svg
      className="hero__scene"
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="아침 해가 낮게 뜬 언덕 사이로 동네 산책길이 이어지는 그림"
    >
      <circle className="sc-glow" cx="900" cy="176" r="96" />
      <circle className="sc-sun" cx="900" cy="176" r="56" />
      <path className="sc-far" d="M0 290 C 200 236 380 262 560 248 S 900 222 1200 262 V420 H0Z" />
      <path className="sc-mid" d="M0 326 C 240 290 420 316 640 300 S 980 282 1200 312 V420 H0Z" />
      <path className="sc-near" d="M0 364 C 300 340 600 358 900 346 S 1100 340 1200 350 V420 H0Z" />
      <path
        className="sc-path"
        d="M500 420 C 560 384 650 362 740 352 S 880 338 920 334 L 936 337 C 880 348 780 366 720 384 S 620 412 610 420Z"
      />
      {TREES.map((tree) => (
        <Tree key={`${tree.x}-${tree.y}`} {...tree} />
      ))}
    </svg>
  );
}
