/** Flat blank of a 16 x 16 x 2 in. pizza box, drawn in inches: 40.6 long, 20 wide. */
export function Dieline() {
  const cut = "M2 2 H18 V0.6 H20 V2 H22 V0.6 H22.1 V2 H38 L38.6 2.3 V0.6 H40.6 V19.4 H38.6 V17.7 L38 18 H22.1 V19.4 H22 V18 H20 V19.4 H18 V18 H2 L0 17 V3 Z";
  const fold = "M2 2 V18 M18 2 V18 M20 2 V18 M22 2 V18 M38 2 V18";
  return (
    <figure>
      <svg viewBox="-1.5 -3.4 44 27.2" role="img" aria-label="Flat die line of a 16 inch pizza box: 40.6 inches long and 20 inches wide, with base, wall and lid panels" className="h-auto w-full">
        <rect x="-0.4" y="-0.4" width="41.4" height="20.8" fill="#e2c49f" />
        <path d={cut} fill="var(--color-kraft)" stroke="#0f2550" strokeWidth=".16" strokeLinejoin="round" />
        <path d={fold} stroke="#0f2550" strokeWidth=".1" strokeDasharray=".6 .4" fill="none" />
        {[5, 8, 11.2, 14.2].map((y) => <rect key={y} x="18.7" y={y} width=".55" height="1.6" rx=".27" fill="#fff" stroke="#0f2550" strokeWidth=".08" />)}
        <g fill="#c4281c" transform="translate(30 10)">
          <circle r="5.1" fill="none" stroke="#c4281c" strokeWidth=".45" />
          <text textAnchor="middle" y=".1" fontSize="2.05" fontWeight="800">YOUR</text>
          <text textAnchor="middle" y="2.1" fontSize="2.05" fontWeight="800">BRAND</text>
        </g>
        <g fontSize="1.15" fill="#0f2550" fontWeight="600" textAnchor="middle">
          <text x="10" y="10.4">Base 16 x 16</text>
          <path d="M0 -1.4 H40.6 M0 -2 V-.8 M40.6 -2 V-.8" stroke="#0f2550" strokeWidth=".1" />
          <rect x="16.8" y="-2.4" width="7" height="2" fill="#f3ece2" /><text x="20.3" y="-1">40.6 in.</text>
          <text x="19" y="22.6">Wall 2 in.</text><path d="M19 21.4 V18.5" stroke="#0f2550" strokeWidth=".1" />
          <text x="33.5" y="22.6">20 in. wide</text>
        </g>
      </svg>
      <figcaption className="mt-1 text-sm text-soft">A 16 inch box as it ships: one flat piece of board. The flat size sets how many fit in a container.</figcaption>
    </figure>
  );
}
