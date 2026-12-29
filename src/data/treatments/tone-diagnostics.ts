import type { TreatmentDevice } from '../../types/clinic';

export const TONE_DIAGNOSTICS_DEVICES: TreatmentDevice[] = [
  {
    slug: 'bbl-hero',
    name: 'BBL HERO',
    koreanName: '비비엘 히어로',
    manufacturer: 'Sciton',
    category: 'Skin Quality & Tone',
    modality: 'Medical Device',
    image: '/images/devices/bbl-hero.png',
    shortTagline: 'Filtered Light for Sun Spots and Redness',
    editorialHeadline: 'BBL HERO for Sun Spots and Facial Redness in Apgujeong, Seoul',
    lastReviewedAt: '2026-12-29',
    headlineSummary:
      'At BOMÉ Dermatologic Clinic, the first decision is whether a brown spot or a red vessel is suitable for light treatment. The diagnosis guides filter choice and the areas to leave untreated.',
    sessionTime: '15–45 min (region-dependent)',
    downtime: 'Temporary redness and darkening of treated spots may occur.',
    anesthesia: 'Comfort measures depend on the application',
    recommendedCycle: 'Review response before repeating',
    directAnswer: {
      question: 'What does BBL HERO treat, and how does it work?',
      answer:
        'BBL HERO delivers filtered pulses of broadband light to selected benign sun spots and visible blood vessels. Melanin in pigment and hemoglobin in blood absorb the light and convert it to heat. At BOMÉ, Dr. Kwon checks for melasma, recent tanning and previous post-inflammatory hyperpigmentation before choosing a filter.',
      quickFacts: [
        { label: 'Technology', value: 'Sciton BroadBand Light, a form of intense pulsed light (IPL)' },
        { label: 'Targets', value: 'Melanin and hemoglobin' },
        { label: 'Full spot', value: '15 × 45 mm with smaller adapters available' },
        { label: 'Cooling', value: 'Sapphire contact window' },
      ],
    },
    clinicalIllustrations: {
      mechanismImage: '/images/treatments/bbl-hero-light.jpg',
      mechanismVideo: '/video/treatments/bbl-hero-light.mp4',
      mechanismAlt: 'BBL HERO handpiece with sapphire contact cooling gliding over skin while 515–560 nm pigment and 590+ nm vascular spectral filters target separate chromophores.',
      mechanismCaption: 'Interchangeable Smart Filters separate pigment and vascular wavelengths under continuous sapphire contact cooling.',
    },
    overview: [
      'Two brown marks on the same cheek may call for different care. A sharply defined solar lentigo can be a light treatment candidate. A broader patch that darkens each summer may be melasma, which can flare with heat or inflammation.',
      'For redness, the examination distinguishes fine visible vessels from flushing that comes and goes. A history of burning, breakouts or sensitivity can shift the first priority to managing rosacea or dermatitis.',
      'A recent tan changes how much light the surrounding skin absorbs. At BOMÉ in Apgujeong, Seoul, the dermatologist considers baseline skin tone, recent UV exposure and the way earlier inflammation healed before deciding whether to proceed.',
    ],
    targetIndications: [
      { title: 'Sun spots', description: 'Confirm that a focal brown mark is benign before considering a pulse.' },
      { title: 'Diffuse facial redness', description: 'Identify persistent redness and ask about rosacea triggers.' },
      { title: 'Visible vessels', description: 'Assess vessel size, distribution and proximity to sensitive areas.' },
      { title: 'Mixed photodamage', description: 'Map brown and red areas separately on sun-exposed skin.' },
    ],
    mechanismTitle: 'How filtered light reaches pigment and blood vessels',
    mechanismSubtitle: 'Spectral cutoffs, pulse timing and surface cooling',
    mechanismDescription:
      'Each Smart Filter blocks part of the light spectrum. A cutoff such as 515, 560 or 590 nm marks the lower edge of a range of wavelengths. Melanin and hemoglobin can both absorb light within that range. Pulse duration and energy influence heating in the target and surrounding skin. The cooled sapphire window helps limit surface heat.',
    depthOrTipSpecs: [
      { label: 'Smart Filters', targetLayer: 'Pigmented and vascular lesions', spec: 'Interchangeable spectral cutoffs', purpose: 'Select a range of wavelengths for the diagnosed concern.' },
      { label: 'Full spot', targetLayer: 'Broad skin fields', spec: '15 × 45 mm', purpose: 'Cover suitable areas with even contact.' },
      { label: 'Finesse adapters', targetLayer: 'Localized targets', spec: 'Reduced footprint', purpose: 'Confine exposure around smaller features.' },
      { label: 'Sapphire window', targetLayer: 'Epidermal interface', spec: 'Contact cooling', purpose: 'Manage surface heating during delivery.' },
    ],
    advantages: [
      { title: 'Separate plans for red and brown areas', description: 'The clinician can assess each color component on its own merits.' },
      { title: 'Adjustable coverage', description: 'Smaller adapters let the clinician work around a spot that needs further evaluation.' },
      { title: 'Contact cooling during each pass', description: 'Cooling helps manage the brief sensation of heat while light reaches the target.' },
    ],
    comparison: {
      title: 'BBL HERO, HydraFacial MD or LDM MED for uneven-looking skin?',
      subtitle: 'A darker spot, a rough surface and a flushed cheek can each change how skin looks in daylight.',
      headers: ['Clinical question', 'BBL HERO', 'HydraFacial MD', 'LDM MED'],
      rows: [
        ['What is the concern?', 'Benign pigment or superficial vessels', 'Surface buildup and congestion', 'Reactivity on intact skin'],
        ['What reaches the skin?', 'Filtered light pulses', 'Fluid, suction and topical solutions', 'Contact ultrasound through gel'],
        ['What needs checking?', 'Diagnosis, tanning and pigment history', 'Peel tolerance and recent procedures', 'Cause of redness and barrier condition'],
        ['What might be visible afterward?', 'Darker spots or redness', 'A brief flush', 'Changes related to the underlying condition'],
      ],
      bottomLine: 'A persistent brown mark deserves a diagnosis first. Surface cleansing can change texture, while reactive redness may need medical treatment before any device session.',
    },
    candidacy: {
      idealFor: [
        { title: 'Confirmed solar lentigines', detail: 'Discrete sun spots stand out against stable surrounding skin.' },
        { title: 'Persistent small vessels', detail: 'Fine facial vessels remain visible between flushing episodes.' },
        { title: 'Mixed sun damage', detail: 'The clinician can distinguish treatable patches from areas to avoid.' },
        { title: 'A window for sun protection', detail: 'Outdoor plans allow reliable UV protection during recovery.' },
      ],
      cautionOrDefer: [
        { title: 'A changing lesion', detail: 'New growth, bleeding or irregular color warrants examination before cosmetic care.' },
        { title: 'Recent tanning or sunburn', detail: 'Wait for the skin to settle and return to baseline before reassessment.' },
        { title: 'Melasma or prior pigment shifts', detail: 'Inflammation can deepen pigment, especially after previous post-inflammatory hyperpigmentation (PIH).' },
        { title: 'Light sensitivity', detail: 'Review medications, photosensitive disorders and active rashes before exposure.' },
      ],
    },
    timelineStages: [
      { phase: 'Before treatment', title: 'Identify the target', description: 'Review each spot and record where redness persists at rest.' },
      { phase: 'During the visit', title: 'Check the skin response', description: 'Brief warmth or a snapping sensation may accompany each pulse.' },
      { phase: 'First few days', title: 'Allow for darker flecks', description: 'Treated pigment may look more prominent as the surrounding redness settles.' },
      { phase: 'After healing', title: 'Compare each color separately', description: 'Review residual pigment and vessels in similar lighting before planning another session.' },
    ],
    protocolSteps: [
      { title: 'Review pigment history', description: 'Discuss tanning, melasma, previous PIH and current medicines.' },
      { title: 'Mark exclusions', description: 'Leave uncertain lesions untreated and fit appropriate eye protection.' },
      { title: 'Select the filter and footprint', description: 'Match the pulse settings and adapter to the target and skin tone.' },
      { title: 'Examine the treated field', description: 'Check for excess heat or swelling and explain expected spot darkening.' },
    ],
    specialistNote: 'Dr. Kwon may defer BBL HERO entirely when a recent tan, melasma or a history of PIH makes the surrounding skin too vulnerable to heat.',
    synergySlugs: ['ldm-med', 'vectra-h2'],
    postCare: [
      { title: 'Protect treated areas', guidance: 'Use shade, a hat and broad-spectrum sunscreen as directed by the clinic.' },
      { title: 'Let dark flecks shed', guidance: 'Wash gently and avoid picking, scrubbing or using a cleansing brush.' },
      { title: 'Check the restart date', guidance: 'Ask when to resume acids and retinoids, especially after a combined visit.' },
      { title: 'Report excess heat or pain', guidance: 'Contact BOMÉ promptly for blisters, worsening pain, redness or increasing swelling.' },
    ],
    clinicalEvidence: {
      reviewedBy: 'Dr. Hyun-jung Kwon, M.D. & Dr. Soo-yi Choi, M.D.',
      safetySummary: 'Redness, temporary swelling and darkening of individual spots can occur. Burns, blistering and lasting light or dark patches are possible. Eye protection is essential.',
      limitationsNote: 'The illustrated filters are examples. Their absorption ranges overlap, and a filter alone cannot predict safety or clearance. Pigment can recur with sun exposure.',
      sources: [
        { label: 'BBL Family product brochure, 2600-029-03 Rev K', publisher: 'Sciton', context: 'HERO filter cutoffs, spot dimensions, adapters and cooling.' },
        { label: 'Intense pulsed light therapy', publisher: 'DermNet', context: 'Light absorption, patient selection and adverse reactions.' },
        { label: 'Melasma', publisher: 'DermNet', context: 'Recurrence and pigment complications after light-based treatment.' },
      ],
    },
    faqs: [
      {
        question: 'Can every brown spot be treated with BBL HERO?',
        answer: 'No. A spot that changes shape, grows or bleeds needs a diagnosis before light exposure. The dermatologist may recommend closer examination or a biopsy and leave that area out of the treatment plan.',
      },
      {
        question: 'Is BBL HERO a laser?',
        answer: 'BBL HERO is an IPL system. It sends a filtered range of wavelengths in each pulse. A laser typically emits a much narrower range. Both can heat tissue, so the choice depends on what the examination shows.',
      },
      {
        question: 'Can I have BBL if I have melasma or darker skin?',
        answer: 'The dermatologist considers your natural skin tone, current tan and history of dark marks after irritation. Melasma can worsen after heat exposure. A plan for pigment control and sun protection may be safer than a light session.',
      },
      {
        question: 'Why are my sun spots darker after treatment?',
        answer: 'Individual spots can darken temporarily before the surface flakes away. Leave the flecks alone. A painful blister or a spreading dark patch needs prompt review, even if other spots look as expected.',
      },
      {
        question: 'Will treating visible vessels stop flushing?',
        answer: 'A reduction in visible vessels may leave episodes of flushing unchanged. Note whether exercise, heat or skincare triggers those episodes. That history helps the dermatologist decide whether you also need treatment for rosacea.',
      },
    ],
  },
  {
    slug: 'dermashine-pro',
    name: 'Dermashine Pro',
    koreanName: '더마샤인 프로',
    manufacturer: 'Huons Meditech',
    category: 'Skin Quality & Tone',
    modality: 'Medical Device',
    image: '/images/devices/dermashine-pro.png',
    shortTagline: 'Metered Multi-Needle Injection',
    editorialHeadline: 'Dermashine Pro for Intradermal Delivery in Apgujeong, Seoul',
    lastReviewedAt: '2026-12-29',
    headlineSummary:
      'BOMÉ Dermatologic Clinic assesses the proposed injectable first. The dermatologist then considers whether a powered multi-needle tip suits the treatment area, formulation and intended depth.',
    sessionTime: '15–45 min (region-dependent)',
    downtime: 'Small raised marks, redness or bruising may occur.',
    anesthesia: 'Comfort measures depend on the application',
    recommendedCycle: 'Review response before repeating',
    directAnswer: {
      question: 'Is Dermashine Pro a skin booster or an injector?',
      answer:
        'Dermashine Pro is a powered multi-needle injector that uses suction to bring skin into contact with a sterile cartridge. The clinician sets the depth and volume for each application. Clinical effects depend on the selected formulation, which requires a separate discussion of benefits, risks and alternatives before consent.',
      quickFacts: [
        { label: 'Device', value: 'Huons Meditech automatic mesotherapy injector' },
        { label: 'Cartridge', value: 'Sterile nine-pin tip' },
        { label: 'Controls', value: 'Needle depth and volume per application' },
        { label: 'Consent', value: 'Separate review of the named injectable' },
      ],
    },
    overview: [
      'A request for a “water injection” can refer to several products. At BOMÉ in Apgujeong, Seoul, the consultation starts with the name and ingredients of the proposed formulation and what it might change about dry or finely creased skin.',
      'When a compatible product calls for small deposits over a broad cheek area, repeated manual placement is one option. A powered injector offers a way to meter delivery across several entry points at once. Narrow or uneven contours may need another approach.',
      'Two people treated with the same handpiece can have different results and recovery. Product properties, the amount placed, skin thickness and the tendency to bruise all matter when planning a visit.',
    ],
    targetIndications: [
      { title: 'Dry-feeling skin', description: 'Check whether an injectable is appropriate after reviewing everyday barrier care.' },
      { title: 'Superficial creasing', description: 'Distinguish fine texture changes from folds caused by movement or volume loss.' },
      { title: 'Uneven texture', description: 'Check for inflamed lesions before mapping a field of entry sites.' },
      { title: 'Metered delivery', description: 'Consider repeated small applications of a compatible formulation.' },
    ],
    mechanismTitle: 'How the cartridge meters each application',
    mechanismSubtitle: 'Vacuum contact and adjustable needle placement',
    mechanismDescription:
      'Suction draws the surface toward the tip. In automatic mode a pressure sensor detects contact and the powered injector dispenses through the needle array. The clinician selects depth and volume according to the product and site. Curvature and skin movement can still affect placement.',
    depthOrTipSpecs: [
      { label: 'Contact sensor', targetLayer: 'Skin surface', spec: 'Vacuum pressure detection', purpose: 'Detect contact before automatic delivery.' },
      { label: 'Cartridge', targetLayer: 'Entry sites', spec: 'Sterile nine-pin array', purpose: 'Distribute an application across multiple points.' },
      { label: 'Depth control', targetLayer: 'Planned injection plane', spec: 'Adjustable needle extension', purpose: 'Match the site and formulation requirements.' },
      { label: 'Metering', targetLayer: 'Individual treatment fields', spec: 'Volume per application', purpose: 'Plan the amount delivered across the mapped area.' },
    ],
    advantages: [
      { title: 'Repeatable dispensing', description: 'A selected volume guides successive applications across a suitable field.' },
      { title: 'Contact feedback', description: 'Pressure sensing helps identify when the tip seats against the skin.' },
      { title: 'Regional adjustment', description: 'The clinician can reassess depth as the cheek becomes thinner or more curved.' },
    ],
    comparison: {
      title: 'Dermashine Pro and other ways to approach fine texture',
      subtitle: 'The delivery route determines whether a product enters the skin, stays on the surface or is unnecessary.',
      headers: ['Decision', 'Dermashine Pro', 'HydraFacial MD', 'EXION Fractional RF'],
      rows: [
        ['Method', 'Metered injection', 'Fluid-assisted cleansing', 'Radiofrequency microneedling'],
        ['Role of the tip', 'Deposit a selected product', 'Apply solutions and remove debris', 'Deliver energy through needles'],
        ['Main consideration', 'Formulation and injection plane', 'Congestion and peel tolerance', 'Scar pattern and tissue thickness'],
        ['Recovery planning', 'Raised marks and bruising', 'Possible sensitivity', 'Redness and healing after RF'],
      ],
      bottomLine: 'Ask which substance would be injected and why. A topical booster and an RF needle treatment involve different exposures and consent decisions.',
    },
    candidacy: {
      idealFor: [
        { title: 'A defined product goal', detail: 'You understand what the proposed formulation can realistically address.' },
        { title: 'Broad treatment field', detail: 'The area allows stable cartridge contact over several placements.' },
        { title: 'Intact skin', detail: 'The intended sites are free of active infection and inflamed lesions.' },
        { title: 'Time for visible marks', detail: 'Small bumps or bruises would be manageable before your next commitment.' },
      ],
      cautionOrDefer: [
        { title: 'Unclear ingredients', detail: 'Resolve the identity of the product and any allergy concern before consent.' },
        { title: 'Active skin disease', detail: 'Postpone injections through a rash, open skin or a cold sore.' },
        { title: 'Bleeding tendency', detail: 'Review bruising history and medicines with the clinician. Keep prescribed medication unchanged unless advised by the prescriber.' },
        { title: 'Previous injection problems', detail: 'Persistent nodules, swelling or a reaction to an earlier product need examination.' },
      ],
    },
    timelineStages: [
      { phase: 'Consultation', title: 'Name the injectable', description: 'Clarify ingredients, intended effect and alternatives before discussing the tip.' },
      { phase: 'At each placement', title: 'Suction and brief pinpricks', description: 'Tell the clinician if the pull feels painful or the sensation changes suddenly.' },
      { phase: 'Early recovery', title: 'Check the entry sites', description: 'Small raised points may settle before a bruise fades. Timing varies by product.' },
      { phase: 'Product review', title: 'Assess the original concern', description: 'Once swelling settles, compare texture and comfort with the pretreatment baseline.' },
    ],
    protocolSteps: [
      { title: 'Confirm product and consent', description: 'Review the formulation separately, including allergies, risks and prior procedures.' },
      { title: 'Map the injection area', description: 'Identify thin skin, irregular contours and sites to avoid.' },
      { title: 'Prepare the sterile cartridge', description: 'Clean the skin and check compatibility, contact, depth and metered volume.' },
      { title: 'Review the treated sites', description: 'Check skin color and comfort and explain product-specific warning signs.' },
    ],
    specialistNote: 'Dr. Kwon reviews allergies, previous procedures and the risks of the exact formulation. The injector alone cannot predict the clinical effect.',
    synergySlugs: ['ldm-med', 'bbl-hero'],
    postCare: [
      { title: 'Protect the entry points', guidance: 'Avoid rubbing or squeezing bumps. Follow the product instructions for cleansing and makeup.' },
      { title: 'Simplify skincare', guidance: 'Use the approved moisturizer and sun protection. Confirm when to restart exfoliants.' },
      { title: 'Watch for inflammation', guidance: 'Report increasing redness, swelling, discharge or tender nodules promptly to BOMÉ.' },
      { title: 'Recognize urgent symptoms', guidance: 'Seek immediate medical care for unusual pain, pale or dusky skin, vision changes or breathing difficulty.' },
    ],
    clinicalEvidence: {
      reviewedBy: 'Dr. Hyun-jung Kwon, M.D. & Dr. Soo-yi Choi, M.D.',
      safetySummary: 'Needle entry and suction can leave redness, bruises and raised marks. Infection, allergy and other complications depend in part on the product injected.',
      limitationsNote: 'Device specifications describe delivery. Evidence for one injectable cannot establish the effect or safety of another product delivered through the same tip.',
      sources: [
        { label: 'Dermashine PRO product specifications', publisher: 'Huons Meditech', context: 'Powered injection, pressure sensing and the nine-pin cartridge.' },
        { label: 'Dermashine Pro treatment information', publisher: 'BOMÉ Dermatologic Clinic', context: 'Formulation review, separate consent and expected skin marks.' },
        { label: 'Dermal Fillers (Soft Tissue Fillers)', publisher: 'U.S. FDA', context: 'Urgent vascular warning signs for filler injections. Risks vary with the chosen injectable.' },
      ],
    },
    faqs: [
      {
        question: 'What is in a Dermashine Pro injection?',
        answer: 'There is no fixed Dermashine formula. Ask for the product name, active ingredients and planned amount. You can review the evidence and decline the formulation even if powered delivery is technically possible.',
      },
      {
        question: 'Does the nine-pin tip make every injection equally deep?',
        answer: 'The depth setting controls needle extension. Skin thickness, curvature and the way the tip sits can change actual placement. The dermatologist may adjust the setting or leave out an area where contact is unreliable.',
      },
      {
        question: 'Does Dermashine Pro hurt less than hand injections?',
        answer: 'Some patients notice suction more than the pinpricks. Others find repeated contact uncomfortable. The treatment site, formulation and personal sensitivity affect discomfort, so discuss breaks and local comfort measures beforehand.',
      },
      {
        question: 'Can the injector prepare platelet-rich plasma?',
        answer: 'No. A system such as Zimmer Biomet GPS 3 separates a platelet-rich fraction from blood. Whether that preparation should be used, and which delivery method is appropriate, require a separate clinical decision.',
      },
      {
        question: 'How long will raised marks last after Dermashine Pro?',
        answer: 'The size of each deposit, the product and the site affect how quickly marks flatten. Ask for a recovery estimate for the proposed formulation. Contact the clinic if a bump becomes increasingly red, painful or firm.',
      },
    ],
  },
  {
    slug: 'hilowave-id',
    name: 'Hilowave ID',
    koreanName: '힐로웨이브id',
    manufacturer: 'Higher Corp. / SCL Co., Ltd.',
    category: 'Skin Quality & Tone',
    modality: 'Skin Booster',
    image: '/images/devices/hilowave-id.png',
    shortTagline: 'Intradermal HA for Surface Hydration',
    editorialHeadline: 'Hilowave ID Skin Booster for Dehydrated Skin in Apgujeong, Seoul',
    lastReviewedAt: '2026-12-29',
    headlineSummary:
      'At BOMÉ Dermatologic Clinic, Dr. Kwon considers Hilowave ID for dry, finely creased skin when the cheeks already have enough projection and a short visible recovery is important.',
    sessionTime: 'Confirmed after assessment and treatment-area mapping',
    downtime: 'Small marks, temporary redness or bruising may occur.',
    anesthesia: 'Local comfort measures selected after assessment',
    recommendedCycle: 'Review response and recovery before repeating',
    directAnswer: {
      question: 'How does Hilowave ID differ from original Hilowave?',
      answer:
        'Hilowave ID is a low-molecular-weight hyaluronic acid (HA) skin booster placed in small deposits in the upper dermis for diffuse hydration. Dr. Kwon considers ID when dry texture and a quick return to routine are priorities. Original Hilowave can also provide subtle support across a shallow cheek hollow.',
      quickFacts: [
        { label: 'Placement', value: 'Small intradermal deposits' },
        { label: 'Clinical goal', value: 'Hydration across a dry, rough surface' },
        { label: 'Molecular weight', value: 'About one-tenth that of original Hilowave, according to Dr. Kwon' },
        { label: 'Delivery', value: 'Calibrated injector with regional adjustments' },
      ],
    },
    overview: [
      'Foundation that catches on rough cheeks can draw attention to fine surface creases. At BOMÉ in Apgujeong, Seoul, the dermatologist asks whether the roughness changes with moisturizer, appears after exfoliation or comes with burning that could indicate dermatitis.',
      'Dr. Kwon compares ID with two different products. She describes its HA molecular weight as about one-tenth that of original Hilowave. Compared with conventional hydration injections, she reports a higher HA concentration and more than double the HA content.',
      'A hollow can look darker in overhead light even when the skin over it feels smooth. If the depression is the main concern, Dr. Kwon assesses cheek support separately and may discuss original Hilowave. Early fullness after ID injection can reflect temporary swelling.',
    ],
    targetIndications: [
      { title: 'Persistent dry texture', description: 'Review ongoing roughness after a gentle moisturizing routine.' },
      { title: 'Dull cheeks', description: 'Check whether surface texture or brown pigment changes how light reflects.' },
      { title: 'Uneven makeup application', description: 'Locate areas where foundation collects on otherwise calm skin.' },
      { title: 'Fine dehydration lines', description: 'Assess shallow creases at rest and with facial movement.' },
    ],
    mechanismTitle: 'How small HA deposits distribute hydration',
    mechanismSubtitle: 'Low-molecular-weight hyaluronic acid in the upper dermis',
    mechanismDescription:
      'Hyaluronic acid binds water. For Hilowave ID, a calibrated injector places small amounts across the upper dermis so the material can spread within the intended plane. The clinician adjusts placement by region to limit prominent deposits. Molecular weight describes the size of HA chains, while concentration describes how much HA a given volume contains.',
    depthOrTipSpecs: [
      { label: 'Formulation', targetLayer: 'Superficial dermis', spec: 'Low-molecular-weight HA', purpose: 'Support hydration across a field of dry skin.' },
      { label: 'Calibrated injector', targetLayer: 'Upper dermis', spec: 'Small metered deposits', purpose: 'Distribute HA evenly and limit persistent visible bumps.' },
      { label: 'Regional mapping', targetLayer: 'Areas of fine creasing', spec: 'Site-specific placement', purpose: 'Account for variations in thickness across the cheek.' },
    ],
    advantages: [
      { title: 'A hydration goal with stable contours', description: 'Treatment can focus on texture when additional cheek projection is unwanted.' },
      { title: 'Distributed placement', description: 'Small applications spread the planned amount across the affected region.' },
      { title: 'Recovery as a selection factor', description: 'The clinician can weigh the likelihood of visible marks against an upcoming event.' },
    ],
    comparison: {
      title: 'Hilowave ID, original Hilowave and Emboless Rejuran',
      subtitle: 'The choice depends on whether dryness, a hollow or skin reactivity matters most.',
      headers: ['Feature', 'Hilowave ID', 'Hilowave', 'Emboless Rejuran'],
      rows: [
        ['Material', 'Low-molecular-weight HA', 'Minimally cross-linked dual-molecular HA', 'Salmon-derived polynucleotide (PN)'],
        ['BOMÉ approach', 'Calibrated intradermal deposits', 'Cannula along selected transitions', 'Negative-pressure micro-injector'],
        ['Primary discussion', 'Diffuse superficial hydration', 'Soft support and hydration', 'Reactivity and barrier support'],
        ['What to reassess', 'Texture after marks settle', 'Projection across the hollow', 'Comfort and duration of bumps'],
      ],
      bottomLine: 'Choose the goal before choosing a formulation. A cheek hollow can remain visible even if the skin above it feels better hydrated.',
    },
    candidacy: {
      idealFor: [
        { title: 'Roughness despite moisturizer', detail: 'The surface still feels dry after irritants have been addressed.' },
        { title: 'Stable cheek projection', detail: 'You want to preserve your resting facial shape.' },
        { title: 'Diffuse fine texture', detail: 'Several areas would benefit from a discussion about superficial placement.' },
        { title: 'A preference for short recovery', detail: 'A quick return matters, with some flexibility for needle marks or bruising.' },
      ],
      cautionOrDefer: [
        { title: 'Stinging or scaling', detail: 'Assess possible dermatitis before treating dryness with injections.' },
        { title: 'Open or infected sites', detail: 'Allow wounds and active infections to heal before considering HA.' },
        { title: 'Previous reactions or lumps', detail: 'Review prior HA products, delayed swelling and ingredient allergies.' },
        { title: 'A deep contour deficit', detail: 'A structural assessment is warranted if a distinct hollow drives the concern.' },
      ],
    },
    timelineStages: [
      { phase: 'Before placement', title: 'Distinguish texture from contour', description: 'Examine the cheek in different lighting and review how it feels after cleansing.' },
      { phase: 'Treatment day', title: 'Expect small entry marks', description: 'Temporary bumps or redness can make the skin look uneven at first.' },
      { phase: 'As swelling settles', title: 'Check comfort and color', description: 'Bruises can outlast small surface marks. Report a worsening reaction promptly.' },
      { phase: 'Follow-up', title: 'Review dryness in daily life', description: 'Compare how moisturizer and makeup sit on the same areas before deciding on another visit.' },
    ],
    protocolSteps: [
      { title: 'Review the skin barrier', description: 'Discuss cleansing, topical irritants and the pattern of dryness.' },
      { title: 'Confirm the HA choice', description: 'Compare ID with original Hilowave and review injection risks and consent.' },
      { title: 'Plan superficial distribution', description: 'Map suitable sites, prepare the skin and adjust the injector for small deposits.' },
      { title: 'Check the immediate response', description: 'Examine the entry sites, skin color and discomfort before discharge.' },
    ],
    specialistNote: 'Dr. Kwon favors ID for superficial hydration and quick recovery. When a shallow hollow also needs soft support, she considers original Hilowave.',
    synergySlugs: ['hilowave', 'emboless-rejuran'],
    postCare: [
      { title: 'Leave deposits undisturbed', guidance: 'Avoid pressing or massaging raised points unless the dermatologist advises it.' },
      { title: 'Use gentle products', guidance: 'Follow the cleansing and sunscreen plan. Check when makeup and exfoliation can resume.' },
      { title: 'Monitor delayed reactions', guidance: 'Contact BOMÉ for increasing redness, swelling, tenderness or persistent lumps.' },
      { title: 'Act on color or vision changes', guidance: 'Seek emergency care for unusual pain, white or dusky patches, sudden visual symptoms or new weakness.' },
    ],
    clinicalEvidence: {
      reviewedBy: 'Dr. Hyun-jung Kwon, M.D. & Dr. Soo-yi Choi, M.D.',
      safetySummary: 'Transient redness, raised marks, swelling and bruising can follow HA injections. Infection and delayed inflammatory nodules are possible. Vascular compromise requires immediate assessment.',
      limitationsNote: 'Dr. Kwon’s formulation comparisons do not predict a proportional improvement in hydration or a fixed recovery time. General HA studies cannot establish how long Hilowave ID lasts.',
      sources: [
        { label: 'Hilowave ID and Hilowave treatment information', publisher: 'BOMÉ Dermatologic Clinic', context: 'Dr. Kwon’s molecular weight and HA content comparisons, placement and clinical selection.' },
        { label: 'Injectable hyaluronic acid and facial skin quality, PMID 37038447', publisher: 'PubMed', context: 'Systematic review of multiple HA formulations, with no product-specific estimate for ID.' },
        { label: 'Dermal Fillers (Soft Tissue Fillers)', publisher: 'U.S. FDA', context: 'General vascular warning signs after facial filler injection. This reference does not establish approval of Hilowave ID.' },
      ],
    },
    faqs: [
      {
        question: 'Will Hilowave ID add volume to my cheeks?',
        answer: 'The goal is diffuse intradermal hydration. Initial puffiness may temporarily change the outline of the cheek. If a hollow concerns you, ask whether original Hilowave or a separate contour assessment would be appropriate.',
      },
      {
        question: 'How can the HA molecules be smaller if the HA content is higher?',
        answer: 'Chain size and the amount of HA in a syringe measure different things. Dr. Kwon compares molecular weight with original Hilowave and HA content with conventional hydration injections. Neither figure tells you how much water your skin will retain.',
      },
      {
        question: 'Can I book Hilowave ID the day before photographs?',
        answer: 'Allow a margin for redness, small bumps and bruising. Even when the plan favors a short recovery, the clinician cannot guarantee clear skin the next morning. Share the date before deciding whether to proceed.',
      },
      {
        question: 'Should I have Hilowave ID if moisturizer stings?',
        answer: 'Stinging with a familiar moisturizer can indicate an irritated barrier. Bring the products you use to the consultation. Treating a rash or adjusting exfoliation may resolve the dryness without an injection.',
      },
      {
        question: 'Does Hilowave ID follow the same schedule as original Hilowave?',
        answer: 'BOMÉ reviews ID according to skin comfort, texture and recovery. The three-to-four-month interval Dr. Kwon discusses for original Hilowave reflects her experience with that formulation and cannot be transferred directly to ID.',
      },
    ],
  },
  {
    slug: 'vectra-h2',
    name: 'Vectra H2',
    koreanName: '벡트라 H2',
    manufacturer: 'Canfield Scientific',
    category: 'Diagnostics & Recovery',
    modality: 'Medical Device',
    image: '/images/devices/vectra-h2.png',
    shortTagline: 'Handheld 3D Facial Photography',
    editorialHeadline: 'VECTRA H2 Facial Contour Imaging in Apgujeong, Seoul',
    lastReviewedAt: '2026-12-29',
    headlineSummary:
      'BOMÉ Dermatologic Clinic uses VECTRA H2 photography to document resting facial shape, compare asymmetry and review changes in cheek or jawline projection over time.',
    sessionTime: '10–15 min imaging',
    downtime: 'Photography generally requires no recovery.',
    anesthesia: 'None for photography',
    recommendedCycle: 'Baseline and scheduled follow-up',
    directAnswer: {
      question: 'What can VECTRA H2 measure in a facial consultation?',
      answer:
        'VECTRA H2 is a handheld 3D camera that combines calibrated photographs into a surface mesh of the face. At BOMÉ, the dermatologist can compare visible asymmetry and changes in projection between visits. The camera records the outer contour only. It cannot show fat compartments, muscles or the underlying SMAS.',
      quickFacts: [
        { label: 'Method', value: 'Canfield Scientific handheld stereophotography' },
        { label: 'Output', value: 'Rotatable model of the visible facial surface' },
        { label: 'Comparison', value: 'Aligned baseline and follow-up captures' },
        { label: 'Visit time', value: 'Allow 10–15 minutes for imaging' },
      ],
    },
    overview: [
      'A cheek can look fuller on one side long before any treatment. A resting image taken at the first visit gives both patient and dermatologist a reference when a difference becomes more noticeable later.',
      'At BOMÉ in Apgujeong, Seoul, the consultation can move from a front view to an oblique view of the same model. That change of angle often helps someone point out the precise transition between cheek and lower face that concerns them.',
      'A difference between scans needs context. A slight smile changes cheek projection, and raising the chin alters the line beneath the jaw. Timing also matters when a recent procedure has left temporary swelling.',
    ],
    targetIndications: [
      { title: 'Baseline documentation', description: 'Record the resting facial contour before treatment.' },
      { title: 'Visible asymmetry', description: 'Compare the two sides from corresponding angles.' },
      { title: 'Apparent volume change', description: 'Locate areas where the external surface projects more or less.' },
      { title: 'Interval review', description: 'Revisit the initial concern once early swelling has settled.' },
    ],
    mechanismTitle: 'How calibrated photographs become a surface mesh',
    mechanismSubtitle: 'Stereophotography and alignment across visits',
    mechanismDescription:
      'The camera captures a feature from slightly different viewpoints. Software uses its position in each view to estimate its location in three dimensions. Connecting these surface points creates a mesh. For follow-up, software aligns the models using corresponding landmarks so the clinician can compare the same region from the same angle.',
    depthOrTipSpecs: [
      { label: 'Capture', targetLayer: 'Visible facial surface', spec: 'Handheld stereophotography', purpose: 'Collect calibrated views with a consistent expression.' },
      { label: 'Reconstruction', targetLayer: 'External contour', spec: '3D surface mesh', purpose: 'Rotate the model to examine cheek and profile transitions.' },
      { label: 'Registration', targetLayer: 'Corresponding landmarks', spec: 'Serial image alignment', purpose: 'Compare the position of matching surface regions.' },
    ],
    advantages: [
      { title: 'A record of existing asymmetry', description: 'A baseline can clarify whether a difference was present before treatment.' },
      { title: 'Several angles from one model', description: 'The patient and clinician can inspect the same cheek from the front and side.' },
      { title: 'A repeatable point of reference', description: 'Matched views make it easier to discuss a specific area across appointments.' },
    ],
    comparison: {
      title: 'VECTRA H2 photography and Ultherapy PRIME imaging',
      subtitle: 'A surface comparison and a live ultrasound view answer different anatomical questions.',
      headers: ['Clinical question', 'VECTRA H2', 'Ultherapy PRIME DeepSEE'],
      rows: [
        ['What is visible?', 'External shape in three dimensions', 'A live cross-section beneath the probe'],
        ['How is it captured?', 'Calibrated camera views', 'Ultrasound echoes through coupling gel'],
        ['When is it useful?', 'Baseline and interval contour review', 'Checking depth and contact during lifting'],
        ['What is the limit?', 'Cannot identify the tissue causing a bulge', 'Shows a local section of tissue at a time'],
      ],
      bottomLine: 'Use VECTRA H2 to compare the outline of a cheek. If treatment depends on the position of a deeper layer, the clinician needs a separate anatomical assessment.',
    },
    candidacy: {
      idealFor: [
        { title: 'A first contour consultation', detail: 'You would like a dated reference before deciding about treatment.' },
        { title: 'Longstanding asymmetry', detail: 'A resting view helps describe a familiar difference between the two cheeks.' },
        { title: 'A gradual treatment response', detail: 'You want to compare subtle changes that are hard to recall from day to day.' },
        { title: 'A defined area of interest', detail: 'You can identify the angle or region that matters most to you.' },
      ],
      cautionOrDefer: [
        { title: 'New facial weakness', detail: 'Sudden facial droop requires emergency assessment. Do not wait for photography.' },
        { title: 'Temporary swelling', detail: 'A swollen contour can be documented, but may be unsuitable as a stable baseline.' },
        { title: 'Inconsistent positioning', detail: 'Pain or difficulty holding a neutral expression can limit reliable comparison.' },
        { title: 'Unresolved photography consent', detail: 'Discuss image storage, access and intended use before proceeding.' },
      ],
    },
    timelineStages: [
      { phase: 'First consultation', title: 'Choose the reference view', description: 'Point out the area you want to revisit and identify any existing asymmetry.' },
      { phase: 'Capture', title: 'Hold a relaxed expression', description: 'Maintain the same gaze, lip position and head angle across views.' },
      { phase: 'Image review', title: 'Inspect the model together', description: 'Rotate to the angle that best shows the concern and check for missing surface detail.' },
      { phase: 'Return visit', title: 'Compare matched contours', description: 'Align the new capture with baseline and interpret the difference alongside examination.' },
    ],
    protocolSteps: [
      { title: 'Confirm photography consent', description: 'Clarify the purpose of the record and the dates of recent treatments.' },
      { title: 'Clear the facial outline', description: 'Move hair or eyewear away from the area being photographed.' },
      { title: 'Acquire standardized views', description: 'Check camera distance, head position and expression between captures.' },
      { title: 'Check alignment', description: 'Review comparable landmarks and repeat views if movement obscures the region.' },
    ],
    specialistNote: 'Dr. Kwon examines the face alongside the model. A change in surface projection can reflect swelling, posture or underlying tissue changes, each with different implications.',
    synergySlugs: ['ultherapy-prime', 'emface'],
    postCare: [
      { title: 'Resume normal skincare', guidance: 'Photography alone requires no change to cleansing, makeup or sun protection.' },
      { title: 'Keep the baseline date', guidance: 'Record when the first images were taken in relation to any procedure.' },
      { title: 'Repeat the same pose', guidance: 'At follow-up, match the earlier expression and mention recent swelling or weight changes.' },
      { title: 'Review differences together', guidance: 'Ask the dermatologist which visible changes agree with the physical examination.' },
    ],
    clinicalEvidence: {
      reviewedBy: 'Dr. Hyun-jung Kwon, M.D. & Dr. Soo-yi Choi, M.D.',
      safetySummary: 'External photography involves no injection or tissue heating. Facial images are identifiable records. Discuss consent and access before capture.',
      limitationsNote: 'Expression, posture, obscured landmarks and alignment affect estimates. A change in surface volume cannot establish fat loss, tissue depth or the cause of asymmetry.',
      sources: [
        { label: 'VECTRA H2 3D Imaging System brochure', publisher: 'Canfield Scientific', context: 'Handheld camera, capture distance and facial imaging capabilities.' },
        { label: 'VECTRA H2 periocular measurement validation, PMID 35360740', publisher: 'PubMed', context: 'Repeat measurements around the eyes under standardized conditions. Accuracy varies by region and measurement.' },
        { label: 'Ultherapy PRIME treatment information', publisher: 'BOMÉ Dermatologic Clinic', context: 'Use of baseline photography and live DeepSEE imaging for separate clinical questions.' },
      ],
    },
    faqs: [
      {
        question: 'Can VECTRA H2 see the SMAS?',
        answer: 'No. The superficial musculoaponeurotic system (SMAS) lies beneath the visible surface. Ultrasound can show internal tissue planes in a selected region. Rotating a 3D photograph only changes your view of the exterior.',
      },
      {
        question: 'Can a scan prove that I lost cheek fat?',
        answer: 'A scan can show reduced projection across the cheek. Weight changes, a different smile or resolution of swelling can produce a similar appearance. The dermatologist considers those factors and examines the area before interpreting a volume difference.',
      },
      {
        question: 'Do I need to remove makeup for 3D photographs?',
        answer: 'Ask the team about the purpose of the capture. Reflective makeup or products that obscure landmarks may need to come off. Keeping hair away from the jawline makes the outline easier to compare.',
      },
      {
        question: 'When should I repeat VECTRA H2 after Ultherapy PRIME?',
        answer: 'BOMÉ may repeat standardized views around week 12 for an Ultherapy PRIME review. A photograph taken during early swelling answers a different question. Your dermatologist will select a date appropriate to the procedure and recovery.',
      },
      {
        question: 'Does a 3D image predict my final result?',
        answer: 'The baseline records your face on the day of capture. It cannot predict individual healing, tissue response or how the contour will look months later. A repeat capture documents the changes that actually occurred.',
      },
    ],
  },
  {
    slug: 'ldm-med',
    name: 'LDM MED',
    koreanName: 'LDM 메드',
    manufacturer: 'Wellcomet',
    category: 'Diagnostics & Recovery',
    modality: 'Medical Device',
    image: '/images/devices/ldm-med.png',
    shortTagline: 'Dual-Frequency Ultrasound for Reactive Skin',
    editorialHeadline: 'LDM MED for Barrier Support and Post-Procedure Care in Apgujeong, Seoul',
    lastReviewedAt: '2026-12-29',
    headlineSummary:
      'BOMÉ Dermatologic Clinic considers contact ultrasound for dry, reactive skin and post-procedure comfort after a dermatologist checks the barrier and the cause of redness.',
    sessionTime: '15–45 min (region-dependent)',
    downtime: 'Recovery depends on skin condition and accompanying treatment.',
    anesthesia: 'Comfort measures depend on the application',
    recommendedCycle: 'Review response before repeating',
    directAnswer: {
      question: 'What is LDM MED used for at BOMÉ?',
      answer:
        'LDM MED delivers dual-frequency ultrasound through a handpiece in contact with the skin. BOMÉ considers it for barrier support, reactive skin and calming after selected procedures once the skin is ready for contact. Programs can alternate between 3 and 10 MHz. LDM MED does not perform a focused ultrasound lift.',
      quickFacts: [
        { label: 'Application', value: 'Contact ultrasound through a coupling medium' },
        { label: 'Frequency pairs', value: '3 / 10 MHz or 1 / 3 MHz, depending on the head and program' },
        { label: 'Before treatment', value: 'Check skin integrity and sensitivity triggers' },
        { label: 'Review', value: 'Track comfort and tolerance of routine skincare' },
      ],
    },
    overview: [
      'Reactive skin can mean a flush after washing, tightness in dry weather or a new sting after a procedure. The timing helps the dermatologist distinguish a disrupted barrier from rosacea, dermatitis or a reaction that needs prompt treatment.',
      'At BOMÉ in Apgujeong, Seoul, LDM MED is an optional part of a wider plan. Removing a new irritant, simplifying a routine or treating an underlying condition may be the most useful first step.',
      'After a light or energy procedure, the dermatologist checks whether the skin can tolerate gel and movement of the applicator. Increasing pain, blistering or discharge changes the purpose of the visit to medical evaluation.',
    ],
    targetIndications: [
      { title: 'Reactive cheeks', description: 'Identify triggers for burning or flushing and assess tolerance of light contact.' },
      { title: 'Post-procedure calming', description: 'Check the preceding treatment, elapsed time and skin integrity.' },
      { title: 'Dry, tight skin', description: 'Review cleansing habits, retinoids and other potential barrier irritants.' },
      { title: 'Barrier support', description: 'Decide whether contact ultrasound adds value to the current care plan.' },
    ],
    mechanismTitle: 'What changes when ultrasound frequencies alternate?',
    mechanismSubtitle: 'A contact field with a clinician-selected frequency pair',
    mechanismDescription:
      'A coupling medium helps sound pass from the treatment head into the skin. Higher frequencies generally lose energy over a shorter distance in tissue. Alternating frequencies changes how acoustic energy is distributed across the field. The MHz values describe how rapidly the sound oscillates and cannot be read as a treatment depth in millimeters.',
    depthOrTipSpecs: [
      { label: 'Contact head', targetLayer: 'Skin interface', spec: 'Coupled applicator', purpose: 'Transmit sound through a continuous layer of gel.' },
      { label: 'Higher-frequency pair', targetLayer: 'Superficial acoustic field', spec: '3 / 10 MHz', purpose: 'Alternate frequencies across a selected skin area.' },
      { label: 'Additional head option', targetLayer: 'Broader acoustic field', spec: '1 / 3 MHz', purpose: 'Provide another frequency combination where appropriate.' },
      { label: 'Program', targetLayer: 'Mapped treatment region', spec: 'Clinician-selected settings', purpose: 'Adjust exposure to the clinical goal and contact tolerance.' },
    ],
    advantages: [
      { title: 'Intact-skin application', description: 'The contact head requires no needle entry or exfoliating pass.' },
      { title: 'Regional control', description: 'A tender or recently treated area can be left out while other sites are assessed.' },
      { title: 'Comfort can be checked during care', description: 'The clinician can pause as soon as gel or pressure begins to sting.' },
    ],
    comparison: {
      title: 'LDM MED, Ultherapy PRIME and Astrodom facial oxygen',
      subtitle: 'The treatment goal determines whether contact ultrasound, a lifting procedure or surface care is appropriate.',
      headers: ['Feature', 'LDM MED', 'Ultherapy PRIME', 'Astrodom'],
      rows: [
        ['Application', 'Alternating contact ultrasound', 'Image-guided focused ultrasound', 'Oxygen at the facial surface'],
        ['Purpose', 'Barrier support and comfort', 'Gradual lifting in selected areas', 'Supervised recovery care'],
        ['Planning variable', 'Frequency pair and contact tolerance', 'Tissue plane and focal depth', 'Readiness for surface exposure'],
        ['Reason to reconsider', 'Tenderness with gel or pressure', 'No suitable tissue target', 'Unexplained pain or rash'],
      ],
      bottomLine: 'For a reactive cheek, establish why it is red before adding a procedure. If the goal is lifting, a separate assessment of laxity and tissue depth is needed.',
    },
    candidacy: {
      idealFor: [
        { title: 'Known sensitivity triggers', detail: 'The likely cause has been reviewed and symptoms are stable.' },
        { title: 'Intact but dry skin', detail: 'There is no open area or active infection in the proposed field.' },
        { title: 'A reassuring recovery check', detail: 'The treating clinician has cleared the skin for gel and contact.' },
        { title: 'A comfort-focused goal', detail: 'You want to assess everyday tightness or tolerance of skincare.' },
      ],
      cautionOrDefer: [
        { title: 'An active flare', detail: 'A new rash or painful eruption needs diagnosis and treatment first.' },
        { title: 'Broken skin', detail: 'Defer over open, blistered or weeping areas until assessed.' },
        { title: 'Worsening recovery', detail: 'Increasing heat, pain, swelling or discharge warrants urgent clinical review.' },
        { title: 'Contact intolerance', detail: 'Discuss a prior gel reaction, altered sensation or discomfort with pressure.' },
      ],
    },
    timelineStages: [
      { phase: 'Before the visit', title: 'Trace the trigger', description: 'Note when flushing began and whether a product or procedure preceded it.' },
      { phase: 'During contact', title: 'Assess gel and pressure', description: 'Report burning or pain as soon as the handpiece touches a sensitive area.' },
      { phase: 'After the session', title: 'Return to the agreed routine', description: 'Observe how skin feels after cleansing and moisturizing that evening.' },
      { phase: 'Reassessment', title: 'Look beyond a brief change', description: 'Review whether improved comfort persists between visits before scheduling more care.' },
    ],
    protocolSteps: [
      { title: 'Review symptoms and treatment dates', description: 'Identify recent procedures, medicines and products associated with irritation.' },
      { title: 'Inspect the barrier', description: 'Check for active disease or a complication and determine whether contact is appropriate.' },
      { title: 'Choose the contact program', description: 'Select the head and frequency pair, apply coupling medium and monitor tolerance.' },
      { title: 'Recheck the skin', description: 'Remove the gel gently, assess redness and agree on a home routine.' },
    ],
    specialistNote: 'Dr. Kwon checks for active disease, compromised skin and complications before recommending LDM MED. A new or worsening symptom can change the plan even on the day of treatment.',
    synergySlugs: ['bbl-hero', 'astrodom-oxygen'],
    postCare: [
      { title: 'Follow the primary procedure plan', guidance: 'Keep the original recovery instructions after a combined visit.' },
      { title: 'Limit new irritants', guidance: 'Use familiar gentle products and confirm when to resume exfoliation or retinoids.' },
      { title: 'Protect reactive areas', guidance: 'Use shade and the sunscreen advised for your current skin condition.' },
      { title: 'Track unexpected symptoms', guidance: 'Contact BOMÉ promptly if pain, redness or swelling increases or the skin blisters.' },
    ],
    clinicalEvidence: {
      reviewedBy: 'Dr. Hyun-jung Kwon, M.D. & Dr. Soo-yi Choi, M.D.',
      safetySummary: 'Sensitive skin can react to gel or pressure. Stop for pain or burning. Persistent redness after another procedure may need treatment independent of LDM MED.',
      limitationsNote: 'A small study of dual-frequency ultrasound examined redness and water loss in people with rosacea or acne. It cannot predict recovery after BBL or establish a universal LDM schedule.',
      sources: [
        { label: 'LDM MED technical data', publisher: 'Wellcomet', context: 'Available treatment heads, frequency pairs and variable frequency proportions.' },
        { label: 'Dual-frequency ultrasound for facial erythema, PMID 33670631', publisher: 'PubMed', context: 'Study of 26 participants measuring erythema and transepidermal water loss.' },
        { label: 'Preparing reactive skin for a procedure', publisher: 'BOMÉ Clinical Desk', context: 'Trigger review, skin integrity and warning signs during recovery.' },
      ],
    },
    faqs: [
      {
        question: 'Can LDM MED lift my jawline like focused ultrasound?',
        answer: 'No. LDM MED sends ultrasound through a contact field. Ultherapy PRIME concentrates energy at selected focal depths for lifting. A higher MHz value on an LDM program does not indicate a stronger lift.',
      },
      {
        question: 'Can I have LDM MED on the same day as BBL HERO?',
        answer: 'The decision depends on the skin response after light treatment. The dermatologist checks warmth, tenderness and surface integrity. If contact could aggravate the area, the recovery visit can be delayed or omitted.',
      },
      {
        question: 'Will LDM MED treat rosacea on its own?',
        answer: 'Rosacea can involve flushing, visible vessels, inflammatory bumps or eye symptoms. Each may need different care. Contact ultrasound is an optional adjunct after assessment and should not replace a prescribed rosacea plan.',
      },
      {
        question: 'What should contact ultrasound feel like?',
        answer: 'You may notice cool gel and the movement of the applicator. Tell the clinician about sharp pain, burning or an itchy patch under the gel so the application can stop and the skin can be checked.',
      },
      {
        question: 'How many LDM sessions will I need for sensitive skin?',
        answer: 'There is no fixed course for every cause of sensitivity. BOMÉ reviews how long relief lasts, whether normal skincare still stings and whether the original trigger remains. Persistent symptoms may call for a different diagnosis or treatment.',
      },
    ],
  },
  {
    slug: 'astrodom-oxygen',
    name: 'Astrodom Facial Oxygen Therapy',
    koreanName: '아스트로돔 산소 테라피',
    manufacturer: 'Astrodom Medical Oxygen System',
    category: 'Diagnostics & Recovery',
    modality: 'Medical Skincare',
    image: '/images/devices/astrodom-oxygen.png',
    shortTagline: 'Facial Surface Oxygen for Recovery Visits',
    editorialHeadline: 'Astrodom Facial Oxygen Care in Apgujeong, Seoul',
    lastReviewedAt: '2026-12-29',
    headlineSummary:
      'BOMÉ Dermatologic Clinic lists Astrodom as optional surface care for facial comfort. A recovery visit starts with an examination of how the skin has responded to the preceding procedure.',
    sessionTime: '15–45 min (region-dependent)',
    downtime: 'Expected recovery depends on the preceding procedure.',
    anesthesia: 'Comfort measures depend on the application',
    recommendedCycle: 'Review response before repeating',
    directAnswer: {
      question: 'Is Astrodom Facial Oxygen Therapy the same as hyperbaric oxygen therapy?',
      answer:
        'Astrodom Facial Oxygen Therapy is supportive skincare that exposes the facial surface to oxygen. BOMÉ may consider it for comfort after checking how the skin is healing. Hyperbaric oxygen therapy requires breathing oxygen inside a pressurized chamber. A facial application cannot substitute for that medical treatment or for systemic oxygen therapy.',
      quickFacts: [
        { label: 'Exposure', value: 'External oxygen at the facial surface' },
        { label: 'Purpose', value: 'Optional comfort care under observation' },
        { label: 'Pressure chamber', value: 'No hyperbaric exposure' },
        { label: 'Timing', value: 'After review of symptoms and the preceding procedure' },
      ],
    },
    overview: [
      'A cheek that feels warm immediately after a procedure and a cheek that grows more painful the next day need different assessments. Tell the dermatologist when the sensation began, how it has changed and what you have applied since the visit.',
      'At BOMÉ in Apgujeong, Seoul, Astrodom is one option when the skin is stable and another heating step would be unwelcome. The visit also provides time to review cleansing, moisturizer and protection from sunlight while the skin settles.',
      'Facial surface exposure has a limited purpose. Feeling more comfortable during a session does not establish that tissue oxygen levels have increased or that healing will finish sooner. The recovery instructions for the original procedure still apply.',
    ],
    targetIndications: [
      { title: 'Sensitive-feeling skin', description: 'Check for new irritants and identify areas that sting or feel tight.' },
      { title: 'Post-procedure comfort', description: 'Review the expected course of recovery before offering surface care.' },
      { title: 'Heat sensitivity', description: 'Discuss supportive options that avoid another heating treatment.' },
      { title: 'Recovery review', description: 'Clarify which cleanser, moisturizer and sunscreen are suitable now.' },
    ],
    mechanismTitle: 'Where facial oxygen is applied',
    mechanismSubtitle: 'Local exposure at the skin surface',
    mechanismDescription:
      'An external applicator directs oxygen toward the selected facial area. The clinician checks how the exposed skin feels and can limit coverage around irritated regions. This application does not place the body under increased atmospheric pressure or deliver a prescribed inhaled oxygen dose.',
    depthOrTipSpecs: [
      { label: 'Facial applicator', targetLayer: 'Skin surface', spec: 'External oxygen delivery', purpose: 'Provide local exposure over the face.' },
      { label: 'Exposure field', targetLayer: 'Selected facial region', spec: 'Individual coverage', purpose: 'Account for irritation and the preceding treatment area.' },
      { label: 'Supervised session', targetLayer: 'Skin comfort', spec: 'Recovery visit', purpose: 'Observe tolerance and check for changing symptoms.' },
    ],
    advantages: [
      { title: 'No additional heat treatment', description: 'The plan can accommodate patients who remain sensitive to warmth.' },
      { title: 'No exfoliation required', description: 'Surface oxygen care can be considered without suction, peeling or needle entry.' },
      { title: 'Observation during recovery', description: 'A change in comfort can be assessed before the patient leaves.' },
    ],
    comparison: {
      title: 'Astrodom, LDM MED and HydraFacial MD during recovery',
      subtitle: 'Consider what the skin can tolerate before adding contact, suction or topical ingredients.',
      headers: ['Feature', 'Astrodom', 'LDM MED', 'HydraFacial MD'],
      rows: [
        ['Skin exposure', 'Oxygen at the surface', 'Ultrasound through gel', 'Liquid solutions and suction'],
        ['Purpose of the visit', 'Supervised comfort care', 'Support for reactive skin', 'Cleansing and hydration'],
        ['What to check', 'Course of symptoms', 'Tolerance of contact', 'Barrier and ingredient tolerance'],
        ['Reason to pause', 'Increasing discomfort', 'Pain with pressure', 'Stinging or fragile skin'],
      ],
      bottomLine: 'If pain or redness is getting worse, the next step is a medical examination. Once recovery is on course, a simple home routine may be sufficient.',
    },
    candidacy: {
      idealFor: [
        { title: 'Stable sensitivity', detail: 'Symptoms are mild and the dermatologist has reviewed the likely cause.' },
        { title: 'Expected post-treatment warmth', detail: 'The treated area is settling and suitable for surface exposure.' },
        { title: 'Preference to avoid heat', detail: 'You want to discuss a visit without an additional thermal procedure.' },
        { title: 'Questions about home care', detail: 'You need guidance on using familiar products during recovery.' },
      ],
      cautionOrDefer: [
        { title: 'Persistent or increasing pain', detail: 'Arrange prompt review of the preceding procedure before any comfort session.' },
        { title: 'New rash or spreading redness', detail: 'Check for a reaction or infection, especially if swelling is increasing.' },
        { title: 'Blisters, drainage or open skin', detail: 'The area may require specific wound care and medical follow-up.' },
        { title: 'A need for medical oxygen', detail: 'Follow the prescribing team’s instructions. Acute breathing difficulty requires emergency care.' },
      ],
    },
    timelineStages: [
      { phase: 'Before arrival', title: 'Note the direction of change', description: 'Record whether redness and discomfort have improved or spread since treatment.' },
      { phase: 'Clinical check', title: 'Confirm expected healing', description: 'The dermatologist reviews the original procedure and examines symptomatic areas.' },
      { phase: 'During exposure', title: 'Check facial comfort', description: 'Report any new stinging, irritation or discomfort so the session can be paused.' },
      { phase: 'At home', title: 'Follow the original recovery plan', description: 'Continue to monitor the treated skin even if it felt calmer during the visit.' },
    ],
    protocolSteps: [
      { title: 'Review recent care', description: 'Identify treatment dates, current symptoms and new topical products.' },
      { title: 'Decide whether to proceed', description: 'Examine persistent pain, rash or worsening redness before discussing oxygen exposure.' },
      { title: 'Select the facial field', description: 'Position the applicator for the agreed area and check tolerance throughout.' },
      { title: 'Set follow-up instructions', description: 'Review what may be applied at home and when a change warrants another examination.' },
    ],
    specialistNote: 'Dr. Kwon checks persistent pain, a new rash or worsening redness before considering Astrodom. A comfort session should never delay assessment of a complication.',
    synergySlugs: ['ldm-med', 'bbl-hero'],
    postCare: [
      { title: 'Keep the original instructions', guidance: 'Follow the restrictions for the preceding procedure, including any dressings or prescribed care.' },
      { title: 'Check each topical product', guidance: 'Confirm your cleanser and moisturizer before restarting acids, scrubs or active serums.' },
      { title: 'Plan sun protection', guidance: 'Use shade and follow the clinic’s advice on sunscreen for healing skin.' },
      { title: 'Report a change in course', guidance: 'Contact BOMÉ promptly for worsening pain, spreading redness, swelling, blisters or discharge.' },
    ],
    clinicalEvidence: {
      reviewedBy: 'Dr. Hyun-jung Kwon, M.D. & Dr. Soo-yi Choi, M.D.',
      safetySummary: 'Report irritation during exposure. Persistent symptoms can reflect a reaction to earlier treatment or aftercare products and require separate evaluation.',
      limitationsNote: 'Evidence for cosmetic topical oxygen is limited. Findings from pressurized oxygen treatments cannot establish faster healing, infection prevention or reduced downtime with Astrodom.',
      sources: [
        { label: 'Astrodom Facial Oxygen Therapy treatment information', publisher: 'BOMÉ Dermatologic Clinic', context: 'Local surface application and the clinic’s supportive care role.' },
        { label: 'Systematic review of topical oxygen and other facial treatments, PMID 21533984', publisher: 'PubMed', context: 'Limits of published cosmetic evidence. The review does not evaluate the BOMÉ protocol.' },
        { label: 'Hyperbaric oxygen therapy', publisher: 'Mayo Clinic', context: 'Pressurized chamber and inhaled oxygen requirements for medical hyperbaric treatment.' },
      ],
    },
    faqs: [
      {
        question: 'Does Astrodom increase my blood oxygen level?',
        answer: 'BOMÉ uses Astrodom for exposure at the facial surface. The session has no prescribed blood oxygen target. If a clinician has recommended oxygen for a medical condition, continue that plan with the prescribing team.',
      },
      {
        question: 'Can I request facial oxygen immediately after BBL HERO?',
        answer: 'The dermatologist first checks how the skin responded to the pulses. Mild stable warmth and a painful blister require different care. The examination determines whether surface care is appropriate that day.',
      },
      {
        question: 'Will Astrodom make redness disappear before an event?',
        answer: 'A predictable change in redness by a particular date cannot be promised. Plan around the expected recovery of the primary procedure and tell the clinic if an important event falls within that period.',
      },
      {
        question: 'Can I use a peel or retinoid sooner if my skin feels calmer?',
        answer: 'A temporary change in comfort cannot confirm that the barrier has recovered. Keep the restart date agreed with the treating clinician and ask for a review if even a gentle moisturizer still stings.',
      },
      {
        question: 'Do I need a series of facial oxygen sessions?',
        answer: 'BOMÉ reviews the reason for each recovery visit. If the skin is settling with routine aftercare, further sessions may be unnecessary. Ongoing pain or a recurring rash needs a diagnosis before any repeat application.',
      },
    ],
  },
  {
    slug: 'hydrafacial',
    name: 'HydraFacial MD',
    koreanName: '하이드라페이셜',
    manufacturer: 'HydraFacial',
    category: 'Diagnostics & Recovery',
    modality: 'Medical Skincare',
    isNew: true,
    image: '/images/devices/hydrafacial.png',
    shortTagline: 'Fluid-Assisted Cleansing and Topical Hydration',
    editorialHeadline: 'HydraFacial MD in Apgujeong, Seoul, as a Paired or Standalone Visit',
    lastReviewedAt: '2026-12-29',
    headlineSummary:
      'Dr. Kwon selects a three-step HydraFacial MD sequence around a compatible procedure or a five-step standalone session at BOMÉ Dermatologic Clinic, depending on congestion, sensitivity and the condition of the skin barrier.',
    sessionTime: 'Confirmed after assessment and treatment-area mapping',
    downtime: 'Generally no planned downtime for standalone care. Temporary sensitivity or redness is possible.',
    anesthesia: 'None routinely',
    recommendedCycle: 'Single paired visit or an individualized standalone series',
    directAnswer: {
      question: 'What is the difference between BOMÉ’s three-step and five-step HydraFacial MD?',
      answer:
        'HydraFacial MD uses fluid and suction to loosen surface buildup and deliver topical solutions. At BOMÉ, the three-step sequence hydrates and gently clears pores before a compatible procedure, with antioxidants afterward when appropriate. The five-step standalone visit adds a sensitive peel before antioxidants and finishes with a personalized topical booster.',
      quickFacts: [
        { label: 'Technology', value: 'Vortex-Fusion hydradermabrasion' },
        { label: 'Paired care', value: 'Hydration and extraction before, antioxidants afterward if suitable' },
        { label: 'Standalone care', value: 'Five steps including a sensitive peel and topical booster' },
        { label: 'Booster options', value: 'Hydration, tone, firmness or radiance' },
      ],
    },
    overview: [
      'A congested nose and cheeks that sting after cleansing can occur together. At BOMÉ in Apgujeong, Seoul, Dr. Kwon considers each area separately before choosing where to use suction and whether the skin will tolerate exfoliation.',
      'For a compatible energy or injectable procedure, BOMÉ divides the three skincare steps around the main treatment. Hydration and gentle extraction come first. The clinician checks the skin again before applying an antioxidant solution and omits the peel and finishing booster.',
      'When HydraFacial MD is the main appointment, the five-step sequence allows a sensitive peel between extraction and antioxidants. A final topical booster is selected according to the concern. Active irritation can still be a reason to simplify or postpone care.',
    ],
    targetIndications: [
      { title: 'Congested pore openings', description: 'Locate surface sebum and debris where gentle extraction may be appropriate.' },
      { title: 'Dull, uneven texture', description: 'Assess whether superficial buildup is contributing to a rough appearance.' },
      { title: 'Dry patches under makeup', description: 'Review hydration needs and whether an exfoliating step would irritate the area.' },
      { title: 'Sensitivity during combination care', description: 'Check barrier tolerance and compatibility with the main procedure.' },
    ],
    mechanismTitle: 'How Vortex-Fusion hydradermabrasion works',
    mechanismSubtitle: 'Fluid-assisted cleansing, controlled suction and topical delivery',
    mechanismDescription:
      'Solution flows through the handpiece as the tip moves across the skin. Fluid helps loosen material at the surface and suction removes debris and used solution. Later passes distribute topical ingredients over the outer skin. Exfoliation and booster selection depend on the planned sequence and the skin response.',
    depthOrTipSpecs: [
      { label: 'Hydration', targetLayer: 'Outer skin surface', spec: 'Step 1 in both plans', purpose: 'Moisten and prepare the surface for cleansing.' },
      { label: 'Gentle extraction', targetLayer: 'Pore openings', spec: 'Step 2 in both plans', purpose: 'Clear loosened sebum before any compatible main procedure.' },
      { label: 'Sensitive peel', targetLayer: 'Stratum corneum', spec: 'Standalone step 3', purpose: 'Loosen superficial dead cells before antioxidant application.' },
      { label: 'Finishing solutions', targetLayer: 'Skin surface', spec: 'Antioxidants, then optional booster', purpose: 'Use antioxidants after compatible paired care or follow them with a concern-specific booster in the five-step plan.' },
    ],
    advantages: [
      { title: 'Separate preparation and finishing steps', description: 'The clinician can reassess skin after the main procedure before applying antioxidants.' },
      { title: 'Selective exfoliation', description: 'The paired sequence omits the peel when another procedure is planned.' },
      { title: 'A choice of topical finishes', description: 'The final standalone step can focus on hydration, tone, firmness or radiance.' },
    ],
    comparison: {
      title: 'Which HydraFacial MD sequence fits the visit?',
      subtitle: 'Compare the two BOMÉ protocols with a contact ultrasound visit for reactive skin.',
      headers: ['Decision', 'Three-step paired', 'Five-step standalone', 'LDM MED'],
      rows: [
        ['Primary goal', 'Prepare for compatible care', 'Address surface congestion and dullness', 'Support skin comfort'],
        ['Opening steps', 'Hydration and gentle extraction', 'Hydration and gentle extraction', 'Gel and contact ultrasound'],
        ['Exfoliating peel', 'Omitted', 'Sensitive peel after extraction', 'No peel'],
        ['Finish', 'Antioxidants after the main procedure if appropriate', 'Antioxidants followed by a topical booster', 'Remove gel and review tolerance'],
        ['Recovery depends on', 'The main procedure', 'Suction, peel and product tolerance', 'Baseline sensitivity and other care'],
      ],
      bottomLine: 'Choose a standalone visit when cleansing and topical care are the main goals. A paired visit requires a compatibility check, and active irritation may justify postponing extraction altogether.',
    },
    candidacy: {
      idealFor: [
        { title: 'Surface congestion', detail: 'Sebum collects around the nose or chin without painful inflammation.' },
        { title: 'Dullness on intact skin', detail: 'A rough surface affects light reflection or makeup application.' },
        { title: 'A compatible procedure', detail: 'The treating dermatologist has reviewed the timing of both preparation and aftercare.' },
        { title: 'Limited time for recovery', detail: 'You prefer standalone topical care and can allow for a brief flush.' },
      ],
      cautionOrDefer: [
        { title: 'Burning or peeling skin', detail: 'Sunburn, dermatitis or irritation from home exfoliants can make suction and peels uncomfortable.' },
        { title: 'Open lesions or infection', detail: 'Avoid extraction over wounds, cold sores or inflamed painful areas.' },
        { title: 'Recent resurfacing or injections', detail: 'Confirm when the treated area can tolerate suction and topical ingredients.' },
        { title: 'Ingredient sensitivity', detail: 'Review previous reactions to acids, antioxidant solutions and booster ingredients.' },
      ],
    },
    timelineStages: [
      { phase: 'Before the visit', title: 'Review recent exfoliation', description: 'List home acids, retinoids and any procedure that left the skin sensitive.' },
      { phase: 'Opening steps', title: 'Hydrate and clear congestion', description: 'The clinician checks tolerance as the tip moves from oily areas to drier ones.' },
      { phase: 'During the visit', title: 'Follow the agreed sequence', description: 'The paired plan pauses for the main procedure. Standalone care continues with the peel, antioxidants and booster.' },
      { phase: 'Afterward', title: 'Check how skin feels at home', description: 'The surface may feel smoother, with temporary sensitivity or redness. Review tolerance before another visit.' },
    ],
    protocolSteps: [
      { title: 'Select the plan', description: 'Assess the barrier, ingredient history and any same-day treatment before choosing three or five steps.' },
      { title: 'Hydrate, then extract', description: 'Prepare the surface with fluid and gently clear suitable pore openings.' },
      { title: 'Decide what follows extraction', description: 'Proceed with the agreed compatible treatment or use the sensitive peel in the standalone sequence.' },
      { title: 'Complete topical care', description: 'Check readiness for antioxidants. Finish the five-step plan with a selected topical booster.' },
    ],
    specialistNote: 'Dr. Kwon uses the three-step sequence around compatible procedures. She considers the five-step standalone visit when surface care is the main goal and minimal interruption is important.',
    synergySlugs: ['bbl-hero', 'ldm-med'],
    postCare: [
      { title: 'Respect the combined plan', guidance: 'Follow the main procedure’s instructions for cleansing, makeup and topical products after paired care.' },
      { title: 'Pause extra exfoliation', guidance: 'Avoid scrubs and home peels while sensitive. Ask when to resume acids or retinoids.' },
      { title: 'Maintain hydration', guidance: 'Use a tolerated moisturizer and broad-spectrum sunscreen as advised.' },
      { title: 'Check persistent sensitivity', guidance: 'Contact BOMÉ promptly for worsening redness, swelling, pain, blistering or an itchy rash.' },
    ],
    clinicalEvidence: {
      reviewedBy: 'Dr. Hyun-jung Kwon, M.D. & Dr. Soo-yi Choi, M.D.',
      safetySummary: 'Suction and peel solutions can cause temporary flushing, stinging or irritation. Topical ingredients may cause a reaction. A combined procedure has its own risks and recovery time.',
      limitationsNote: 'A smoother surface can be temporary. Hydradermabrasion cannot permanently change pore anatomy. Published studies of other sequences do not determine the outcome of either BOMÉ protocol.',
      sources: [
        { label: 'HydraFacial MD vs. Aqua Peel', publisher: 'BOMÉ Dermatologic Clinic', context: 'Dr. Kwon’s three-step pairing, standalone five-step sequence and topical booster choices.' },
        { label: 'Hydrafacial frequently asked questions', publisher: 'Hydrafacial', context: 'Vortex-Fusion tips, fluid-assisted extraction and topical hydration.' },
        { label: 'Freedman, hydradermabrasion study, PMID 19146604', publisher: 'Journal of Cosmetic Dermatology', context: 'Clinical study of hydradermabrasion with an antioxidant serum under a specific research protocol.' },
      ],
    },
    faqs: [
      {
        question: 'What does the five-step HydraFacial MD add?',
        answer: 'It adds a sensitive peel after extraction and a topical booster after antioxidants. The peel loosens surface cells. The final solution is selected for hydration, tone, firmness or radiance according to the skin assessment.',
      },
      {
        question: 'Can I combine HydraFacial MD with BBL HERO or an injectable?',
        answer: 'Only if the treating dermatologist confirms compatibility. At BOMÉ, hydration and gentle extraction precede a suitable procedure. The clinician reassesses the treated skin before any antioxidant application. A same-day pairing can be declined if the barrier is vulnerable.',
      },
      {
        question: 'Is the final booster injected like Hilowave ID?',
        answer: 'No. A HydraFacial booster is applied topically. Hilowave ID places hyaluronic acid in the upper dermis through injections and requires its own assessment, consent and recovery discussion.',
      },
      {
        question: 'How is HydraFacial MD different from an Aqua Peel?',
        answer: 'Both can use liquid and suction to clear surface buildup. HydraFacial MD uses the Vortex-Fusion handpiece and specific solutions. Aqua Peel equipment and protocols vary, so compare the actual exfoliants, suction and finishing products if you have sensitive skin.',
      },
      {
        question: 'Can HydraFacial MD shrink pores or prevent blackheads permanently?',
        answer: 'Clearing material from pore openings may make them less conspicuous for a time. Sebum can accumulate again. Recurrent blackheads or painful breakouts warrant an acne assessment before relying on repeated extraction.',
      },
      {
        question: 'How much downtime should I allow after a standalone visit?',
        answer: 'Most standalone visits require no planned downtime, although redness and sensitivity can occur. Allow some flexibility before an important event, especially after a first peel. For paired care, use the recovery estimate for the main procedure.',
      },
    ],
  },
];
