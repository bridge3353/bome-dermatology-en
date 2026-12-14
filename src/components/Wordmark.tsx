import { withBasePath } from '@/lib/assetPath';

/**
 * BOMÉ monogram (real BO/ME SVG mask) paired with English editorial typography,
 * taking the colour of its surface (bronze/ink on paper, paper over photographs).
 */
export default function Wordmark({
  className = '',
  monumental = false,
  label = 'BOMÉ Dermatologic Clinic',
}: {
  className?: string;
  monumental?: boolean;
  label?: string;
}) {
  const url = `url("${withBasePath('/images/brand/logo-mark.svg')}")`;

  if (monumental) {
    return (
      <div aria-label={label} className={`flex items-end gap-6 ${className}`}>
        <span
          aria-hidden
          className="inline-block aspect-[875/809] w-[clamp(3.2rem,8vw,7rem)] shrink-0 bg-current"
          style={{
            WebkitMaskImage: url,
            maskImage: url,
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
            WebkitMaskPosition: 'left bottom',
            maskPosition: 'left bottom',
          }}
        />
        <span className="font-serif text-[clamp(3.5rem,12vw,10.5rem)] leading-[0.82] tracking-[-0.03em]">
          BOMÉ
        </span>
      </div>
    );
  }

  return (
    <span aria-label={label} className={`inline-flex items-center gap-3 ${className}`}>
      <span
        aria-hidden
        className="inline-block aspect-[875/809] h-full shrink-0 bg-current"
        style={{
          WebkitMaskImage: url,
          maskImage: url,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskPosition: 'left center',
          maskPosition: 'left center',
        }}
      />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.35rem] tracking-[0.04em]">BOMÉ</span>
        <span className="mt-0.5 text-[13px] opacity-80">Dermatologic Clinic</span>
      </span>
    </span>
  );
}
