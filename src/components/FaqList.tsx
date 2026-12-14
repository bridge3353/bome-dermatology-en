/** Native details/summary accordion: works without script, no lines between rows, only space. */
export default function FaqList({
  faqs,
  className = '',
  tone = 'paper',
}: {
  faqs: { question: string; answer: string }[];
  className?: string;
  tone?: 'paper' | 'dark';
}) {
  if (faqs.length === 0) return null;
  const answerTone = tone === 'dark' ? 'text-field-ink/80' : 'text-muted';
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {faqs.map((f) => (
        <details key={f.question} className="group">
          <summary className="flex min-h-[44px] cursor-pointer items-start justify-between gap-6 py-3 text-[1.125rem] font-medium leading-snug md:text-[1.25rem]">
            <span>{f.question}</span>
            <span aria-hidden className="chevron mt-2" />
          </summary>
          <p className={`max-w-prose pb-4 pr-10 text-[1.0625rem] leading-relaxed ${answerTone}`}>{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
