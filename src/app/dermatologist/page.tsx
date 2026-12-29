import type { Metadata } from 'next';
import Link from 'next/link';
import { CLINIC_PROFILE, DOCTOR_PROFILES } from '@/data/clinic';
import { buildDermatologistGuideJsonLd } from '@/lib/seo';
import { withBasePath } from '@/lib/assetPath';
import JsonLd from '@/components/JsonLd';
import MotionReveal from '@/components/MotionReveal';
import BookButton from '@/components/BookButton';
import FaqList from '@/components/FaqList';
import ConciergeRow from '@/components/ConciergeRow';

export const metadata: Metadata = {
  title: 'Board-Certified Dermatologist in Korea | 11-Year Training & Verification',
  description:
    'Understand what defines a Korean Board-Certified Dermatologist (피부과전문의): 11 years of medical school, internship and residency, comparison with general practitioners, and how to verify official AKD accreditation.',
  alternates: { canonical: '/dermatologist/' },
};

const COMPARISON_ROWS: {
  criterion: string;
  koreanLabel: string;
  general: string;
  specialist: string;
}[] = [
  {
    criterion: 'Medical License',
    koreanLabel: '의사 면허',
    general: 'Medical License (MD)',
    specialist: 'Medical License + National Board-Certified Dermatologist Qualification',
  },
  {
    criterion: 'Post-Graduate Training',
    koreanLabel: '수련 과정',
    general: '6 years medical school + 1 year internship',
    specialist: '6 years medical school + 1 year internship + 4 years dermatology residency (11 years total)',
  },
  {
    criterion: 'Board Certification',
    koreanLabel: '전문의 자격',
    general: 'None (general medical practice)',
    specialist: 'Ministry of Health & Welfare Dermatology Specialist License',
  },
  {
    criterion: 'Scope of Practice',
    koreanLabel: '진료 가능 범위',
    general: 'Limited aesthetic procedures',
    specialist: 'Full medical dermatologic disease care and energy/injectable procedures',
  },
  {
    criterion: 'Skin Pathology Diagnosis',
    koreanLabel: '피부 질환 진단',
    general: 'Limited differential diagnosis',
    specialist: 'Differential medical diagnosis and evidence-based pathology management',
  },
  {
    criterion: 'Treatment Planning',
    koreanLabel: '치료 계획 수립',
    general: 'General symptomatic approach',
    specialist: 'Root-cause, anatomy-calibrated plans prioritizing barrier recovery',
  },
];

const PATHWAY_STEPS = [
  {
    step: '01 · 6 Years',
    sub: '의과대학 6년',
    title: 'Medical School',
    detail:
      'Following competitive national entrance exams, two years of pre-clinical sciences (anatomy, physiology, biochemistry) and four years of hospital clinical rotations.',
  },
  {
    step: '02 · KMLE',
    sub: '의사 국가시험',
    title: 'Licensing Exam',
    detail:
      'Passing the Korean Medical Licensing Examination (KMLE) grants legal qualification to practice general medicine.',
  },
  {
    step: '03 · 1 Year',
    sub: '인턴 1년',
    title: 'Hospital Internship',
    detail:
      'One year rotating across internal medicine, surgery, pediatrics, emergency care and dermatology inside an accredited training hospital.',
  },
  {
    step: '04 · 4 Years',
    sub: '피부과 전공의 4년',
    title: 'Dermatology Residency',
    detail:
      'Competitive four-year specialist residency training focused exclusively on cutaneous biology, dermatopathology, inflammatory disease, surgical oncology and laser physics.',
  },
  {
    step: '05 · Top ~2%',
    sub: '피부과 전문의 시험',
    title: 'Board Certification',
    detail:
      'Passing the national Board Examination confers official Dermatology Specialist credentials (피부과전문의), held by roughly 2% of physicians in Korea.',
  },
];

const VERIFICATION_STEPS = [
  {
    title: 'Check clinic naming law',
    detail:
      'Under Korean medical law, clinics opened by a board-certified dermatologist include "피부과" (Dermatology) directly in the clinic name, such as 보메피부과의원 (BOMÉ Dermatologic Clinic). General practitioner beauty clinics in Korea must label themselves as "진료과목: 피부과" (Department: Dermatology) or generic clinic/aesthetic names.',
  },
  {
    title: 'Look for the red AKD seal',
    detail:
      'Registered members of the Association of Korean Dermatologists (대한피부과의사회) display the official red square "피부과 전문의" emblem shown beside the BOMÉ wordmark in our header.',
  },
  {
    title: 'Verify board credentials',
    detail:
      'Patients can confirm the national specialist certificate inside the clinic and look up physician registration through the Association of Korean Dermatologists portal (akd.or.kr).',
  },
];

