/** Borda que escorre sobre a seção seguinte, como queijo na chapa. */
export function Derretido({ cor, className = "" }: { cor: string; className?: string }) {
  const gotas = [[60, 34, 62], [190, 26, 30], [330, 44, 104], [470, 26, 44], [610, 36, 76], [760, 26, 34], [905, 46, 118], [1050, 28, 50], [1180, 38, 88], [1330, 28, 40]];
  return (
    <svg aria-hidden viewBox="0 0 1440 200" preserveAspectRatio="xMinYMin slice" className={`pointer-events-none absolute inset-x-0 top-full z-20 -mt-px h-24 w-full lg:h-48 ${className}`} fill={cor}>
      <rect width="1440" height="14" />
      {gotas.map(([x, l, h], i) => (
        <g key={x} className="gota" style={{ animationDelay: `${i * -0.7}s` }}>
          <path d={`M${x - l - 26} 12C${x - l / 2 - 6} 14 ${x - l / 2} 24 ${x - l / 2} 40V${h}A${l / 2} ${l / 2} 0 0 0 ${x + l / 2} ${h}V40C${x + l / 2} 24 ${x + l / 2 + 6} 14 ${x + l + 26} 12Z`} />
        </g>
      ))}
    </svg>
  );
}
