import { withBasePath } from '@/lib/assetPath';

/**
 * Moving illustration drawn over the 1152×864 Ultherapy cross-section: the PRIME handpiece glides along
 * the skin and its acoustic cone focuses on the active plane (or opens into a scan sector for DeepSEE).
 * Geometry is in the drawing's own pixels, measured from the engraved tissue block. Pausing is handled
 * by the surrounding [data-living-demo] element.
 */

const W = 1152;
const H = 864;
const CX = 576; // glide centre
const FACE_Y = 158; // transducer acoustic face, resting on the epidermis
const BLOCK = { x0: 84, x1: 1067 };
const DEEPSEE_Y = 665;

const INK = '#1B1816';
const STONE = '#EAE3DA';

/** Handpiece cutout (169×574 px): its acoustic window is centred at x = 82 and rests on the skin. */
const HP = { w: 58.9, h: 200, srcW: 169, srcH: 574 };
const HP_X = CX - HP.w * (82 / HP.srcW);
const HP_Y = FACE_Y - HP.h;
const INDICATORS = [
  [97, 553],
  [106, 552],
  [115, 551],
].map(([x, y]) => ({ cx: HP_X + HP.w * (x / HP.srcW), cy: HP_Y + HP.h * (y / HP.srcH) }));

type Props = {
  layerId: string;
  topPercent: number;
  /** Colour code of the active cartridge. */
  color: string;
};

/** Tapered cone from a face half-width to a waist half-width at targetY. */
const cone = (face: number, waist: number, targetY: number) =>
  `${CX - face},${FACE_Y} ${CX + face},${FACE_Y} ${CX + waist},${targetY} ${CX - waist},${targetY}`;

/** Sonar arcs for the DeepSEE sector, centred on the virtual apex above the face. */
function sonarArcs() {
  const tan = (150 - 18) / (DEEPSEE_Y - FACE_Y);
  const apexY = FACE_Y - 18 / tan;
  const sin = tan / Math.sqrt(1 + tan * tan);
  const cos = 1 / Math.sqrt(1 + tan * tan);
  return [190, 300, 410, 520].map((r) => {
    const dx = Math.round(r * sin);
    const y = Math.round(apexY + r * cos);
    return `M${CX - dx} ${y} A${r} ${r} 0 0 0 ${CX + dx} ${y}`;
  });
}

const ARCS = sonarArcs();

export default function AcousticBeamOverlay({ layerId, topPercent, color }: Props) {
  const targetY = Math.round((H * topPercent) / 100);
  const scan = layerId === 'depth-deepsee';

  return (
    <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 h-full w-full">
      {/* Soft highlight behind the active tissue plane */}
      <g
        className="transition-transform duration-700 ease-quiet"
        style={{ transform: `translateY(${targetY}px)` }}
      >
        <rect x={BLOCK.x0} y={-18} width={BLOCK.x1 - BLOCK.x0} height={36} fill={color} opacity={0.1} />
        <rect x={BLOCK.x0} y={-6} width={BLOCK.x1 - BLOCK.x0} height={12} fill={STONE} opacity={0.35} />
      </g>

      <g className="transducer-glide">
        <g key={layerId} className="beam-in">
          {scan ? (
            <>
              <polygon points={cone(19, 168, DEEPSEE_Y)} fill={color} opacity={0.12} />
              <polygon points={cone(14, 120, DEEPSEE_Y)} fill={color} opacity={0.14} />
              <polygon points={cone(7, 46, DEEPSEE_Y)} fill={STONE} opacity={0.24} />
              {ARCS.map((d, i) => (
                <path
                  key={d}
                  d={d}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.25}
                  vectorEffect="non-scaling-stroke"
                  opacity={0.4}
                  className="sonar-arc"
                  style={{ animationDelay: `${i * 320}ms` }}
                />
              ))}
            </>
          ) : (
            <>
              <polygon points={cone(19, 12, targetY)} fill={color} opacity={0.12} />
              <polygon points={cone(15, 5, targetY)} fill={color} opacity={0.18} />
              <polygon points={cone(7, 2, targetY)} fill={STONE} opacity={0.24} />
              {/* Energy diverges just past the focus */}
              <polygon
                points={`${CX - 5},${targetY} ${CX + 5},${targetY} ${CX + 16},${targetY + 34} ${CX - 16},${targetY + 34}`}
                fill={color}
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
                  stroke={color}
                  strokeWidth={1.25}
                  vectorEffect="non-scaling-stroke"
                  opacity={0.45}
                  className="wave-ring"
                  style={{ animationDelay: `${i * 800}ms` }}
                />
              ))}
              <circle cx={CX} cy={targetY} r={3.5} fill={INK} />
            </>
          )}
        </g>

        {/* Ultherapy PRIME handpiece; the cartridge dots take the colour of the active transducer */}
        <image href={withBasePath('/images/treatments/ultherapy-prime-handpiece.png')} x={HP_X} y={HP_Y} width={HP.w} height={HP.h} />
        {INDICATORS.map((dot) => (
          <circle key={dot.cx} cx={dot.cx} cy={dot.cy} r={1.9} fill={color} className="transition-[fill] duration-500" />
        ))}
      </g>
    </svg>
  );
}