const THREE_PILLARS = [
  {
    title: 'Specialist Diagnosis',
    korean: '피부과전문의의 정확한 진단',
    detail:
      'Every skin concern, from pigment differentiation to acne inflammation or deep facial laxity, is evaluated first by one of BOMÉ’s two board-certified dermatologists.',
  },
  {
    title: 'Tailored Plans',
    korean: '개인별 맞춤 치료 설계',
    detail:
      'Tissue planes, dermal thickness and barrier condition dictate energy parameters, skin booster selection and recovery intervals rather than fixed package templates.',
  },
  {
    title: 'Documented Outcomes',
    korean: '과정으로 증명되는 결과',
    detail:
      'Treatment progress is documented objectively across standardized VECTRA 3D views and clear clinical milestones rather than short-term surface claims.',
  },
];

const FAQS = [
  {
    question: 'What does the red "피부과 전문의" mark beside BOMÉ’s logo mean?',
    answer:
      'The red square emblem is issued by the Association of Korean Dermatologists (대한피부과의사회, AKD) to identify clinics led by nationally licensed board-certified dermatologists who completed the full 11-year medical school, internship and dermatology residency track.',
  },
  {
    question: 'In Korea, can a non-dermatologist clinic legally offer lasers and injectables?',
    answer:
      'Yes. Any licensed general physician in Korea may perform cosmetic procedures without completing a four-year dermatology residency. Checking whether a clinic carries "피부과" directly in its registered name and displays the official AKD specialist credential helps patients distinguish specialists from non-specialist clinics.',
  },
  {
    question: 'Why does board certification matter for cosmetic devices like Ultherapy PRIME or BBL HERO?',
    answer:
      'Accurate pre-treatment diagnosis prevents complications such as worsening melasma after inappropriate light heat, uneven volume loss from over-treating thin fat planes, or masking an underlying dermatologic rash prior to laser energy.',
  },
  {
    question: 'Are all consultations and procedures at BOMÉ supervised by board-certified dermatologists?',
    answer:
      'Yes. Both Dr. Hyun-jung Kwon, M.D. and Dr. Soo-yi Choi, M.D. are nationally certified dermatology specialists, full members of the Korean Dermatological Association and the Association of Korean Dermatologists, and oversee diagnosis and energy calibration.',
  },
];

