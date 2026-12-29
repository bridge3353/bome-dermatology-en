/**
 * Moving line illustration drawn over the 1152×864 Ultherapy cross-section: a transducer glides along
 * the skin and its acoustic cone focuses on the active plane (or opens into a scan sector for DeepSEE).
 * Geometry is in the drawing's own pixels, measured from the engraved tissue block.
 */

const W = 1152;
const H = 864;
const CX = 576; // glide centre
const FACE_Y = 158; // transducer acoustic face, resting on the epidermis
const BLOCK = { x0: 84, x1: 1067 };
const DEEPSEE_Y = 665;

const INK = '#1B1816';
const BRONZE = '#8C7261';
const STONE = '#EAE3DA';

type Props = {
  layerId: string;
  topPercent: number;
  paused: boolean;
};

/** Tapered cone from a face half-width to a waist half-width at targetY. */
const cone = (face: number, waist: number, targetY: number) =>
  `${CX - face},${FACE_Y} ${CX + face},${FACE_Y} ${CX + waist},${targetY} ${CX - waist},${targetY}`;

/** Sonar arcs for the DeepSEE sector, centred on the virtual apex above the face. */
function sonarArcs() {
  const apexY = 9;
  const tan = 150 / (DEEPSEE_Y - apexY);
  const sin = tan / Math.sqrt(1 + tan * tan);
  const cos = 1 / Math.sqrt(1 + tan * tan);
  return [250, 360, 470, 580].map((r) => {
    const dx = Math.round(r * sin);
    const y = Math.round(apexY + r * cos);
    return `M${CX - dx} ${y} A${r} ${r} 0 0 0 ${CX + dx} ${y}`;
  });
}

const ARCS = sonarArcs();

export default function AcousticBeamOverlay({ layerId, topPercent, paused }: Props) {
  const targetY = Math.round((H * topPercent) / 100);
  const scan = layerId === 'depth-deepsee';
  const hold = paused ? '[animation-play-state:paused]' : '';

  return (
    <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 h-full w-full">
      {/* Soft highlight behind the active tissue plane */}
      <g
        className="transition-transform duration-300 ease-quiet motion-reduce:transition-none"
        style={{ transform: `translateY(${targetY}px)` }}
      >
        <rect x={BLOCK.x0} y={-18} width={BLOCK.x1 - BLOCK.x0} height={36} fill={BRONZE} opacity={0.1} />
        <rect x={BLOCK.x0} y={-6} width={BLOCK.x1 - BLOCK.x0} height={12} fill={STONE} opacity={0.35} />
      </g>

      <g className={`transducer-glide ${hold}`}>
        <g key={layerId} className="beam-in">
          {scan ? (
            <>
              <polygon points={cone(40, 168, DEEPSEE_Y)} fill={BRONZE} opacity={0.12} />
              <polygon points={cone(30, 120, DEEPSEE_Y)} fill={BRONZE} opacity={0.14} />
              <polygon points={cone(14, 46, DEEPSEE_Y)} fill={STONE} opacity={0.24} />
              {ARCS.map((d, i) => (
                <path
                  key={d}
                  d={d}
                  fill="none"
                  stroke={BRONZE}
                  strokeWidth={1.25}
                  vectorEffect="non-scaling-stroke"
                  opacity={0.4}
                  className={`sonar-arc ${hold}`}
                  style={{ animationDelay: `${i * 320}ms` }}
                />
              ))}
            </>
          ) : (
            <>
              <polygon points={cone(46, 12, targetY)} fill={BRONZE} opacity={0.12} />
              <polygon points={cone(32, 5, targetY)} fill={BRONZE} opacity={0.18} />
              <polygon points={cone(14, 2, targetY)} fill={STONE} opacity={0.24} />
              {/* Energy diverges just past the focus */}
              <polygon
                points={`${CX - 5},${targetY} ${CX + 5},${targetY} ${CX + 16},${targetY + 34} ${CX - 16},${targetY + 34}`}
                fill={BRONZE}
                opacity={0.08}
              />
              {[16, 24, 32].map((rx, i) => (
                <ellipse
                  key={rx}
                  cx={CX}
                  cy={targetY}
                  rx={rx}
                  ry={rx * 0.3}
                  fill="none"
                  stroke={BRONZE}
                  strokeWidth={1.25}
                  vectorEffect="non-scaling-stroke"
                  opacity={0.45}
                  className={`wave-ring ${hold}`}
                  style={{ animationDelay: `${i * 800}ms` }}
                />
              ))}
              <circle cx={CX} cy={targetY} r={3.5} fill={INK} />
            </>
          )}
        </g>

        {/* Transducer head: cable, neck, body, bronze collar, acoustic face */}
        <path
          d={`M${CX} 90 C${CX} 78 ${CX + 22} 72 ${CX + 44} 70`}
          fill="none"
          stroke={INK}
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
        <rect x={CX - 14} y={100} width={28} height={16} fill={STONE} stroke={INK} strokeWidth={1.25} vectorEffect="non-scaling-stroke" />
        <rect x={CX - 36} y={116} width={72} height={26} fill={STONE} stroke={INK} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        <line x1={CX - 30} x2={CX + 30} y1={123} y2={123} stroke={BRONZE} strokeWidth={1} vectorEffect="non-scaling-stroke" />
        <rect x={CX - 36} y={142} width={72} height={8} fill={BRONZE} />
        <rect x={CX - 34} y={150} width={68} height={8} fill={INK} />
      </g>
    </svg>
  );
}
