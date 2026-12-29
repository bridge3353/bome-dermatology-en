import type { TreatmentDevice } from '../../types/clinic';

export const ultherapyPrime: TreatmentDevice = {
  slug: 'ultherapy-prime',
  name: 'Ultherapy PRIME',
  koreanName: '울쎄라피 프라임',
  manufacturer: 'Merz Aesthetics',
  category: 'Lifting & Contour',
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
