import type { TreatmentCategory, TreatmentDevice } from '../types/clinic';

interface DeviceDetails {
  slug: string;
  name: string;
  koreanName: string;
  manufacturer: string;
  category: TreatmentCategory;
  modality?: TreatmentDevice['modality'];
  isNew?: boolean;
  sessionTime?: string;
  anesthesia?: string;
  recommendedCycle?: string;
  mechanism: string;
  concerns: [string, string][];
  components: [string, string, string, string][];
  note: string;
  links: string[];
  recovery: string;
  faq: [string, string];
}

const contour = 'Lifting & Contour';
const tone = 'Skin Quality & Tone';
const recovery = 'Diagnostics & Recovery';
const regenerative = 'Regenerative & Stem Cell';

const ultherapyPrime: TreatmentDevice = {
  slug: 'ultherapy-prime',
  name: 'Ultherapy PRIME',
  koreanName: '울쎄라피 프라임',
  manufacturer: 'Merz Aesthetics',
  category: contour,
  modality: 'Medical Device',
  image: '/images/devices/ultherapy-prime.png',
  shortTagline: 'Imaging-Guided Ultrasound Lifting',
  editorialHeadline: 'Real-Time Visualized Microfocused Ultrasound Lifting in Apgujeong, Seoul',
  lastReviewedAt: '2026-12-28',
  headlineSummary:
    'Explore Ultherapy PRIME at BOMÉ Dermatologic Clinic in Apgujeong, Seoul, for gradual, nonsurgical lifting when mild to moderate laxity changes the brow or neck contour.',
  sessionTime: 'Varies by treatment area',
  downtime: 'Usually same-day return to routine',
  anesthesia: 'Individual comfort plan',
  recommendedCycle: 'Review before retreatment',
  directAnswer: {
    question: 'What is Ultherapy PRIME and how does it lift skin?',
    answer:
      'Ultherapy PRIME uses microfocused ultrasound with visualization (MFU-V) to lift lax tissue gradually. Live DeepSEE imaging shows tissue up to 8 mm beneath the skin. The device creates thermal coagulation points at selected focal depths of 1.5 mm, 3.0 mm or 4.5 mm through an intact epidermis. New collagen formation (neocollagenesis) supports gradual tightening.',
    quickFacts: [
      { label: 'Clearance', value: 'U.S. FDA-cleared for brow, under-chin and neck lifting, and for décolleté lines and wrinkles' },
      { label: 'Focal depths', value: '1.5 mm · 3.0 mm · 4.5 mm' },
      { label: 'Imaging', value: 'Live DeepSEE ultrasound visualization' },
      { label: 'Downtime', value: 'Minimal social downtime' },
    ],
  },
  clinicalIllustrations: {
    anatomyImage: '/images/treatments/ultherapy-prime-anatomy.jpg',
    anatomyAlt:
      'Facial cross-section showing the epidermis, papillary and reticular dermis, fat lobules divided by fibrous septa, and the deeper SMAS fibromuscular layer.',
    mechanismImage: '/images/treatments/ultherapy-prime-ultrasound.jpg',
    mechanismVideo: '/video/treatments/ultherapy-prime-ultrasound.mp4',
    mechanismAlt:
      'Ultherapy PRIME handpiece on intact epidermis, with a fan-shaped DeepSEE imaging sector and bright thermal coagulation points in the SMAS fascia.',
    mechanismCaption: 'DeepSEE shows tissue planes. Focused ultrasound deposits energy at discrete points. Console readings are illustrative. Energy and line count vary by patient and treatment plan.',
  },
  hardwareConsole: {
    modelName: 'Ultherapy PRIME',
    clearanceCode: 'FDA 510(k) K233996',
    displaySpec: '19-inch touchscreen · DeepSEE live view',
    imagingDepthMm: 8,
    lineLengthMm: 25,
  },
  interactiveLayers: [
    {
      id: 'depth-15', depthLabel: '1.5 mm', layerName: 'Papillary & Shallow Dermis',
      transducer: 'DS 10-1.5', topPercent: 31,
      depthMm: 1.5, frequencyLabel: '10 MHz', indicatorColor: '#D4883A',
      sampleEnergy: '0.18 J', lineLengthMm: 25, faceZone: 'forehead',
      deepSeeNote: 'Bright epidermal entrance echo above a thin upper dermal band; keeps focal energy clear of deeper facial fat.',
      targetSummary: 'Shallow dermal focus.',
      clinicalRationale: 'In thin forehead skin, imaging helps distinguish shallow dermis from nearby fat.',
      sensationNote: 'Brief prickling or warmth.',
      typicalZone: 'Selected forehead or décolleté areas, outside the orbital rim.',
    },
    {
      id: 'depth-30', depthLabel: '3.0 mm', layerName: 'Deep Reticular Dermis & Septa',
      transducer: 'DS 7-3.0', topPercent: 42,
      depthMm: 3.0, frequencyLabel: '7 MHz', indicatorColor: '#4E8C6F',
      sampleEnergy: '0.30 J', lineLengthMm: 25, faceZone: 'cheek',
      deepSeeNote: 'Mid-gray reticular dermis above darker subcutaneous fat lobules; confirms depth stays within fibrous septa.',
      targetSummary: 'Intermediate collagen-rich target.',
      clinicalRationale: 'Cheek thickness varies enough for the focus to shift from fibrous septa into fat.',
      sensationNote: 'A brief, deeper pulse.',
      typicalZone: 'Selected cheek or jawline zones.',
    },
    {
      id: 'depth-deepsee', depthLabel: 'Up to 8.0 mm', layerName: 'Live DeepSEE Acoustic Window',
      transducer: 'Real-Time Diagnostic Scan', topPercent: 52,
      depthMm: 8.0, frequencyLabel: 'Up to 8 mm', indicatorColor: '#C99A3B',
      sampleEnergy: 'Diagnostic', lineLengthMm: 25, faceZone: 'full',
      deepSeeNote: 'Continuous grayscale echogram from skin surface to deep fascia and periosteal bone echo, checking gel coupling before firing.',
      targetSummary: 'Imaging for tissue and contact checks.',
      clinicalRationale: 'Scanning curved contours reveals bone proximity and gaps in probe contact.',
      sensationNote: 'Light probe pressure during scanning.',
      typicalZone: 'Each planned treatment region.',
    },
    {
      id: 'depth-45', depthLabel: '4.5 mm', layerName: 'SMAS Fibromuscular Layer',
      transducer: 'DS 4-4.5', topPercent: 70,
      depthMm: 4.5, frequencyLabel: '4 MHz', indicatorColor: '#4A7BA7',
      sampleEnergy: '0.90 J', lineLengthMm: 25, faceZone: 'submental',
      deepSeeNote: 'Bright linear SMAS fibromuscular echo below subcutaneous fat, with real-time margin above deeper bone reflections.',
      targetSummary: 'Deep structural focus.',
      clinicalRationale: 'Thicker tissue under the chin may accommodate deeper treatment. Thin, bony contours may require omission.',
      sensationNote: 'A brief deep ache is possible.',
      typicalZone: 'Selected submental or lower-face sites.',
    },
  ],
  overview: [
    'Ultherapy PRIME is most relevant when mild to moderate laxity softens facial contours and the skin still has some recoil. At consultation, BOMÉ assesses whether extra skin, loss of volume or underlying anatomy explains the change. Pigment, pores and acne scars call for a different treatment discussion.',
    'BOMÉ plans Ultherapy PRIME line counts and the proportion delivered at each depth by zone. The dermatologist compares tissue thickness and laxity on both sides of the face, then adjusts coverage as anatomy changes from the temple to the cheek and the area beneath the chin.',
    'Ultherapy PRIME uses a larger display and faster image refresh to make live tissue views easier to read during treatment. The FDA clearance summary reports the same ultrasound signal energy and treatment guidelines as the earlier Ulthera system. The console update streamlines scanning and treatment documentation.',
  ],
  targetIndications: [
    { title: 'Brow descent', description: 'Assess brow position in repose.' },
    { title: 'Under-chin laxity', description: 'Examine how loose tissue affects the profile.' },
    { title: 'Neck laxity', description: 'Assess skin mobility and platysmal bands.' },
    { title: 'Décolleté lines', description: 'Check whether chest creases suit focused ultrasound.' },
  ],
  mechanismTitle: 'How focused ultrasound remodels tissue',
  mechanismSubtitle: 'Localized heating and the collagen repair response',
  mechanismDescription:
    'Ultherapy PRIME concentrates acoustic energy in tiny tissue zones that briefly reach about 60–70 °C. The heat denatures existing collagen at each focus and starts a localized repair response. During healing, fibroblasts deposit new collagen and elastin, processes called neocollagenesis and elastogenesis, as the treated tissue remodels over time.',
  depthOrTipSpecs: [
    { label: 'DS 10-1.5', targetLayer: 'Shallow dermis', spec: '1.5 mm', purpose: 'Shallow focal option' },
    { label: 'DS 7-3.0', targetLayer: 'Deeper dermis and fibrous septa', spec: '3.0 mm', purpose: 'Intermediate focal option' },
    { label: 'DS 4-4.5', targetLayer: 'Deeper fibromuscular tissue', spec: '4.5 mm', purpose: 'Deep focal option' },
  ],
  advantages: [
    { title: 'Depth Verification Before Every Pass', description: 'Reconfirm the target as handpiece placement changes.' },
    { title: 'Fat-Compartment Preservation Strategy', description: 'Limit coverage where fat supports cheek projection.' },
    { title: 'Surface-Sparing Selective Heating', description: 'Spaced thermal points spare intervening tissue.' },
  ],
  comparison: {
    title: 'How Ultherapy PRIME Compares Across Lifting Modalities',
    subtitle: 'Compare treatment goals and tissue targets across three modalities.',
    caption: 'HIFU indications vary by model and local labeling.',
    headers: ['Clinical Dimension', 'Ultherapy PRIME (MFU-V)', 'Thermage FLX (Monopolar RF)', 'Generic Non-Visualized HIFU'],
    rows: [
      ['Energy Type', 'Microfocused ultrasound pulses', 'Monopolar RF bulk heating', 'High-intensity focused ultrasound pulses'],
      ['Real-Time Depth Imaging', 'Integrated DeepSEE', 'No tissue imaging', 'No integrated treatment-plane imaging'],
      ['Primary Target Layer', 'Selected dermal or fibromuscular planes', 'Dermal collagen across a treatment field', 'Cartridge-dependent focal plane'],
      ['Best Anatomical Indication', 'Selected brow, under-chin and neck laxity', 'Diffuse crepiness and loss of skin firmness', 'Device-labeled zones with suitable tissue thickness'],
      ['Tissue Calibration / Safety Margin', 'Visual checks of tissue and contact', 'Impedance feedback and surface cooling', 'Anatomical landmarks and nominal depth'],
    ],
    bottomLine: 'Consider Ultherapy PRIME for localized laxity and Thermage FLX for diffuse loss of firmness. A staged plan can treat separate targets.',
  },
  candidacy: {
    idealFor: [
      { title: 'Lower-face and jawline laxity', detail: 'Early jowling with adequate cheek volume.' },
      { title: 'Under-chin and upper-neck heaviness', detail: 'Loose skin that contributes to fullness beneath the jaw.' },
      { title: 'Early brow hooding', detail: 'Mild brow descent with little excess eyelid skin.' },
      { title: 'Nonsurgical tightening', detail: 'Preference for gradual improvement without surface peeling.' },
    ],
    cautionOrDefer: [
      { title: 'Thin fat pads or sunken temples', detail: 'Omit the 4.5 mm pass or skip the zone if imaging shows no suitable target.' },
      { title: 'Inflammation, infection or open wounds', detail: 'Defer until the affected skin heals.' },
      { title: 'Marked skin redundancy', detail: 'A surgical consultation may better address pronounced folds.' },
      { title: 'An immediate lift is essential', detail: 'Allow 8–12 weeks for early remodeling.' },
    ],
  },
  timelineStages: [
    { phase: 'Step 1', title: 'Mapping & VECTRA 3D Baseline', description: 'Record resting contours and asymmetry with VECTRA H2 photography.' },
    { phase: 'Step 2', title: 'Comfort Planning & Targeted Delivery', description: 'Agree on a pause signal before the first pulse.' },
    { phase: 'Days 1–14', title: 'Mild Deep Tenderness & Early Tightening', description: 'Tenderness may linger after visible swelling fades. Early firmness can fluctuate.' },
    { phase: 'Weeks 4–12', title: 'Progressive Collagen Remodeling & 3D Review', description: 'Repeat standardized views toward week 12 to assess changes from baseline.' },
  ],
  protocolSteps: [
    { title: 'Screen for exclusions', description: 'Disclose implants, fillers, threads, prior surgery and altered sensation.' },
    { title: 'Mark boundaries', description: 'Exclude the eye area and vulnerable neck structures.' },
    { title: 'Deliver and document lines', description: 'Record delivered lines by zone and depth.' },
    { title: 'Check comfort before discharge', description: 'Examine skin and sensation before leaving.' },
  ],
  specialistNote: 'Preserving facial proportions can take priority over wider coverage.',
  synergySlugs: ['thermage-flx', 'vectra-h2'],
  postCare: [
    { title: 'Cleanse gently', guidance: 'Wash with a mild cleanser and lukewarm water.' },
    { title: 'Track soreness and swelling', guidance: 'Soreness may outlast swelling. Call BOMÉ for worsening pain, swelling or new weakness.' },
    { title: 'Resume regular skincare', guidance: 'Moisturizer, sunscreen and makeup can resume on intact skin the same day.' },
    { title: 'Pause intense facial treatments', guidance: 'Avoid forceful massage and home heat devices for 1–2 weeks unless cleared.' },
  ],
  clinicalEvidence: {
    reviewedBy: 'Dr. Hyun-jung Kwon, M.D. & Dr. Soo-yi Choi, M.D.',
    safetySummary:
      'Ultherapy PRIME can cause brief redness, mild swelling and tenderness or tingling near bone. Less common effects include temporary numbness. Burns, scarring and lasting nerve symptoms have been reported.',
    limitationsNote:
      'SMAS depth and collagen response vary. A single session cannot replace rhytidectomy for advanced laxity.',
    sources: [
      { label: 'Ulthera System PRIME, 510(k) K233996', publisher: 'U.S. FDA', context: 'Merz indications and console equivalence.' },
      { label: 'How imaging guides focused ultrasound', publisher: 'BOMÉ Clinical Desk', context: 'DeepSEE targeting and contact checks.' },
      { label: 'BOMÉ dermatologist profiles', publisher: 'BOMÉ Dermatologic Clinic', context: 'Dr. Kwon and Dr. Choi’s board certification and physician-led care.' },
    ],
  },
  faqs: [
    {
      question: 'Does 4.5 mm always reach the SMAS?',
      answer: 'No. Ultherapy PRIME’s 4.5 mm cartridge focuses at a nominal distance below the skin. The superficial musculoaponeurotic system (SMAS) shifts in depth across the face and between patients. A dermatologist checks whether the focus aligns with the intended support layer and changes depth or skips that location if needed.',
    },
    {
      question: 'Can Ultherapy PRIME cause unwanted cheek hollowing or facial fat loss?',
      answer: 'Fat or volume loss has been reported after Ultherapy, although those reports cannot establish how often it occurs. Tell the dermatologist about existing hollows or recent volume loss. The examination helps decide whether to avoid treating a cheek zone altogether, especially when thinning already shapes the contour.',
    },
    {
      question: 'How painful is Ultherapy PRIME, and what comfort options are available?',
      answer: 'Ultherapy PRIME can feel like brief heat or tingling. Ask about breaks or an appropriate oral pain reliever. Report sharp or unexpected pain during delivery.',
    },
    {
      question: 'How does Ultherapy PRIME differ from earlier Ultherapy or generic HIFU?',
      answer: 'Both Ultherapy generations provide live imaging. PRIME refreshes the image faster. Non-visualized HIFU delivers focused energy without displaying the tissue plane.',
    },
    {
      question: 'When do results peak, and how long might tightening last?',
      answer: 'Ultherapy PRIME results are usually assessed around month three and can develop through month six. Tightening may last about a year, with individual variation.',
    },
    {
      question: 'Should I choose Ultherapy PRIME, Thermage FLX, or both?',
      answer: 'Ultherapy PRIME targets lax support tissue. Thermage FLX can address broader loss of skin firmness. If both are suitable, timing depends on anatomy, prior procedures and recovery.',
    },
    {
      question: 'Can I fly or attend an event right after Ultherapy PRIME?',
      answer: 'Most patients can fly the same day after Ultherapy PRIME alone. Allow several days before photos or events if redness, swelling or bruising would be inconvenient.',
    },
  ],
};

