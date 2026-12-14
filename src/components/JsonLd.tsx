/** Serialises structured data from `@/lib/seo` into a script tag. Accepts objects or pre-serialised strings. */
export default function JsonLd({ data }: { data: unknown }) {
  if (!data) return null;
  const json = typeof data === 'string' ? data : JSON.stringify(data);
  return (
    <script
      type="application/ld+json"
      // `<` is escaped so a stray "</script>" inside content can never close the tag.
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, '\\u003c') }}
    />
  );
}
