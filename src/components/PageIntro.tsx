import type { ReactNode } from 'react';
import { withBasePath } from '@/lib/assetPath';

/**
 * Opening of an inner page: the heading as a caption to a wide photograph that runs off the
 * bottom of the first screen. Without an image it is a plain type-led opening.
 */
export default function PageIntro({
  title,
  lead,
  image,
  imageAlt = '',
  children,
}: {
  title: string;
  lead?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="pt-[calc(var(--header-h)+clamp(3.5rem,7vw,7rem))]">
      <div className="page-grid gap-y-8">
        <h1 className="col-span-4 text-h1 md:col-span-9">{title}</h1>
        {lead ? (
          <p className="col-span-4 max-w-[46ch] text-lead text-muted md:col-span-5 md:col-start-1">{lead}</p>
        ) : null}
        {children ? <div className="col-span-4 md:col-span-6 md:col-start-7 md:self-end">{children}</div> : null}
      </div>
      {image ? (
        <div className="mt-14 md:mt-20 md:pl-[8.333vw]">
          <img
            src={withBasePath(image)}
            alt={imageAlt}
            loading="eager"
            decoding="async"
            className="aspect-[4/5] w-full object-cover sm:aspect-[16/9] md:aspect-[21/9]"
          />
        </div>
      ) : null}
    </section>
  );
}