const details: DeviceDetails[] = [
  {
    slug: 'thermage-flx', name: 'Thermage FLX', koreanName: '써마지 FLX', manufacturer: 'Solta Medical', category: contour,
    mechanism: 'Monopolar radiofrequency current heats a volume of tissue through electrical resistance. Surface cooling and impedance feedback help manage delivery through the contact tip.',
    concerns: [['Fine lines', 'Assess whether reduced firmness contributes to creasing.'], ['Cheek laxity', 'Review skin recoil in areas of relatively stable volume.'], ['Periorbital wrinkles', 'Assess eligibility for a dedicated eye tip and protective measures.'], ['Neck texture', 'Distinguish surface crepiness from deeper structural concerns.']],
    components: [['Eye tip', 'Periorbital skin', 'Dedicated small-area tip', 'Allows coverage of selected eye-area tissue with appropriate protection.'], ['Total tip', 'Facial skin', 'Broad contact footprint', 'Covers larger compatible treatment fields.'], ['AccuREP feedback', 'Skin–tip interface', 'Impedance sensing', 'Adapts delivery to contact conditions.']],
    note: 'Dr. Kwon reviews implants, skin thickness and prior energy-based procedures before planning coverage.',
    links: ['ultherapy-prime', 'vectra-h2'], recovery: 'Temporary redness, swelling or tenderness may occur.',
    faq: ['How does this differ from focused ultrasound?', 'Monopolar RF heats a tissue volume beneath the tip. Focused ultrasound deposits energy near selected focal points.'],
  },
  {
    slug: 'bbl-hero', name: 'BBL HERO', koreanName: '비비엘 히어로', manufacturer: 'Sciton', category: tone,
    mechanism: 'Pulsed broadband light uses filters to shape the spectrum. Melanin and hemoglobin absorb light differently, so diagnosis, baseline skin tone and recent UV exposure affect eligibility.',
    concerns: [['Sun spots', 'Confirm a benign diagnosis before treating a focal brown lesion.'], ['Diffuse redness', 'Assess persistent redness and rosacea triggers.'], ['Visible vessels', 'Review vessel pattern and location.'], ['Uneven photodamage', 'Separate brown pigmentation from vascular redness.']],
    components: [['Smart Filters', 'Pigment and vascular targets', 'Interchangeable spectral cutoffs', 'Matches the delivered spectrum to the concern.'], ['Full spot', 'Larger skin fields', '15 × 45 mm', 'Supports broad coverage on suitable anatomy.'], ['Finesse adapters', 'Localized areas', 'Reduced footprint', 'Adapts coverage to smaller treatment fields.'], ['Sapphire window', 'Epidermal interface', 'Contact cooling', 'Helps manage surface heating.']],
    note: 'Dr. Kwon considers melasma, tanning and prior post-inflammatory hyperpigmentation before selecting a filter or deferring treatment.',
    links: ['ldm-med', 'vectra-h2'], recovery: 'Temporary redness and darkening of treated spots may occur.',
    faq: ['Can every brown spot be treated with light?', 'Changing or atypical spots require evaluation first. Some pigment disorders can worsen after heat or inflammation.'],
  },
  {
    "slug": "alltite",
    "name": "Alltite",
    "koreanName": "올타이트",
    "manufacturer": "Innoxus",
    "mechanism": "A contact applicator delivers electromagnetic energy through dielectric heating. Suitability depends on tissue tolerance, clinical goal and local device labeling.",
    "concerns": [
      [
        "Cheek laxity",
        "Assess recoil and underlying volume."
      ],
      [
        "Lower-face softness",
        "Identify the contribution of lax skin."
      ],
      [
        "Fine creasing",
        "Review the barrier before heat exposure."
      ],
      [
        "Needle-free preference",
        "Discuss surface-applied options."
      ]
    ],
    "components": [
      [
        "Contact head",
        "Skin interface",
        "Dielectric handpiece",
        "Couples energy to the surface."
      ],
      [
        "Thermal field",
        "Underlying tissue",
        "Distributed heating",
        "Covers a field of tissue."
      ],
      [
        "Footprint",
        "Selected facial regions",
        "Applicator-dependent coverage",
        "Supports zone-based planning."
      ]
    ],
    "note": "Dr. Kwon checks local labeling and prior energy exposure before recommending a plan.",
    "links": [
      "vectra-h2",
      "emface"
    ],
    "recovery": "Transient warmth or redness may occur.",
    "faq": [
      "Is there one fixed depth?",
      "The applicator and thermal field guide treatment planning."
    ],
    category: contour },
  {
    "slug": "emface",
    "name": "EMFACE",
    "koreanName": "엠페이스",
    "manufacturer": "BTL Aesthetics",
    "mechanism": "Surface pads deliver synchronized RF and high-intensity facial electromagnetic stimulation to produce tissue heating and contractions in selected facial muscles.",
    "concerns": [
      [
        "Brow position",
        "Assess rest and movement."
      ],
      [
        "Midface contour",
        "Review cheek projection and recruitment."
      ],
      [
        "Skin laxity",
        "Evaluate skin firmness."
      ],
      [
        "Needle-free preference",
        "Consider surface applicators."
      ]
    ],
    "components": [
      [
        "RF",
        "Dermis",
        "Synchronized RF",
        "Provides controlled heating."
      ],
      [
        "HIFES",
        "Facial muscles",
        "Electromagnetic stimulation",
        "Elicits contractions in the target field."
      ],
      [
        "Surface pads",
        "Face",
        "Region-specific applicators",
        "Aligns coverage with anatomy."
      ]
    ],
    "note": "Dr. Kwon assesses symmetry and screens for implants before pad placement.",
    "links": [
      "vectra-h2",
      "thermage-flx"
    ],
    "recovery": "Temporary warmth or muscle fatigue can occur.",
    "faq": [
      "What does stimulation feel like?",
      "Rhythmic contractions and warmth are possible. Report painful sensations."
    ],
    category: contour },
  {
    "slug": "zimmer-gps3",
    "name": "Zimmer Biomet GPS 3 System",
    "koreanName": "짐머 바이오메트 GPS 3",
    "manufacturer": "Zimmer Biomet",
    "mechanism": "A centrifuge and separation disposable fractionate whole blood to prepare platelet-rich plasma. The decision about applying the concentrate is separate from preparation.",
    "concerns": [
      [
        "Autologous consultation",
        "Discuss preparing a fraction of the patient's blood."
      ],
      [
        "Skin-quality concerns",
        "Review evidence for the proposed application."
      ],
      [
        "Blood draw suitability",
        "Assess disorders and medications that may affect suitability."
      ],
      [
        "Recovery planning",
        "Discuss bruising and timing."
      ]
    ],
    "components": [
      [
        "Collection",
        "Whole blood",
        "Point-of-care kit",
        "Supports sample identification and aseptic handling."
      ],
      [
        "Separation",
        "Blood fractions",
        "Centrifuge and separator",
        "Separates components by density."
      ],
      [
        "Concentrate",
        "Platelet-rich fraction",
        "Kit-dependent output volume",
        "Provides the prepared fraction."
      ]
    ],
    "note": "Dr. Kwon reviews the evidence for the specific application. PRP is a platelet preparation distinct from stem cell therapy.",
    "links": [
      "dermashine-pro",
      "ldm-med"
    ],
    "recovery": "Blood collection and delivery can cause bruising or tenderness.",
    "faq": [
      "Does the system inject PRP?",
      "It prepares the concentrate. The clinician decides whether and how to deliver it."
    ],
    category: regenerative },
  {
    "slug": "vectra-h2",
    "name": "Vectra H2",
    "koreanName": "벡트라 H2",
    "manufacturer": "Canfield Scientific",
    "mechanism": "Stereophotography combines calibrated views into a three-dimensional model of the visible surface. Standardized expression and pose improve comparison between visits.",
    "concerns": [
      [
        "Baseline documentation",
        "Record contour before treatment."
      ],
      [
        "Asymmetry",
        "Compare visible shape across sides."
      ],
      [
        "Volume change",
        "Review where surface projection has changed."
      ],
      [
        "Follow-up",
        "Compare interval changes with the initial images."
      ]
    ],
    "components": [
      [
        "Capture",
        "Facial surface",
        "Handheld stereophotography",
        "Collects views for surface reconstruction."
      ],
      [
        "Mesh",
        "External contour",
        "3D model",
        "Displays geometry from different angles."
      ],
      [
        "Registration",
        "Surface landmarks",
        "Serial image alignment",
        "Compares images from different visits."
      ]
    ],
    "note": "Dr. Kwon interprets the model alongside examination because similar surface shapes can have different causes.",
    "links": [
      "ultherapy-prime",
      "emface"
    ],
    "recovery": "Photography generally requires no recovery.",
    "faq": [
      "Can it show the SMAS?",
      "The system records the outer surface. Ultrasound can show internal planes."
    ],
    category: recovery },
  {
    "slug": "dermashine-pro",
    "name": "Dermashine Pro",
    "koreanName": "더마샤인 프로",
    "manufacturer": "Huons Meditech",
    "mechanism": "A powered injector uses a multi-needle cartridge to deliver a selected formulation. Depth and volume per application depend on the product and treatment site.",
    "concerns": [
      [
        "Dry-feeling skin",
        "Determine suitability for the proposed injectable."
      ],
      [
        "Superficial creasing",
        "Assess causes and expectations."
      ],
      [
        "Uneven texture",
        "Look for active inflammation."
      ],
      [
        "Delivery consistency",
        "Consider metered administration."
      ]
    ],
    "components": [
      [
        "Cartridge",
        "Skin entry sites",
        "Sterile multi-needle tip",
        "Distributes delivery across entry points."
      ],
      [
        "Depth selection",
        "Injection plane",
        "Adjustable placement",
        "Follows requirements of the formulation."
      ],
      [
        "Metering",
        "Local sites",
        "Controlled dispensing",
        "Supports consistent delivery."
      ]
    ],
    "note": "Dr. Kwon reviews product-specific risks, allergies and prior procedures. Clinical effects depend on the formulation.",
    "links": [
      "ldm-med",
      "bbl-hero"
    ],
    "recovery": "Small raised marks, redness or bruising may occur.",
    "faq": [
      "Is Dermashine the injectable product?",
      "Dermashine is the injector. The formulation requires a separate discussion and consent."
    ],
    category: tone },
  {
    "slug": "ldm-med",
    "name": "LDM MED",
    "koreanName": "LDM 메드",
    "manufacturer": "Wellcomet",
    "mechanism": "Contact ultrasound transmits sound through a coupling medium. Alternating frequencies change the acoustic field, with the program selected for the clinical goal and skin condition.",
    "concerns": [
      [
        "Reactive skin",
        "Investigate sensitivity triggers."
      ],
      [
        "Post-procedure review",
        "Check timing and skin integrity."
      ],
      [
        "Dry-feeling skin",
        "Review routine and barrier irritants."
      ],
      [
        "Supportive care",
        "Consider the role of ultrasound in the wider plan."
      ]
    ],
    "components": [
      [
        "Contact head",
        "Skin surface",
        "Coupled applicator",
        "Transmits sound through coupling medium."
      ],
      [
        "Frequency selection",
        "Acoustic field",
        "Alternating frequencies",
        "Changes acoustic energy distribution."
      ],
      [
        "Program",
        "Selected skin area",
        "Clinician-selected application",
        "Fits the session to the skin condition."
      ]
    ],
    "note": "Dr. Kwon checks for active disease, compromised skin and complications before recommending an adjunct.",
    "links": [
      "bbl-hero",
      "astrodom-oxygen"
    ],
    "recovery": "Recovery depends on skin condition and accompanying treatment.",
    "faq": [
      "Is LDM a focused ultrasound lift?",
      "LDM delivers ultrasound through a contact field. Lifting systems use selected focal depths."
    ],
    category: recovery },
  {
    "slug": "astrodom-oxygen",
    "name": "Astrodom Facial Oxygen Therapy",
    "koreanName": "아스트로돔 산소 테라피",
    "manufacturer": "Astrodom Medical Oxygen System",
    "mechanism": "BOMÉ lists Astrodom as a facial oxygen system for supportive care. Application occurs at the skin surface and is distinct from systemic oxygen therapy.",
    "concerns": [
      [
        "Sensitive-feeling skin",
        "Review symptoms and irritants."
      ],
      [
        "Post-procedure comfort",
        "Confirm readiness for supportive care."
      ],
      [
        "Heat sensitivity",
        "Discuss options without a further heating step."
      ],
      [
        "Recovery review",
        "Go over cleansing, moisturizer and sunscreen."
      ]
    ],
    "components": [
      [
        "Facial applicator",
        "Skin surface",
        "External oxygen delivery",
        "Provides local exposure."
      ],
      [
        "Exposure field",
        "Facial region",
        "Selected coverage",
        "Accounts for areas of irritation."
      ],
      [
        "Supportive session",
        "Skin comfort",
        "Recovery visit",
        "Allows supervised observation."
      ]
    ],
    "note": "Dr. Kwon checks persistent pain, rash or worsening redness before considering supportive care.",
    "links": [
      "ldm-med",
      "bbl-hero"
    ],
    "recovery": "Expected recovery depends on the preceding procedure.",
    "faq": [
      "Is this hyperbaric oxygen therapy?",
      "This is facial surface application. Hyperbaric therapy involves breathing oxygen in a pressurized chamber."
    ],
    category: recovery },
  {
    "slug": "tiffany",
    "name": "Tiffany",
    "koreanName": "티파니",
    "manufacturer": "16-Resonance Cellular System",
    "mechanism": "BOMÉ describes Tiffany as a system with 16 resonance energy options. The exact equipment configuration and evidence for an application should be reviewed at consultation.",
    "concerns": [
      [
        "Recovery discussion",
        "Examine skin before considering supportive care."
      ],
      [
        "Sensitivity",
        "Identify dermatitis and irritation."
      ],
      [
        "Adjunctive timing",
        "Review proximity to other procedures."
      ],
      [
        "Expectation setting",
        "Discuss evidence for the desired outcome."
      ]
    ],
    "components": [
      [
        "Energy selection",
        "Treatment field",
        "16 resonance options listed by BOMÉ",
        "Offers a choice among available modes."
      ],
      [
        "Coverage",
        "Local area",
        "Clinician-mapped region",
        "Defines where the adjunct would be used."
      ],
      [
        "Interface",
        "Application area",
        "Confirm configuration at visit",
        "Uses documented applicator specifications."
      ]
    ],
    "note": "Dr. Kwon distinguishes supportive use from cell regeneration claims, which require evidence for the proposed indication.",
    "links": [
      "ldm-med",
      "vectra-h2"
    ],
    "recovery": "Ask about the expected response to the planned application.",
    "faq": [
      "Does Tiffany deliver stem cells?",
      "It is described as an energy-based system. Cell-based care requires a separate product and clinical assessment."
    ],
    category: regenerative },
  {
    "slug": "ole-wave",
    "name": "Ole Wave",
    "koreanName": "올레웨이브",
    "manufacturer": "Acoustic Shockwave System",
    "mechanism": "BOMÉ describes Ole Wave as an external shock-wave system that transmits mechanical energy. Coverage depends on anatomy and the documented applicator specifications.",
    "concerns": [
      [
        "Lower-face contour",
        "Assess the contributions of skin and deeper tissues."
      ],
      [
        "Jawline laxity",
        "Review the severity and suitability of a surface approach."
      ],
      [
        "Heat sensitivity",
        "Discuss nonthermal options."
      ],
      [
        "Combined care",
        "Consider the timing of acoustic treatment."
      ]
    ],
    "components": [
      [
        "Acoustic head",
        "Skin interface",
        "External contact delivery",
        "Transfers mechanical energy through the contact field."
      ],
      [
        "Acoustic field",
        "Facial soft tissue",
        "Mechanical pressure waves",
        "Distribution depends on the applicator."
      ],
      [
        "Mapping",
        "Lower face",
        "Anatomy-dependent coverage",
        "Excludes unsuitable regions on exam."
      ]
    ],
    "note": "Dr. Kwon reviews tenderness, previous procedures and regional anatomy before recommending an acoustic application.",
    "links": [
      "vectra-h2",
      "emface"
    ],
    "recovery": "Discuss local sensitivity and expected recovery before proceeding.",
    "faq": [
      "How does Ole Wave differ from focused ultrasound?",
      "The clinic describes Ole Wave as using mechanical shock waves. Focused ultrasound lifting creates localized thermal effects."
    ],
    category: contour },
    {
      "slug": "coolsoniq",
      "name": "CoolSoniq",
      "koreanName": "쿨소닉",
      "manufacturer": "ASTERASYS",
      "category": contour,
      "modality": "Medical Device",
      "mechanism": "Pen-type HIFU with Active Contact Cooling delivers focused ultrasound through a small round contact tip.",
      "concerns": [
        [
          "Narrow cheek contours",
          "Assess isolated lower-cheek pockets and tissue above the nasolabial folds."
        ]
      ],
      "components": [
        [
          "ACC pen tip",
          "Selected focal plane",
          "Small round HIFU tip",
          "Place focal ultrasound in mapped pockets while cooling the skin contact surface."
        ]
      ],
      "note": "Dr. Kwon uses Ultherapy PRIME for broad, imaging-guided passes and considers CoolSoniq for small contours that are difficult to approach with a larger handpiece.",
      "links": [
        "ultherapy-prime",
        "vectra-h2"
      ],
      "recovery": "Temporary redness, tenderness or swelling may occur.",
      "faq": [
        "Does cooling eliminate discomfort?",
        "Contact cooling can improve comfort. Sensation still varies by treatment area and settings."
      ],
      "sessionTime": "Confirmed after assessment and treatment-area mapping",
      "anesthesia": "Discuss comfort measures before treatment",
      "recommendedCycle": "Review response and recovery before repeating"
    },
    {
      "slug": "exion",
      "name": "BTL EXION",
      "koreanName": "엑시온",
      "manufacturer": "BTL Aesthetics",
      "category": contour,
      "modality": "Medical Device",
      "mechanism": "EXION combines AI-controlled fractional monopolar RF microneedling with a separate non-invasive RF and targeted ultrasound applicator.",
      "concerns": [
        [
          "Laxity with enlarged pores or acne scars",
          "Assess skin thickness, fat distribution and whether pore enlargement accompanies lower-face laxity."
        ]
      ],
      "components": [
        [
          "EXION Fractional RF",
          "Dermis and selected deeper thermal targets",
          "Gold-coated needles with optional extended mode",
          "Adjust needle depth and energy by region. Extended mode extends the thermal effect for selected tightening targets."
        ],
        [
          "Non-invasive handpiece",
          "Cutaneous and subcutaneous targets",
          "RF and targeted ultrasound",
          "Offer a surface-applied option when microneedling is unsuitable."
        ]
      ],
      "note": "In Dr. Kwon’s small clinical series, patients with enlarged pores and mild laxity reported the highest satisfaction. Thin skin and predominantly oil-related pores required a different assessment.",
      "links": [
        "thermage-flx",
        "ultherapy-prime",
        "ldm-med"
      ],
      "recovery": "Fractional RF can cause micro-crusting for roughly 7–14 days. Recovery varies with settings and area.",
      "faq": [
        "Is every EXION treatment microneedling?",
        "No. EXION also offers a non-invasive applicator that combines RF and targeted ultrasound."
      ],
      "sessionTime": "Confirmed after assessment and treatment-area mapping",
      "anesthesia": "Local comfort measures selected after assessment",
      "recommendedCycle": "Review response and recovery before repeating"
    },
    {
      "slug": "hydrafacial",
      "name": "HydraFacial MD",
      "koreanName": "하이드라페이셜",
      "manufacturer": "HydraFacial",
      "category": recovery,
      "modality": "Medical Skincare",
      "isNew": true,
      "mechanism": "Vortex-Fusion hydradermabrasion combines fluid-assisted cleansing, suction and topical solution delivery.",
      "concerns": [
        [
          "Congestion or dullness with sensitivity",
          "Assess barrier condition and tailor exfoliation to reactivity and recent procedures."
        ]
      ],
      "components": [
        [
          "Three-step pairing",
          "Skin surface and pore openings",
          "Hydration, gentle extraction and antioxidant infusion",
          "Prepare the skin before a compatible procedure and apply antioxidant care afterward when appropriate."
        ],
        [
          "Five-step standalone",
          "Skin surface",
          "Sensitive peel and bespoke booster",
          "Add gentle exfoliation before antioxidants and finish with a concern-specific topical booster."
        ]
      ],
      "note": "Dr. Kwon pairs the three-step sequence with compatible procedures and considers the five-step protocol when the goal is standalone care with minimal interruption.",
      "links": [
        "bbl-hero",
        "ldm-med"
      ],
      "recovery": "Generally no planned downtime for standalone care. Temporary sensitivity or redness is possible.",
      "faq": [
        "What does the five-step protocol add?",
        "It adds a sensitive peel and a topical booster selected for hydration, tone, firmness or radiance."
      ],
      "sessionTime": "Confirmed after assessment and treatment-area mapping",
      "anesthesia": "None routinely",
      "recommendedCycle": "Single paired visit or an individualized standalone series"
    },
    {
      "slug": "hilowave",
      "name": "Hilowave",
      "koreanName": "힐로웨이브",
      "manufacturer": "Higher Corp. / SCL Co., Ltd.",
      "category": regenerative,
      "modality": "Skin Booster",
      "mechanism": "Dual-molecular hyaluronic acid (HA) with about 0.7% cross-linking and 48 mg per 2 mL offers soft structural support and hydration.",
      "concerns": [
        [
          "Subtle mid-cheek or hollow correction",
          "Assess broad hollows and transitions where a soft, diffuse effect is preferable."
        ]
      ],
      "components": [
        [
          "Cannula placement",
          "Selected soft-tissue plane",
          "Minimally cross-linked dual-molecular HA",
          "Spread the soft gel across mapped cheek or hollow transitions for subtle support."
        ]
      ],
      "note": "Dr. Kwon favors cannula placement for soft volume and hydration. In her clinic she discusses an observed duration of about three to four months.",
      "links": [
        "hilowave-id",
        "vectra-h2"
      ],
      "recovery": "Temporary swelling, tenderness or bruising can occur.",
      "faq": [
        "How much volume should I expect?",
        "The effect is subtle and depends on anatomy and the treated area."
      ],
      "sessionTime": "Confirmed after assessment and treatment-area mapping",
      "anesthesia": "Local comfort measures selected after assessment",
      "recommendedCycle": "Review hydration and contour at about three to four months"
    },
    {
      "slug": "hilowave-id",
      "name": "Hilowave ID",
      "koreanName": "힐로웨이브id",
      "manufacturer": "Higher Corp. / SCL Co., Ltd.",
      "category": tone,
      "modality": "Skin Booster",
      "mechanism": "Intradermal HA with about one-tenth the molecular weight of original Hilowave spreads in the upper dermis. Dr. Kwon describes its HA content as more than double that of conventional hydration injections.",
      "concerns": [
        [
          "Dryness and dull texture",
          "Assess dehydrated skin and makeup that settles unevenly on a rough surface."
        ]
      ],
      "components": [
        [
          "Calibrated injector",
          "Upper dermis",
          "Small, evenly distributed HA deposits",
          "Distribute HA superficially to support hydration and limit persistent visible bumps."
        ]
      ],
      "note": "Dr. Kwon selects ID when the priority is superficial hydration and quick recovery. She considers original Hilowave when a hollow also needs soft support.",
      "links": [
        "hilowave",
        "emboless-rejuran"
      ],
      "recovery": "Small marks, temporary redness or bruising may occur.",
      "faq": [
        "Does ID add cheek volume?",
        "It is designed for diffuse intradermal hydration. Ask about original Hilowave if soft contour support is also a goal."
      ],
      "sessionTime": "Confirmed after assessment and treatment-area mapping",
      "anesthesia": "Local comfort measures selected after assessment",
      "recommendedCycle": "Review response and recovery before repeating"
    },
    {
      "slug": "re2o",
      "name": "Elravie Re2O",
      "koreanName": "리투오",
      "manufacturer": "L&C Bio",
      "category": regenerative,
      "modality": "Skin Booster",
      "mechanism": "AlloClean® decellularized human acellular dermal matrix (hADM) supplies extracellular matrix components including Type I and III collagen, elastin, glycosaminoglycans and proteoglycans.",
      "concerns": [
        [
          "Thin skin, fine lines and enlarged pores",
          "Assess whether reduced dermal density contributes to texture changes, fine creasing or scars."
        ]
      ],
      "components": [
        [
          "Cannula delivery",
          "Selected dermal support plane",
          "Hydrated hADM matrix",
          "Distribute the matrix broadly with fewer entry points to help limit visible bruising and raised deposits."
        ]
      ],
      "note": "Dr. Kwon balances delivery and recovery by region. Her clinic favors cannula placement for many patients and discusses donor-tissue considerations and possible immune reactions.",
      "links": [
        "re2o-fine",
        "vectra-h2"
      ],
      "recovery": "Bruising, swelling or raised areas may occur, with recovery dependent on approach.",
      "faq": [
        "Is Re2O intended to add facial volume?",
        "The primary goal is dermal quality and density. Discuss separate options if volume replacement is the goal."
      ],
      "sessionTime": "Confirmed after assessment and treatment-area mapping",
      "anesthesia": "Local comfort measures selected after assessment",
      "recommendedCycle": "Review response and recovery before repeating"
    },
    {
      "slug": "re2o-fine",
      "name": "Elravie Re2O Fine",
      "koreanName": "리투오파인",
      "manufacturer": "L&C Bio / Humedix",
      "category": regenerative,
      "modality": "Skin Booster",
      "mechanism": "A micronized hADM formulation of approximately 50 μm is designed for delicate areas such as thin peri-orbital skin.",
      "concerns": [
        [
          "Fine eye lines and structural shadows",
          "Assess skin thinness and volume-related shadowing and distinguish these from pigment and vascular discoloration."
        ]
      ],
      "components": [
        [
          "Fine hADM preparation",
          "Delicate peri-orbital tissue",
          "Approximately 50 μm matrix particles",
          "Use the finer matrix formulation when local anatomy warrants an eye-area treatment."
        ]
      ],
      "note": "Dr. Kwon describes encouraging early observations for thin eye-area skin and fine lines. The cause of a dark circle determines whether it is a suitable target.",
      "links": [
        "re2o",
        "vectra-h2"
      ],
      "recovery": "Temporary swelling or bruising around the eyes may be visible.",
      "faq": [
        "Can it treat every type of dark circle?",
        "Suitability depends on the cause. Pigment, visible vessels and structural shadows each need their own assessment."
      ],
      "sessionTime": "Confirmed after assessment and treatment-area mapping",
      "anesthesia": "Local comfort measures selected after assessment",
      "recommendedCycle": "Review response and recovery before repeating"
    },
    {
      "slug": "emboless-rejuran",
      "name": "Emboless Rejuran",
      "koreanName": "엠보리스리쥬란",
      "manufacturer": "PharmaResearch",
      "category": regenerative,
      "modality": "Skin Booster",
      "mechanism": "Salmon-derived DNA polynucleotide (PN) is delivered in small doses with a negative-pressure micro-injector calibrated to regional dermal thickness.",
      "concerns": [
        [
          "Barrier support with shorter visible recovery",
          "Review dryness, reactivity and whether discomfort or prolonged bumps have prevented regular treatment."
        ]
      ],
      "components": [
        [
          "Negative-pressure micro-injector",
          "Upper dermis",
          "Approximately 2 mL distributed across the face in BOMÉ’s protocol",
          "Calibrate depth, pressure and speed for the forehead, cheeks, chin and eye area to limit visible deposits."
        ]
      ],
      "note": "Dr. Kwon developed this technique to make regular treatment easier to tolerate. Her protocol aims to reduce discomfort and prolonged visible embossing.",
      "links": [
        "hilowave-id",
        "dermashine-pro"
      ],
      "recovery": "Temporary redness or injection marks can still occur.",
      "faq": [
        "How is this different from hand injection?",
        "It uses many small, evenly spaced deposits rather than concentrating larger amounts at fewer points."
      ],
      "sessionTime": "Confirmed after assessment and treatment-area mapping",
      "anesthesia": "Local comfort measures selected after assessment",
      "recommendedCycle": "Review response and whether a one- to two-month interval is appropriate"
    },
    {
      "slug": "juvelook",
      "name": "Juvelook",
      "koreanName": "쥬베룩",
      "manufacturer": "VAIM Global",
      "category": regenerative,
      "modality": "Skin Booster",
      "mechanism": "Porous PDLLA microparticles with non-crosslinked HA are used as an injectable collagen biostimulator.",
      "concerns": [
        [
          "Atrophic acne scars, enlarged pores and fine lines",
          "Assess scar type, texture and dermal thickness before deciding which areas may benefit."
        ]
      ],
      "components": [
        [
          "PDLLA and HA formulation",
          "Selected dermal targets",
          "Porous poly-D,L-lactic acid microparticles in an HA carrier",
          "Place the preparation in mapped areas to support gradual remodeling and autologous collagen formation."
        ]
      ],
      "note": "Dr. Kwon discusses the different roles of Juvelook and Juvelook Volume when counseling patients about skin texture and contour. Review delayed nodules and the gradual course of change at consultation.",
      "links": [
        "exion",
        "re2o",
        "vectra-h2"
      ],
      "recovery": "Injection marks, swelling or bruising may occur. Discuss delayed lumps at follow-up.",
      "faq": [
        "When are changes assessed?",
        "Collagen remodeling takes time. Follow-up timing and any repeat sessions depend on the concern and response."
      ],
      "sessionTime": "Confirmed after assessment and treatment-area mapping",
      "anesthesia": "Local comfort measures selected after assessment",
      "recommendedCycle": "Review response and recovery before repeating"
    },
];

