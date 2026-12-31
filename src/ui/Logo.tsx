// Each string is one row of 4x4-unit pixels.
const LETTERS = ['#####.###.#...#', '...#...#..##.##', '...#...#..#.#.#', '...#...#..#...#', '#..#...#..#...#', '#..#...#..#...#', '.##...###.#...#'];
const PIXELS = LETTERS.flatMap((row, y) => [...row].flatMap((c, x) => (c === '#' ? [{ x: x * 4 + 6, y: y * 4 + 6 }] : [])));

/** The Jim logo: blocky 8-bit lettering on a pixel speech bubble. */
export function Logo() {
  const block = (fill: string, dx = 0, dy = 0, grow = 0) =>
    PIXELS.map((p) => <rect key={`${p.x}-${p.y}`} x={p.x + dx - grow} y={p.y + dy - grow} width={4 + grow * 2} height={4 + grow * 2} fill={fill} />);
  return (
    <svg className="logo" viewBox="0 0 76 52" shapeRendering="crispEdges" role="img" aria-label="Jim">
      <path fill="#1a1033" d="M4 0H72V2H74V4H76V40H74V42H72V44H30V46H28V48H26V50H24V52H20V44H4V42H2V40H0V4H2V2H4Z" />
      <path fill="#ffd93d" d="M4 2H72V4H74V40H72V42H28V44H26V46H24V48H22V42H4V40H2V4H4Z" />
      <path fill="#fff6b8" d="M4 4H72V6H4Z" />
      {block('#1a1033', 0, 0, 1)}
      {block('#1a1033', 2, 2, 1)}
      {block('#e6276b')}
    </svg>
  );
}