export default function DermatologistGuidePage() {
  const h = CLINIC_PROFILE.specialistHighlight;

  return (
    <>
      <JsonLd data={buildDermatologistGuideJsonLd(FAQS)} />

      {/* Hero Stage */}
      <section className="bg-bg pb-section pt-[calc(var(--header-h)+clamp(2.5rem,5vw,4.5rem))]" aria-labelledby="board-title">
        <div className="page-grid items-start gap-y-12">
          <div className="col-span-4 md:col-span-12 lg:col-span-7">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-baseline gap-x-2 text-small text-muted">
                <li>
                  <Link href="/" className="link-quiet">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>Board-Certified Dermatologist</li>
              </ol>
            </nav>
            <h1 id="board-title" className="mt-6 text-h1">
              Board-Certified Dermatologist
            </h1>
            <p lang="ko" className="mt-4 text-lead text-muted">
              11년의 수련 · 대한민국 의사 약 2%, 피부과전문의
            </p>
            <p className="mt-8 max-w-[46ch] text-lead text-ink">
              In South Korea, roughly 2% of licensed physicians hold national board certification in dermatology, earned only after six years of medical school, one internship year, four years of hospital dermatology residency and passing the national specialist board examination.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <BookButton>Consult a BOMÉ specialist</BookButton>
              <Link href="/specialist/" className="link-quiet text-small font-medium text-ink">
                Meet Dr. Kwon &amp; Dr. Choi
              </Link>
            </div>
          </div>

          <aside className="col-span-4 bg-surface p-8 md:col-span-12 md:p-10 lg:col-span-4 lg:col-start-9">
            <div className="flex items-center gap-5">
              <img
                src={withBasePath('/images/brand/dermatologist-badge.png')}
                alt="Official Korean Association of Dermatologists Board-Certified Badge (피부과 전문의)"
                width={88}
                height={88}
                loading="eager"
                className="h-20 w-20 shrink-0 object-contain"
              />
              <div>
                <p className="tabular font-serif text-[clamp(2.8rem,4vw,3.8rem)] leading-none text-ink">2%</p>
                <p className="mt-2 text-small font-medium text-ink">Official AKD Specialist Seal</p>
              </div>
            </div>
            <p className="mt-6 text-body text-ink/90">{h.statLabel}</p>
            <p className="mt-5 text-small text-muted">
              Reference:{' '}
              <a
                href="https://akd.or.kr/dermatologist"
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet text-ink"
              >
                Association of Korean Dermatologists (akd.or.kr)
              </a>
            </p>
          </aside>
        </div>
      </section>

      {/* Comparison Matrix: General Physician vs. Board-Certified Dermatologist */}
      <section className="bg-surface py-section" aria-labelledby="compare-title">
        <div className="page-grid gap-y-10">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-8">
            <h2 id="compare-title" className="text-h2">
              Dermatologist vs. general physician
            </h2>
            <p className="mt-5 max-w-prose text-lead text-ink/90">
              While any general doctor in Korea may open an aesthetic clinic, board certification guarantees comprehensive pathological diagnosis alongside cosmetic device calibration.
            </p>
          </MotionReveal>

          <MotionReveal className="col-span-4 md:col-span-12">
            <div className="flex flex-col gap-8 md:hidden">
              {COMPARISON_ROWS.map((row) => (
                <div key={row.criterion}>
                  <p className="text-body font-medium text-ink">
                    {row.criterion} <span lang="ko" className="text-small font-normal text-muted">· {row.koreanLabel}</span>
                  </p>
                  <dl className="mt-2.5 flex flex-col gap-2 text-small">
                    <div>
                      <dt className="text-muted">General physician</dt>
                      <dd className="text-ink/85">{row.general}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-ink">Board-certified dermatologist (BOMÉ)</dt>
                      <dd className="font-medium text-ink">{row.specialist}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>

            <div className="hidden md:block" role="region" aria-labelledby="compare-title" tabIndex={0}>
              <table data-ui="spec-table" className="w-full table-fixed text-small lg:table-auto">
                <thead>
                  <tr className="text-label text-muted">
                    <th scope="col" className="font-medium">Clinical Criterion</th>
                    <th scope="col" className="font-medium">General Physician (Non-Specialist)</th>
                    <th scope="col" className="font-medium text-ink">Board-Certified Dermatologist (BOMÉ)</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.criterion}>
                      <th scope="row" className="font-medium text-ink">
                        {row.criterion}
                        <span lang="ko" className="block text-label font-normal text-muted">
                          {row.koreanLabel}
                        </span>
                      </th>
                      <td className="text-ink/80">{row.general}</td>
                      <td className="font-medium text-ink">{row.specialist}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Dark Chapter: 11-Year Pathway */}
      <section className="bg-field py-section text-field-ink" aria-labelledby="pathway-title">
        <div className="page-grid gap-y-12">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-4">
            <h2 id="pathway-title" className="text-h2">
              Eleven years dedicated to skin
            </h2>
            <p className="mt-6 max-w-prose text-body text-field-ink/85">
              Guided by the official curriculum of the Association of Korean Dermatologists, specialist certification spans medicine, surgery, pathology and longitudinal clinical supervision.
            </p>
          </MotionReveal>

          <MotionReveal as="ol" stagger className="col-span-4 flex list-none flex-col gap-10 md:col-span-12 lg:col-span-7 lg:col-start-6">
            {PATHWAY_STEPS.map((item, idx) => (
              <li key={item.step} className="flex flex-col gap-2 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-x-6">
                <div className="flex items-start gap-3">
                  <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" className="mt-1.5 shrink-0">
                    <circle
                      cx="7"
                      cy="7"
                      r="5"
                      fill="#8C7261"
                      className="focal-dot"
                      style={{ animationDelay: `${idx * 180}ms` }}
                    />
                    <circle cx="7" cy="7" r="2" fill="#F5F2EE" />
                  </svg>
                  <div>
                    <p className="tabular font-serif text-[1.125rem] leading-snug text-field-ink">{item.step}</p>
                    <p lang="ko" className="text-label text-field-muted">
                      {item.sub}
                    </p>
                  </div>
                </div>
                <div>
                  <h3 className="text-h3 leading-snug text-field-ink">{item.title}</h3>
                  <p className="mt-2 max-w-prose text-body text-field-ink/85">{item.detail}</p>
                </div>
              </li>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* How to Verify in Korea */}
      <section className="bg-bg py-section" aria-labelledby="verify-title">
        <div className="page-grid items-start gap-y-14">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-5">
            <h2 id="verify-title" className="text-h2">
              How to verify a real specialist
            </h2>
            <p className="mt-6 max-w-prose text-body text-ink/90">
              Nine out of ten patients seek a true dermatologist, yet street signs across Seoul often sound alike. Use these three visual and legal checks before starting any laser or injectable treatment.
            </p>
            <p className="mt-6">
              <a
                href="https://akd.or.kr/dermatologist/verify"
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet text-small font-medium text-ink"
              >
                Read the official AKD Korean verification guide
              </a>
            </p>
          </MotionReveal>

          <MotionReveal as="ol" stagger className="col-span-4 flex list-none flex-col gap-10 md:col-span-12 lg:col-span-6 lg:col-start-7">
            {VERIFICATION_STEPS.map((item, i) => (
              <li key={item.title} className="grid grid-cols-[2.75rem_1fr] gap-x-4">
                <span className="flex items-center gap-2 pt-1">
                  <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" className="shrink-0">
                    <circle
                      cx="5"
                      cy="5"
                      r="4"
                      fill="#8C7261"
                      className="focal-dot"
                      style={{ animationDelay: `${i * 220}ms` }}
                    />
                  </svg>
                  <span className="tabular font-serif text-h3 leading-none text-ink">{i + 1}</span>
                </span>
                <div>
                  <h3 className="text-h3 leading-snug text-ink">{item.title}</h3>
                  <p className="mt-3 max-w-prose text-body text-ink/90">{item.detail}</p>
                </div>
              </li>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* Three Clinical Pillars & BOMÉ Doctors */}
      <section className="bg-surface py-section" aria-labelledby="pillars-title">
        <div className="page-grid gap-y-14">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-7">
            <h2 id="pillars-title" className="text-h2">
              Three clinical commitments
            </h2>
            <p className="mt-5 max-w-prose text-lead text-ink/90">
              Both dermatologists at BOMÉ Dermatologic Clinic apply specialist training to every evaluation in Apgujeong.
            </p>
          </MotionReveal>

          <MotionReveal as="dl" stagger className="col-span-4 grid gap-x-10 gap-y-10 md:col-span-12 md:grid-cols-3">
            {THREE_PILLARS.map((pillar) => (
              <div key={pillar.title}>
                <dt className="font-serif text-h3 text-ink">{pillar.title}</dt>
                <dd lang="ko" className="mt-2 text-label text-muted">
                  {pillar.korean}
                </dd>
                <dd className="mt-4 max-w-[38ch] text-body text-ink/90">{pillar.detail}</dd>
              </div>
            ))}
          </MotionReveal>

          <MotionReveal as="ul" stagger className="col-span-4 grid gap-8 md:col-span-12 md:grid-cols-2">
            {DOCTOR_PROFILES.map((doc) => (
              <li key={doc.name} className="flex flex-col gap-6 bg-bg p-6 lg:flex-row lg:items-center">
                <img
                  src={withBasePath(doc.portraitImage)}
                  alt={`Portrait of ${doc.name}, ${doc.credentials}`}
                  width={180}
                  height={171}
                  loading="lazy"
                  className="h-36 w-36 shrink-0 object-cover"
                />
                <div className="min-w-0">
                  <h3 className="font-serif text-h3 text-ink">{doc.name}</h3>
                  <p className="mt-1 text-small font-medium text-muted">
                    {doc.credentials} · {doc.role}
                  </p>
                  <p className="mt-3 text-body text-ink/90">{doc.specialtyFocus ?? doc.headline}</p>
                  <p className="mt-4">
                    <Link href="/specialist/" className="link-quiet text-small font-medium text-ink">
                      View society memberships &amp; profile
                    </Link>
                  </p>
                </div>
              </li>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* Questions */}
      <section className="bg-bg py-section" aria-labelledby="dermatologist-faq-title">
        <div className="page-grid gap-y-10">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-5">
            <h2 id="dermatologist-faq-title" className="text-h2">
              Questions
            </h2>
            <p className="mt-5 max-w-prose text-body text-ink/90">
              Common questions from international patients choosing a dermatologist in Gangnam and Apgujeong.
            </p>
          </MotionReveal>
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-6 lg:col-start-7">
            <FaqList faqs={FAQS} />
          </MotionReveal>
        </div>
      </section>

      <ConciergeRow />
    </>
  );
}