export const TREATMENT_DEVICES: TreatmentDevice[] = [ultherapyPrime, ...details.map<TreatmentDevice>((device) => {
  const { slug, name, koreanName, manufacturer, category, mechanism, concerns, components, note, links, recovery, faq } = device;
  const imaging = slug === 'vectra-h2';
  const depthOrTipSpecs = components.map(([label, targetLayer, spec, purpose]) => ({ label, targetLayer, spec, purpose }));
  return {
    slug, name, koreanName, manufacturer, category,
    modality: device.modality ?? (slug === 'astrodom-oxygen' ? 'Medical Skincare' : 'Medical Device'),
    ...(device.isNew && { isNew: true }),
    image: `/images/devices/${slug}.png`,
    shortTagline: components[0][2],
    headlineSummary: mechanism,
    sessionTime: device.sessionTime ?? (imaging ? '10–15 min imaging' : '15–45 min (region-dependent)'),
    downtime: recovery,
    anesthesia: device.anesthesia ?? (imaging ? 'None for photography' : 'Comfort measures depend on the application'),
    recommendedCycle: device.recommendedCycle ?? (imaging ? 'Baseline and scheduled follow-up' : 'Review response before repeating'),
    overview: [mechanism, note],
    targetIndications: concerns.map(([title, description]) => ({ title, description })),
    mechanismTitle: `How ${name} works`,
    mechanismSubtitle: components[0][2],
    mechanismDescription: mechanism,
    depthOrTipSpecs,
    advantages: depthOrTipSpecs.map(({ label: title, purpose: description }) => ({ title, description })),
    protocolSteps: [
      { title: 'Examine the concern', description: concerns[0][1] },
      { title: 'Confirm suitability', description: note },
      { title: imaging ? 'Capture standardized views' : 'Perform the planned application', description: components[0][3] },
      { title: 'Document and review', description: recovery },
    ],
    specialistNote: note,
    synergySlugs: links,
    postCare: imaging ? [
      { title: 'Resume skincare', guidance: 'Return to your usual routine after photography.' },
      { title: 'Record the baseline', guidance: 'Keep the initial capture date for comparison.' },
      { title: 'Standardize repeat images', guidance: 'Repeat posing and expression at follow-up.' },
      { title: 'Review with your dermatologist', guidance: 'Interpret visible differences alongside examination.' },
    ] : [
      { title: 'Follow the visit instructions', guidance: 'Aftercare depends on the application and any other procedure performed.' },
      { title: 'Minimize irritation', guidance: 'Ask when to resume exfoliation or active skincare.' },
      { title: 'Protect exposed skin', guidance: 'Follow clinic sun-protection instructions during recovery.' },
      { title: 'Report worsening symptoms', guidance: 'Contact the clinic promptly if discomfort, redness or swelling worsens.' },
    ],
    faqs: [
      { question: faq[0], answer: faq[1] },
      { question: 'What should I expect afterward?', answer: recovery },
      { question: 'How is suitability assessed?', answer: note },
    ],
  };
})];

export const TREATMENT_MENU_GROUPS: {
  category: TreatmentCategory;
  slugAnchor: string;
  summary: string;
  devices: { slug: string; name: string; koreanName: string; shortNote: string }[];
}[] = ([
  {
    category: contour,
    slugAnchor: 'lifting-contour',
    summary: 'Device options for skin laxity, firmness and facial contour.',
  },
  {
    category: tone,
    slugAnchor: 'skin-quality-tone',
    summary: 'Light-based treatment and intradermal options for uneven tone, redness and skin quality.',
  },
  {
    category: regenerative,
    slugAnchor: 'regenerative-stem-cell',
    summary: 'Autologous platelet preparation, dermal matrix and injectable skin boosters.',
  },
  {
    category: recovery,
    slugAnchor: 'diagnostics-recovery',
    summary: '3D photography and supportive care for sensitive or recovering skin.',
  },
] as const).map((group) => ({
  ...group,
  devices: TREATMENT_DEVICES.filter((device) => device.category === group.category)
    .map(({ slug, name, koreanName, shortTagline }) => ({ slug, name, koreanName, shortNote: shortTagline })),
}));

export function getTreatmentBySlug(slug: string): TreatmentDevice | undefined {
  return TREATMENT_DEVICES.find((device) => device.slug === slug);
}

export function getAllTreatmentSlugs(): string[] {
  return TREATMENT_DEVICES.map(({ slug }) => slug);
}
