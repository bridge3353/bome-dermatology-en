import type { TreatmentDevice } from '../../types/clinic';

export const LIFTING_DEVICES: TreatmentDevice[] = [
  {
    slug: 'thermage-flx',
    name: 'Thermage FLX',
    koreanName: '써마지 FLX',
    manufacturer: 'Solta Medical',
    category: 'Lifting & Contour',
    modality: 'Medical Device',
    image: '/images/devices/thermage-flx.png',
    shortTagline: 'Monopolar RF for Skin Firmness',
    editorialHeadline: 'Thermage FLX for Fine Wrinkles and Skin Laxity in Apgujeong, Seoul',
    lastReviewedAt: '2026-12-29',
    headlineSummary:
      'At BOMÉ Dermatologic Clinic, a cheek that creases easily and a hollow cheek call for different plans. Thermage FLX may help when reduced skin firmness accounts for the fine folds.',
    sessionTime: '15–45 min (region-dependent)',
    downtime: 'Temporary redness, swelling or tenderness may occur.',
    anesthesia: 'Comfort measures depend on the application',
    recommendedCycle: 'Review response before repeating',
    directAnswer: {
      question: 'What does Thermage FLX do for loose skin?',
      answer:
        'Thermage FLX uses monopolar radiofrequency (RF) to heat a volume of collagen-rich tissue beneath a cooled contact tip. As collagen remodels over the following months, fine wrinkles may soften and skin may feel firmer. A dedicated eye tip and protective measures are required for selected wrinkles around the eyes.',
      quickFacts: [
        { label: 'Energy', value: 'Monopolar radiofrequency' },
        { label: 'Facial coverage', value: 'Total Tip 4.0 for broad areas' },
        { label: 'Feedback', value: 'AccuREP impedance sensing' },
        { label: 'Eye area', value: 'Separate assessment and dedicated tip' },
      ],
    },
    clinicalIllustrations: {
      mechanismImage: '/images/treatments/thermage-flx-rf.jpg',
      mechanismVideo: '/video/treatments/thermage-flx-rf.mp4',
      mechanismAlt: 'Thermage FLX handpiece with Total Tip 4.0 delivering uniform volumetric monopolar RF heat to the dermal layer while cryogen cooling protects the epidermis.',
      mechanismCaption: 'AccuREP calibrates each pulse as cryogen surface cooling protects the epidermis during volumetric dermal RF heating.',
    },
    overview: [
      'Fine lines can appear only with a smile or remain visible once the face relaxes. Comparing both expressions helps the dermatologist estimate how much of a wrinkle comes from repeated movement and how much persists in the skin itself.',
      'On the neck, a fine network of shallow creases deserves a different examination from a vertical band that stands out when the neck tightens. Muscle bands and a large fold of excess skin can remain even if the surface texture improves.',
      'Around the eyes, the first question is where the fold begins. A low brow, excess upper lid skin and fine lines at the outer corner can look similar in a photograph. Each finding changes what an eye treatment could reasonably achieve.',
    ],
    targetIndications: [
      { title: 'Fine lines at rest', description: 'Check whether reduced firmness contributes to persistent creasing.' },
      { title: 'Cheek laxity', description: 'Assess skin recoil where cheek volume has remained relatively stable.' },
      { title: 'Periorbital wrinkles', description: 'Determine eligibility for a dedicated eye tip and appropriate protection.' },
      { title: 'Crepey neck texture', description: 'Separate shallow folds from deeper changes in neck structure.' },
    ],
    mechanismTitle: 'How monopolar RF heats a field of tissue',
    mechanismSubtitle: 'Electrical resistance, pulse calibration and surface cooling',
    mechanismDescription:
      'Current travels from the treatment tip through tissue toward a return pad. Electrical resistance generates heat beneath the tip. AccuREP measures impedance to adjust energy delivery with each pulse, while cryogen cools the contact surface. The impedance reading provides electrical feedback. It cannot show the thickness of a fat pad or the position of a nerve.',
    depthOrTipSpecs: [
      { label: 'Total Tip 4.0', targetLayer: 'Facial skin', spec: 'Broad contact footprint', purpose: 'Cover larger areas where the tip sits flush.' },
      { label: 'Eye tip', targetLayer: 'Periorbital skin', spec: 'Dedicated small-area tip', purpose: 'Treat eligible eye contours with appropriate shielding.' },
      { label: 'AccuREP', targetLayer: 'Skin–tip interface', spec: 'Impedance feedback', purpose: 'Adapt each pulse to local electrical conditions.' },
      { label: 'Cryogen cooling', targetLayer: 'Epidermis', spec: 'Cooling through the tip', purpose: 'Limit surface heating during delivery.' },
    ],
    advantages: [
      { title: 'Broad cheek coverage', description: 'A field of fine lines can be assessed and treated together.' },
      { title: 'Separate eye planning', description: 'The dermatologist can omit the eyelids while treating other facial areas.' },
      { title: 'Intact skin surface', description: 'Energy passes through the skin without a pattern of needle punctures.' },
    ],
    comparison: {
      title: 'Thermage FLX, Ultherapy PRIME or fractional RF?',
      subtitle: 'The pattern of creasing and the depth of laxity guide the choice.',
      headers: ['Clinical question', 'Thermage FLX', 'Ultherapy PRIME', 'EXION Fractional RF'],
      rows: [
        ['Where is heat delivered?', 'Throughout tissue under the tip', 'At discrete ultrasound foci', 'Around inserted microneedles'],
        ['What guides delivery?', 'Impedance and skin contact', 'Live DeepSEE imaging', 'Needle depth and RF settings'],
        ['What might prompt a discussion?', 'Diffuse fine wrinkles', 'Brow or under-chin laxity', 'Textural scars with mild laxity'],
        ['What may be visible afterward?', 'Redness or swelling', 'Swelling or bruising', 'Pinpoint crusts for about 7–14 days'],
      ],
      bottomLine: 'Fine creasing across a broad cheek favors an RF discussion. Localized descent or pitted scars may call for a different tissue target.',
    },
    candidacy: {
      idealFor: [
        { title: 'Stable cheek projection', detail: 'A gradual change in recoil has made fine folds more noticeable.' },
        { title: 'Shallow neck wrinkles', detail: 'Skin texture is the main concern when the neck is relaxed.' },
        { title: 'Selected eye-area lines', detail: 'An examination confirms that appropriate eye protection is feasible.' },
        { title: 'Gradual change', detail: 'A modest change in firmness would meet the patient’s goal.' },
      ],
      cautionOrDefer: [
        { title: 'Implanted electrical devices', detail: 'A pacemaker, implanted defibrillator or other implanted electrical device rules out Thermage.' },
        { title: 'Active skin disease', detail: 'Allow infection, open areas or an inflammatory flare to resolve first.' },
        { title: 'Fillers or prior heating', detail: 'Review product, location, treatment dates and residual symptoms before mapping.' },
        { title: 'Marked hollowing or excess skin', detail: 'Assess whether volume loss or redundant tissue accounts for the fold.' },
      ],
    },
    timelineStages: [
      { phase: 'Consultation', title: 'Record resting lines', description: 'Compare cheek and neck creases in consistent light.' },
      { phase: 'Treatment day', title: 'Check each region', description: 'Heat intensity can change as the tip moves closer to bone.' },
      { phase: 'Early recovery', title: 'Allow swelling to settle', description: 'Temporary fullness can obscure the original wrinkle pattern.' },
      { phase: 'Following months', title: 'Review firmness', description: 'Compare skin recoil and resting lines before considering further RF.' },
    ],
    protocolSteps: [
      { title: 'Review medical history', description: 'Screen for implants, altered sensation and prior procedures in the proposed field.' },
      { title: 'Select the tip and protection', description: 'Map the treatment area and arrange plastic eye shields for treatment within the orbital rim.' },
      { title: 'Establish contact', description: 'Position the return pad and check that the treatment tip meets the skin evenly.' },
      { title: 'Monitor each pass', description: 'Use patient feedback alongside device readings and examine any persistent hot spot before continuing.' },
    ],
    specialistNote: 'Dr. Kwon reviews implants, skin thickness and prior energy-based procedures before planning coverage.',
    synergySlugs: ['ultherapy-prime', 'vectra-h2'],
    postCare: [
      { title: 'Check the treated skin', guidance: 'Follow the visit instructions for each area, especially if the eyelids were treated.' },
      { title: 'Limit irritation', guidance: 'Use a gentle cleanser and ask when to restart acids or exfoliants.' },
      { title: 'Protect the neck and face', guidance: 'Use the recommended sun protection on exposed treatment areas.' },
      { title: 'Report hot spots', guidance: 'Call promptly for increasing pain, redness, swelling or blisters. Seek urgent care for eye pain or vision changes.' },
    ],
    clinicalEvidence: {
      reviewedBy: 'Dr. Hyun-jung Kwon, M.D. & Dr. Soo-yi Choi, M.D.',
      safetySummary:
        'Temporary redness, tenderness and swelling can occur. Burns, blistering, altered sensation and contour irregularities have been reported. Eyelid treatment requires plastic eye shields and specific precautions.',
      limitationsNote:
        'Skin tightening varies with anatomy and healing. Thermage cannot restore lost cheek volume or remove substantial excess eyelid skin.',
      sources: [
        { label: 'Thermage FLX System, 510(k) K170758', publisher: 'U.S. FDA', context: 'RF delivery, impedance tuning, contact monitoring and epidermal cooling.' },
        { label: 'Thermage CPT/FLX important safety information', publisher: 'Solta Medical', context: 'Implant contraindications, eye protection and adverse effects.' },
        { label: 'What changes the shape of the lower face?', publisher: 'BOMÉ Clinical Desk', context: 'Distinguishing poor recoil from changes in facial volume.' },
      ],
    },
    faqs: [
      {
        question: 'How painful is a Thermage FLX pulse?',
        answer: 'A pulse can feel briefly hot, followed by cooling. Tell the dermatologist if heat builds in one spot or persists between pulses. The tip position and skin should be checked before treating that area again.',
      },
      {
        question: 'Can I have Thermage around my eyes during a facial session?',
        answer: 'Eye treatment needs a separate assessment. Tell BOMÉ about eye disease or prior eye surgery. Treatment on the lids or within the orbital rim requires a dedicated tip and plastic eye shields. A standard facial pass excludes those sites.',
      },
      {
        question: 'Is Thermage suitable if I have cheek filler?',
        answer: 'Solta has not studied treatment over fillers. Bring the product name, injection date and location. The dermatologist may leave that area untreated or defer the session.',
      },
      {
        question: 'How does Thermage FLX differ from focused ultrasound?',
        answer: 'Thermage heats a volume of tissue under the tip. Ultherapy PRIME concentrates ultrasound near selected focal points and shows the tissue planes on screen. A broad patch of fine lines and a descending brow may therefore lead to different recommendations.',
      },
      {
        question: 'When can I judge the change in my skin?',
        answer: 'Wait for redness and puffiness to settle. Gradual changes can develop over several months. Use photographs with the same lighting and facial expression to decide whether any further treatment makes sense.',
      },
      {
        question: 'How should I time Thermage around a flight from Seoul?',
        answer: 'Allow time for a skin check before departure, especially after eye-area treatment. Discuss any other procedures on the same trip and leave a margin before formal photographs in case swelling persists.',
      },
    ],
  },
  {
    slug: 'alltite',
    name: 'Alltite',
    koreanName: '올타이트',
    manufacturer: 'Innoxus',
    category: 'Lifting & Contour',
    modality: 'Medical Device',
    image: '/images/devices/alltite.png',
    shortTagline: 'Contact Dielectric Heating',
    editorialHeadline: 'Alltite for Cheek and Lower-Face Firmness in Apgujeong, Seoul',
    lastReviewedAt: '2026-12-29',
    headlineSummary:
      'BOMÉ Dermatologic Clinic considers Alltite for patients who prefer a needle-free approach to fine creasing and lower-face softness. The examination includes skin recoil, barrier health and tolerance of heat.',
    sessionTime: '15–45 min (region-dependent)',
    downtime: 'Transient warmth or redness may occur.',
    anesthesia: 'Comfort measures depend on the application',
    recommendedCycle: 'Review response before repeating',
    directAnswer: {
      question: 'What is Alltite and how deep does it treat?',
      answer:
        'BOMÉ describes Alltite as a contact applicator that uses electromagnetic energy for dielectric heating. Heat spreads through a field of tissue beneath the handpiece, so one fixed depth cannot describe every application. At consultation, the dermatologist checks the equipment configuration, local labeling and tissue tolerance for the proposed area.',
      quickFacts: [
        { label: 'Contact', value: 'External dielectric handpiece' },
        { label: 'Coverage', value: 'Depends on the applicator footprint' },
        { label: 'Assessment', value: 'Cheek recoil and underlying volume' },
        { label: 'Early response', value: 'Possible warmth or redness' },
      ],
    },
    overview: [
      'A patient may first notice a soft fold along the jaw after weight loss. The dermatologist examines the cheek above it as well. Less support higher in the face can change the outline below, even where the skin still springs back readily.',
      'Fine creases can become more visible during a flare of dryness. Stinging with a familiar moisturizer, recent peeling or persistent redness may warrant a period of barrier care before reassessing the original concern.',
      'The area a patient wants treated may be smaller than the surface of the handpiece. At the edge of the jaw, the dermatologist checks how much skin the head would contact and whether the adjacent tissue belongs in the proposed field.',
    ],
    targetIndications: [
      { title: 'Cheek laxity', description: 'Compare recoil over the fuller and flatter parts of the cheek.' },
      { title: 'Lower-face softness', description: 'Identify the contribution of mobile skin to a softened jawline.' },
      { title: 'Fine creasing', description: 'Check for an irritated barrier before considering heat.' },
      { title: 'Needle-free care', description: 'Discuss whether a surface application fits the desired change.' },
    ],
    mechanismTitle: 'How a contact head distributes heat',
    mechanismSubtitle: 'Dielectric heating across the applicator footprint',
    mechanismDescription:
      'An alternating electromagnetic field sets charged particles in motion and changes the orientation of polar molecules in tissue. Some of that energy becomes heat. The handpiece design and the tissue beneath it influence the distribution of warmth. Surface sensation alone cannot measure the temperature at depth.',
    depthOrTipSpecs: [
      { label: 'Contact head', targetLayer: 'Skin interface', spec: 'Dielectric handpiece', purpose: 'Couple electromagnetic energy through intact skin.' },
      { label: 'Thermal field', targetLayer: 'Underlying tissue', spec: 'Distributed heating', purpose: 'Expose a region of tissue to heat.' },
      { label: 'Footprint', targetLayer: 'Selected facial regions', spec: 'Applicator-dependent coverage', purpose: 'Define the boundaries of each planned zone.' },
    ],
    advantages: [
      { title: 'Surface access', description: 'The contact head leaves no needle entry sites to care for.' },
      { title: 'Regional selection', description: 'A cheek can be considered separately from a more sensitive jaw margin.' },
      { title: 'Comfort feedback', description: 'Changes in warmth can prompt a pause to check contact and skin response.' },
    ],
    comparison: {
      title: 'How do Alltite and Thermage FLX differ?',
      subtitle: 'Both use contact heating. The applicators and delivery controls differ.',
      headers: ['Planning factor', 'Alltite', 'Thermage FLX'],
      rows: [
        ['Energy delivery', 'Dielectric heating', 'Monopolar RF current'],
        ['Contact surface', 'Configured dielectric head', 'Selected disposable treatment tip'],
        ['Planning information', 'Local labeling and handpiece specifications', 'Tip selection and AccuREP impedance feedback'],
        ['Eye-area questions', 'Verify permitted sites for the installed head', 'Dedicated eye tip and protective measures'],
      ],
      bottomLine: 'Ask which head can cover the proposed area safely. Treatment depth, settings and expected results cannot be transferred between systems.',
    },
    candidacy: {
      idealFor: [
        { title: 'Mild cheek looseness', detail: 'Recoil has changed while underlying volume remains adequate.' },
        { title: 'Persistent fine folds', detail: 'Shallow lines remain after dryness settles.' },
        { title: 'Comfortable heat perception', detail: 'The patient can identify and report a hot spot promptly.' },
        { title: 'Suitable contact area', detail: 'The intended zone permits even contact within local labeling.' },
      ],
      cautionOrDefer: [
        { title: 'Stinging or peeling', detail: 'Wait until the skin barrier recovers from irritation or a peel.' },
        { title: 'Reduced sensation', detail: 'Numb skin can make excessive heat difficult to recognize.' },
        { title: 'Implanted hardware', detail: 'Identify electronic devices and metal implants and review the applicable restrictions.' },
        { title: 'Uncertain configuration', detail: 'Defer if the head, permitted site or operating precautions cannot be confirmed.' },
      ],
    },
    timelineStages: [
      { phase: 'Before booking', title: 'Gather treatment dates', description: 'Include prior RF, ultrasound and resurfacing in the same area.' },
      { phase: 'At consultation', title: 'Recheck fine lines', description: 'Examine the skin without makeup and identify sensitive patches.' },
      { phase: 'After contact heating', title: 'Watch for persistent heat', description: 'Note whether warmth fades evenly across both cheeks.' },
      { phase: 'Follow-up', title: 'Compare the original fold', description: 'Reassess the relaxed jawline once temporary redness has resolved.' },
    ],
    protocolSteps: [
      { title: 'Define a visible goal', description: 'Select a crease or contour that can be compared at review.' },
      { title: 'Check equipment and labeling', description: 'Confirm that the available handpiece suits the proposed application.' },
      { title: 'Test the fit', description: 'Check contact along the cheek curve and mark areas to omit.' },
      { title: 'Monitor warmth', description: 'Pause for concentrated heat and inspect the skin before discharge.' },
    ],
    specialistNote: 'Dr. Kwon checks local labeling and prior energy exposure before recommending a plan.',
    synergySlugs: ['vectra-h2', 'emface'],
    postCare: [
      { title: 'Review combined care', guidance: 'Follow the precautions for any additional procedure performed at the visit.' },
      { title: 'Avoid further irritation', guidance: 'Ask before restarting exfoliation, retinoids or home heating devices.' },
      { title: 'Cover exposed areas', guidance: 'Follow the clinic’s sun-protection plan for the cheeks and jaw.' },
      { title: 'Check uneven redness', guidance: 'Contact BOMÉ promptly for persistent burning, blisters or increasing redness, swelling or pain.' },
    ],
    clinicalEvidence: {
      reviewedBy: 'Dr. Hyun-jung Kwon, M.D. & Dr. Soo-yi Choi, M.D.',
      safetySummary:
        'Brief warmth and redness can follow application. Excessive heating may injure the skin. Review sensation, implants and previous reactions to heat before proceeding.',
      limitationsNote:
        'A device description alone cannot establish a lifting depth, duration of benefit or superiority over monopolar RF. Confirm the installed equipment and local labeling at consultation.',
      sources: [
        { label: 'Alltite DLTD technology overview', publisher: 'Innoxus', context: 'Manufacturer description of dielectric heating and applicator design.' },
        { label: 'Preparing reactive skin for a procedure', publisher: 'BOMÉ Clinical Desk', context: 'Skin tolerance and reasons to postpone a procedure.' },
        { label: 'What changes the shape of the lower face?', publisher: 'BOMÉ Clinical Desk', context: 'How cheek support can affect the jawline.' },
      ],
    },
    faqs: [
      {
        question: 'Is there one fixed Alltite treatment depth?',
        answer: 'No single depth describes the thermal field. Ask the dermatologist to identify the contact head available at your visit and explain what its specifications support for your cheek or jawline.',
      },
      {
        question: 'How warm should Alltite feel?',
        answer: 'You may feel warmth under the applicator. A sharp sting or a small area that becomes progressively hotter is a reason to pause immediately. Stronger heat is an unreliable guide to benefit.',
      },
      {
        question: 'Can I have Alltite if my cheeks flush easily?',
        answer: 'Describe your triggers and how long the redness lasts. Persistent burning, a rash or sensitivity to ordinary skincare warrants assessment before adding heat. The dermatologist may first address the cause of the flushing.',
      },
      {
        question: 'Would Alltite or EMFACE better suit a change in my smile?',
        answer: 'Alltite heats tissue through contact. EMFACE also stimulates selected facial muscles. A change that appears only during movement needs an examination of facial function before either option is considered.',
      },
      {
        question: 'How soon after another heat treatment can I schedule Alltite?',
        answer: 'Timing depends on the previous device, area and recovery. Bring the treatment record if available. Persistent tenderness or altered sensation can justify a longer wait even when the surface looks normal.',
      },
      {
        question: 'Can I plan Alltite during a short stay in Seoul?',
        answer: 'Reserve time for an assessment before committing to treatment. Tell BOMÉ your departure date so the dermatologist can discuss a skin check and a way to arrange care if redness intensifies after travel.',
      },
    ],
  },
  {
    slug: 'emface',
    name: 'EMFACE',
    koreanName: '엠페이스',
    manufacturer: 'BTL Aesthetics',
    category: 'Lifting & Contour',
    modality: 'Medical Device',
    image: '/images/devices/emface.png',
    shortTagline: 'Synchronized RF and Facial Muscle Stimulation',
    editorialHeadline: 'EMFACE for Brow and Midface Assessment in Apgujeong, Seoul',
    lastReviewedAt: '2026-12-29',
    headlineSummary:
      'BOMÉ Dermatologic Clinic evaluates the brow and cheek at rest and in motion before considering EMFACE. How the two sides move can matter as much as the position seen in a single photograph.',
    sessionTime: '15–45 min (region-dependent)',
    downtime: 'Temporary warmth or muscle fatigue can occur.',
    anesthesia: 'Comfort measures depend on the application',
    recommendedCycle: 'Review response before repeating',
    directAnswer: {
      question: 'How does EMFACE work on the skin and facial muscles?',
      answer:
        'EMFACE pairs synchronized radiofrequency (RF) heating with high-intensity facial electromagnetic stimulation (HIFES). Pads on the forehead and cheeks warm the dermis and produce rhythmic contractions in selected facial elevator muscles. A dermatologist checks facial symmetry, skin firmness and implant history before deciding whether these applicators suit the patient.',
      quickFacts: [
        { label: 'Skin', value: 'Synchronized RF heating' },
        { label: 'Muscles', value: 'HIFES contractions' },
        { label: 'Application', value: 'Forehead and cheek pads' },
        { label: 'Sensation', value: 'Warmth and rhythmic pulling' },
      ],
    },
    clinicalIllustrations: {
      mechanismImage: '/images/treatments/emface-hifes.jpg',
      mechanismVideo: '/video/treatments/emface-hifes.mp4',
      mechanismAlt: 'EMFACE forehead and malar cheek applicators pairing synchronized dermal RF heating with HIFES upward facial elevator muscle recruitment.',
      mechanismCaption: 'Forehead and cheek pads pair synchronized RF dermal heating with HIFES contraction of selected facial elevator muscles.',
    },
    overview: [
      'Some people habitually raise their brows to keep their upper lids clear. The dermatologist asks them to relax the forehead before assessing brow height. Excess eyelid skin or a drooping lid may need a separate evaluation.',
      'A smile brings the cheek forward and upward. Comparing a gentle smile with a relaxed profile helps distinguish changes in muscle recruitment from a loss of projection that remains visible in both views.',
      'Recent injections can change the examination. Bring the dates and sites of botulinum toxin or filler treatments, especially if one brow now moves differently or the cheeks appear uneven in photographs.',
    ],
    targetIndications: [
      { title: 'Brow position', description: 'Compare resting height with movement during a gentle brow raise.' },
      { title: 'Midface contour', description: 'Review cheek projection and muscle recruitment during a smile.' },
      { title: 'Skin laxity', description: 'Examine firmness over the proposed pad sites.' },
      { title: 'Needle-free preference', description: 'Consider whether surface stimulation is acceptable and appropriate.' },
    ],
    mechanismTitle: 'Why the cheek moves beneath the pad',
    mechanismSubtitle: 'Two synchronized signals with different tissue targets',
    mechanismDescription:
      'RF generates heat as current passes through tissue. HIFES repeatedly activates selected muscles, including the frontalis in the forehead and muscles that draw the cheek upward. Contractions alternate with relaxation. The movement visible during a pulse shows recruitment at that moment and cannot predict a lasting change in resting contour.',
    depthOrTipSpecs: [
      { label: 'RF', targetLayer: 'Dermis', spec: 'Synchronized radiofrequency', purpose: 'Provide controlled heating beneath the pad.' },
      { label: 'HIFES', targetLayer: 'Facial muscles', spec: 'Electromagnetic stimulation', purpose: 'Elicit contractions within the selected field.' },
      { label: 'Forehead pad', targetLayer: 'Forehead', spec: 'Regional surface applicator', purpose: 'Align stimulation with the brow elevator region.' },
      { label: 'Cheek pads', targetLayer: 'Malar regions', spec: 'Paired surface applicators', purpose: 'Position each pad according to cheek anatomy.' },
    ],
    advantages: [
      { title: 'Two tissue targets', description: 'Skin firmness and muscle activity can be addressed during the same application.' },
      { title: 'Visible muscle response', description: 'The clinician can observe the direction of movement during stimulation.' },
      { title: 'Needle-free placement', description: 'Surface pads deliver both signals without piercing the skin.' },
    ],
    comparison: {
      title: 'EMFACE compared with Thermage FLX and Ultherapy PRIME',
      subtitle: 'Muscle recruitment distinguishes EMFACE from two approaches to tissue heating.',
      headers: ['Feature', 'EMFACE', 'Thermage FLX', 'Ultherapy PRIME'],
      rows: [
        ['Application', 'Regional pads', 'Contact RF tip', 'Imaging ultrasound transducer'],
        ['Intended response', 'Muscle contractions and dermal warmth', 'Volumetric heating', 'Discrete thermal points'],
        ['Examination priority', 'Movement and symmetry', 'Fine lines and recoil', 'Laxity and tissue depth'],
        ['During treatment', 'Rhythmic pulling', 'Heat and cooling', 'Brief focused pulses'],
      ],
      bottomLine: 'When movement shapes the concern, examine recruitment first. A persistent fold at rest may warrant an assessment of skin or deeper support.',
    },
    candidacy: {
      idealFor: [
        { title: 'Brow movement concerns', detail: 'A stable brow pattern can be assessed with the forehead relaxed and active.' },
        { title: 'Changing cheek definition', detail: 'The midface contour varies with expression.' },
        { title: 'Mild loss of firmness', detail: 'Skin laxity accompanies a question about muscle tone.' },
        { title: 'Comfort with stimulation', detail: 'Involuntary contractions are acceptable during a needle-free session.' },
      ],
      cautionOrDefer: [
        { title: 'Electronic or metal implants', detail: 'Disclose all implants. Manufacturer restrictions can rule out treatment.' },
        { title: 'New facial weakness', detail: 'Sudden facial drooping requires emergency medical assessment.' },
        { title: 'Unsuitable pad sites', detail: 'Avoid application over scar tissue, hair or inflamed skin.' },
        { title: 'Recent changes in movement', detail: 'Review injections and facial surgery before interpreting asymmetry.' },
      ],
    },
    timelineStages: [
      { phase: 'Baseline', title: 'Record expressions', description: 'Compare a relaxed face, brow raise and gentle smile.' },
      { phase: 'During stimulation', title: 'Observe recruitment', description: 'The forehead and cheeks move in repeated cycles.' },
      { phase: 'After pad removal', title: 'Check for irritation', description: 'Temporary muscle fatigue may accompany residual warmth.' },
      { phase: 'Review visit', title: 'Repeat the same expressions', description: 'Assess resting contour separately from changes visible only during movement.' },
    ],
    protocolSteps: [
      { title: 'Screen for exclusions', description: 'Review implant history, prior procedures and any change in facial function.' },
      { title: 'Prepare pad sites', description: 'Examine clean skin and choose positions that allow full surface contact.' },
      { title: 'Check both sides', description: 'Observe cheek and brow movement and ask about heat, pulling and discomfort.' },
      { title: 'Inspect the contact areas', description: 'Remove the pads, check the skin and document the response by side.' },
    ],
    specialistNote: 'Dr. Kwon assesses symmetry and screens for implants before pad placement.',
    synergySlugs: ['vectra-h2', 'thermage-flx'],
    postCare: [
      { title: 'Check the pad outlines', guidance: 'Follow the instructions for the treated sites and any additional care that day.' },
      { title: 'Avoid friction', guidance: 'Cleanse gently and ask when exfoliating products can resume.' },
      { title: 'Protect exposed skin', guidance: 'Use the advised sun protection on the forehead and cheeks.' },
      { title: 'Distinguish fatigue from weakness', guidance: 'Call for worsening heat, redness, swelling or pain. Seek emergency care for sudden facial weakness.' },
    ],
    clinicalEvidence: {
      reviewedBy: 'Dr. Hyun-jung Kwon, M.D. & Dr. Soo-yi Choi, M.D.',
      safetySummary:
        'Warmth and muscle fatigue may be temporary. Blistering, crusting and burns are possible. Electronic and metal implant restrictions require screening before pad placement.',
      limitationsNote:
        'Pilot studies of muscle changes cannot predict the amount or duration of visible lifting in an individual. EMFACE cannot replace missing facial volume.',
      sources: [
        { label: 'EMFACE applicators and safety information', publisher: 'BTL Aesthetics', context: 'Synchronized treatment, implant restrictions and skin reactions.' },
        { label: 'Pilot study of synchronized RF and HIFES, PMID 40503101', publisher: 'PubMed', context: 'Ultrasound assessment of facial muscles after combined stimulation.' },
        { label: 'What changes the shape of the lower face?', publisher: 'BOMÉ Clinical Desk', context: 'Clinical examination at rest and in motion.' },
      ],
    },
    faqs: [
      {
        question: 'Does EMFACE hurt when the muscles contract?',
        answer: 'You may feel rhythmic pulling, warmth and a brief involuntary smile. Report painful contractions, stinging or a hot pad immediately so the clinician can pause and check placement.',
      },
      {
        question: 'Can I have EMFACE with dental work or an implanted device?',
        answer: 'Tell the clinic exactly what is implanted and where. Bring implant records if available. BTL lists restrictions for electronic and metal implants. Eligibility must be resolved before stimulation begins.',
      },
      {
        question: 'Will EMFACE make my two brows perfectly even?',
        answer: 'A difference in brow height can reflect bone shape, eyelid position or habitual expression. The response on each side may differ. Perfect symmetry is an unrealistic treatment goal.',
      },
      {
        question: 'How does EMFACE differ from botulinum toxin?',
        answer: 'EMFACE stimulates contractions during treatment. Botulinum toxin temporarily reduces activity in injected muscles. Tell the dermatologist which areas were injected and when so that the two goals can be considered together.',
      },
      {
        question: 'When should I decide whether to book another EMFACE visit?',
        answer: 'Agree on a review point after the first assessment. Once fatigue resolves, compare the same expressions and check for skin irritation. The response and the treatment goal guide further scheduling.',
      },
      {
        question: 'Can I fit EMFACE into a brief trip to Seoul?',
        answer: 'Share your itinerary and implant history before the visit. Ask how follow-up would work after you leave. A single appointment may offer too little time to judge a change in resting contour.',
      },
    ],
  },
  {
    slug: 'ole-wave',
    name: 'Ole Wave',
    koreanName: '올레웨이브',
    manufacturer: 'Acoustic Shockwave System',
    category: 'Lifting & Contour',
    modality: 'Medical Device',
    image: '/images/devices/ole-wave.png',
    shortTagline: 'External Acoustic Shock Waves',
    editorialHeadline: 'Ole Wave and Nonthermal Lower-Face Care in Apgujeong, Seoul',
    lastReviewedAt: '2026-12-29',
    headlineSummary:
      'At BOMÉ Dermatologic Clinic, patients concerned about heat exposure can discuss Ole Wave for selected lower-face contours. Local tenderness and the reason for the change in jawline shape guide that discussion.',
    sessionTime: '15–45 min (region-dependent)',
    downtime: 'Discuss local sensitivity and expected recovery before proceeding.',
    anesthesia: 'Comfort measures depend on the application',
    recommendedCycle: 'Review response before repeating',
    directAnswer: {
      question: 'What is Ole Wave and is it a form of HIFU?',
      answer:
        'BOMÉ describes Ole Wave as an external acoustic shockwave system. A contact head transmits mechanical pressure waves into soft tissue. High-intensity focused ultrasound (HIFU) creates localized thermal effects for lifting. Before recommending Ole Wave, the dermatologist reviews regional anatomy, the installed applicator, local labeling and evidence for the proposed use.',
      quickFacts: [
        { label: 'Energy', value: 'Mechanical pressure waves' },
        { label: 'Interface', value: 'External acoustic head' },
        { label: 'Coverage', value: 'Anatomy and applicator dependent' },
        { label: 'Before treatment', value: 'Review sensitivity and recovery' },
      ],
    },
    overview: [
      'Tilting the head down can make the fold below the corner of the mouth look deeper. A neutral profile and a front view help show whether loose skin, underlying fullness or the shape of the jaw accounts for the fold.',
      'A previous reaction to heat deserves a closer look. A short flush after an RF session and persistent pain following a procedure have different implications. Ongoing symptoms need assessment even when the next proposed treatment uses no intentional heating.',
      'For someone considering several procedures in Seoul, the practical question is which concern remains after the first treatment settles. A separate review can spare a tender area further contact and make it easier to interpret any new symptoms.',
    ],
    targetIndications: [
      { title: 'Lower-face contour', description: 'Examine the contribution of skin and deeper soft tissue.' },
      { title: 'Jawline laxity', description: 'Assess severity and whether a surface approach is reasonable.' },
      { title: 'Heat sensitivity', description: 'Discuss a nonthermal option and the reason heat is a concern.' },
      { title: 'Combined care', description: 'Check the timing of acoustic treatment around other procedures.' },
    ],
    mechanismTitle: 'How an acoustic pulse enters soft tissue',
    mechanismSubtitle: 'Mechanical pressure at the contact surface',
    mechanismDescription:
      'The acoustic head couples a brief pressure disturbance into tissue through the skin. The shape of the applicator and its contact with the facial contour influence where that pressure travels. A description of wave propagation alone cannot establish a specific depth of action or the amount of visible lift.',
    depthOrTipSpecs: [
      { label: 'Acoustic head', targetLayer: 'Skin interface', spec: 'External contact delivery', purpose: 'Transfer mechanical energy through the contact field.' },
      { label: 'Acoustic field', targetLayer: 'Facial soft tissue', spec: 'Mechanical pressure waves', purpose: 'Distribute pulses according to the applicator design.' },
      { label: 'Regional map', targetLayer: 'Lower face', spec: 'Anatomy-dependent coverage', purpose: 'Exclude unsuitable areas identified on examination.' },
    ],
    advantages: [
      { title: 'Nonthermal approach', description: 'The intended effect uses mechanical energy without deliberate tissue heating.' },
      { title: 'External application', description: 'The handpiece transmits pressure without puncturing the skin.' },
      { title: 'Localized planning', description: 'The examination can narrow the proposed field to regions that tolerate contact.' },
    ],
    comparison: {
      title: 'Ole Wave, focused ultrasound and contact heating',
      subtitle: 'The term acoustic describes more than one way to deliver energy.',
      headers: ['Clinical feature', 'Ole Wave', 'Ultherapy PRIME', 'Alltite'],
      rows: [
        ['Energy source', 'Acoustic shock waves', 'Microfocused ultrasound', 'Electromagnetic field'],
        ['Intended tissue effect', 'Mechanical pressure', 'Localized thermal points', 'Distributed dielectric heating'],
        ['Coverage guide', 'Acoustic head specifications', 'DeepSEE tissue imaging', 'Dielectric head footprint'],
        ['Question before treatment', 'Does the area tolerate pressure?', 'Is there a suitable focal plane?', 'Can the skin tolerate heat?'],
      ],
      bottomLine: 'A preference to avoid heat can inform the choice. It does not establish that shock waves will produce a result comparable to ultrasound lifting.',
    },
    candidacy: {
      idealFor: [
        { title: 'A defined jawline concern', detail: 'A small change in contour can be assessed in standardized views.' },
        { title: 'Comfortable skin contact', detail: 'Light examination of the selected area causes no unexplained tenderness.' },
        { title: 'Preference to avoid heat', detail: 'The patient understands the limits of evidence for facial shock waves.' },
        { title: 'Flexible scheduling', detail: 'Other procedures can wait until local sensitivity has been reassessed.' },
      ],
      cautionOrDefer: [
        { title: 'Unexplained swelling or pain', detail: 'Investigate a new lump, painful jaw or asymmetric swelling before acoustic care.' },
        { title: 'Bleeding tendency', detail: 'Review bleeding disorders and blood-thinning medication with the physician.' },
        { title: 'Recently treated tissue', detail: 'Allow bruises, wounds and tenderness from prior care to resolve.' },
        { title: 'Unconfirmed application', detail: 'Defer if local labeling or documented equipment specifications do not support the plan.' },
      ],
    },
    timelineStages: [
      { phase: 'Consultation', title: 'Locate the concern', description: 'Identify the contour in a neutral position and review prior photographs.' },
      { phase: 'Before application', title: 'Discuss sensitivity', description: 'Agree on the expected local response and a signal to pause.' },
      { phase: 'After the visit', title: 'Watch the contact field', description: 'Check for tenderness, redness or bruising where the head rested.' },
      { phase: 'After recovery', title: 'Revisit the goal', description: 'Compare the same profile before deciding whether another visit has value.' },
    ],
    protocolSteps: [
      { title: 'Verify the configuration', description: 'Review the installed acoustic head, local labeling and documented use at consultation.' },
      { title: 'Examine soft tissue', description: 'Map sensitive sites and mark regions to exclude from contact.' },
      { title: 'Check pressure tolerance', description: 'Ask about discomfort during delivery and stop for sharp or radiating pain.' },
      { title: 'Document the field', description: 'Record the sites treated and explain when to seek review before any further procedure.' },
    ],
    specialistNote: 'Dr. Kwon reviews tenderness, previous procedures and regional anatomy before recommending an acoustic application.',
    synergySlugs: ['vectra-h2', 'emface'],
    postCare: [
      { title: 'Avoid added pressure', guidance: 'Leave tender areas free of firm massage and follow any combined procedure instructions.' },
      { title: 'Keep skincare gentle', guidance: 'Check when scrubs or active skincare can be resumed over the contact field.' },
      { title: 'Plan outdoor care', guidance: 'Use the clinic’s recommended sun protection on exposed lower-face skin.' },
      { title: 'Monitor bruising', guidance: 'Seek prompt review for spreading bruises, increasing pain, redness or swelling.' },
    ],
    clinicalEvidence: {
      reviewedBy: 'Dr. Hyun-jung Kwon, M.D. & Dr. Soo-yi Choi, M.D.',
      safetySummary:
        'Local sensitivity, redness or bruising can occur with shock waves. Discuss bleeding risk, recent procedures and expected recovery before proceeding. The precautions depend on the installed applicator.',
      limitationsNote:
        'General shockwave guidance does not establish facial lifting efficacy. Confirm the equipment configuration, local labeling and evidence for the specific lower-face application at consultation.',
      sources: [
        { label: 'Ole-Wave product description', publisher: 'Curemec', context: 'External shockwave technology and handpiece description.' },
        { label: 'Guidelines for extracorporeal shock wave therapy', publisher: 'International Society for Medical Shockwave Treatment', context: 'General precautions and adverse effects across applications.' },
        { label: 'What changes the shape of the lower face?', publisher: 'BOMÉ Clinical Desk', context: 'Jaw anatomy, skin mobility and prior treatment history.' },
      ],
    },
    faqs: [
      {
        question: 'How does Ole Wave differ from focused ultrasound lifting?',
        answer: 'Both use acoustic energy. Ole Wave delivers mechanical shocks through an external head. Ultherapy PRIME concentrates ultrasound to produce tiny heated zones at selected depths. The expected tissue effects and supporting evidence differ.',
      },
      {
        question: 'Does a nonthermal treatment still hurt?',
        answer: 'Pressure pulses may feel like repeated taps. Tender tissue can be uncomfortable even without heat. Tell the clinician if discomfort builds, travels beyond the contact area or continues after a pause.',
      },
      {
        question: 'Can I have Ole Wave if I bruise easily?',
        answer: 'Discuss unexplained bruising, bleeding conditions and medication before scheduling. The dermatologist may defer treatment. Keep taking prescribed medication unless the prescribing clinician advises a change.',
      },
      {
        question: 'Will shock waves remove a heavy jowl?',
        answer: 'A heavy jowl may reflect displaced soft tissue or substantial excess skin. The evidence for an acoustic application cannot support a promise of tissue removal or a particular change in jawline shape.',
      },
      {
        question: 'Can I combine Ole Wave with another facial procedure on the same day?',
        answer: 'Share the exact areas and sequence proposed. If the first procedure leaves tenderness or swelling, it may be difficult to assess pressure tolerance. A separate visit may be appropriate.',
      },
      {
        question: 'What should I plan before leaving Seoul?',
        answer: 'Discuss local sensitivity and possible bruising before booking travel or photographs. Arrange a way to reach the clinic after departure and seek a local examination if pain or swelling increases.',
      },
    ],
  },
  {
    slug: 'coolsoniq',
    name: 'CoolSoniq',
    koreanName: '쿨소닉',
    manufacturer: 'ASTERASYS',
    category: 'Lifting & Contour',
    modality: 'Medical Device',
    image: '/images/devices/coolsoniq.png',
    shortTagline: 'Cooled Pen HIFU for Narrow Contours',
    editorialHeadline: 'CoolSoniq Pen HIFU for Selected Cheek Contours in Apgujeong, Seoul',
    lastReviewedAt: '2026-12-29',
    headlineSummary:
      'At BOMÉ Dermatologic Clinic, a small pocket of lower-cheek laxity may warrant a more limited treatment map. CoolSoniq offers a round contact tip for curved areas where a larger handpiece is difficult to seat.',
    sessionTime: 'Confirmed after assessment and treatment-area mapping',
    downtime: 'Temporary redness, tenderness or swelling may occur.',
    anesthesia: 'Discuss comfort measures before treatment',
    recommendedCycle: 'Review response and recovery before repeating',
    directAnswer: {
      question: 'What is CoolSoniq and when might a dermatologist choose the pen tip?',
      answer:
        'CoolSoniq delivers high-intensity focused ultrasound (HIFU) through a small round pen tip with Active Contact Cooling (ACC). BOMÉ considers it for selected narrow cheek contours, including tissue above the nasolabial folds. The dermatologist checks tissue thickness and contact before treatment. Cooling can improve comfort, although deeper pulses may still be felt.',
      quickFacts: [
        { label: 'Applicator', value: 'Round pen-type HIFU tip' },
        { label: 'Cooling', value: 'ACC at the skin contact surface' },
        { label: 'Assessment area', value: 'Isolated lower-cheek pockets' },
        { label: 'Broader mapping', value: 'Ultherapy PRIME with live imaging' },
      ],
    },
    overview: [
      'The nasolabial fold runs from the side of the nose toward the mouth. A ridge above it can make the crease look deeper in side lighting. The dermatologist examines the tissue forming that ridge as well as the line itself.',
      'Cheek fullness helps support the midface. When a fold becomes prominent after weight loss, further treatment of a thin cheek may be undesirable. The dermatologist checks projection from an oblique view before deciding whether to leave an area alone.',
      'On a steep curve, one edge of a broad handpiece may lift away from the skin. A smaller footprint can help with contact. The separate question is whether the tissue beneath that point can safely accommodate a focus at the proposed depth.',
    ],
    targetIndications: [
      { title: 'Isolated lower-cheek pockets', description: 'Locate a small area of lax tissue within an otherwise stable contour.' },
      { title: 'Tissue above the smile line', description: 'Examine the ridge above the nasolabial fold for a suitable target.' },
      { title: 'Narrow cheek curves', description: 'Check where a wider contact surface loses its fit.' },
      { title: 'Uneven cheek contours', description: 'Map each side separately when the position of the pocket differs.' },
    ],
    mechanismTitle: 'What the cooled pen tip controls',
    mechanismSubtitle: 'Skin contact at the surface and ultrasound concentration below',
    mechanismDescription:
      'The pen transmits ultrasound through a coupled contact surface. Acoustic energy converges at a selected focal plane, where absorption produces localized heating. ACC draws heat away from the skin in contact with the tip. The cooled surface and the deeper focus can feel different, so a cool sensation cannot confirm safe placement.',
    depthOrTipSpecs: [
      { label: 'ACC pen tip', targetLayer: 'Selected focal plane', spec: 'Small round HIFU tip', purpose: 'Place focused ultrasound within a mapped pocket.' },
      { label: 'Contact cooling', targetLayer: 'Skin surface', spec: 'Active cooling at the interface', purpose: 'Limit warmth where the pen meets the skin.' },
      { label: 'Focal selection', targetLayer: 'Suitable cheek tissue', spec: 'Configuration-dependent depth', purpose: 'Match the planned focus to available tissue thickness.' },
    ],
    advantages: [
      { title: 'Contact on curves', description: 'A round tip can sit within a narrow change in cheek contour.' },
      { title: 'Limited coverage', description: 'The treatment map can leave adjacent areas of supporting cheek volume untouched.' },
      { title: 'Surface comfort', description: 'Contact cooling can reduce warmth during ultrasound delivery.' },
    ],
    comparison: {
      title: 'CoolSoniq or Ultherapy PRIME for the cheek?',
      subtitle: 'Handpiece fit and live tissue visualization answer different clinical questions.',
      headers: ['Planning question', 'CoolSoniq', 'Ultherapy PRIME'],
      rows: [
        ['What guides placement?', 'Round tip fit and a localized map', 'Live DeepSEE tissue views'],
        ['Where does BOMÉ consider it?', 'Selected narrow contours', 'Broad imaging-guided passes'],
        ['What determines depth?', 'Available pen configuration and anatomy', 'Imaged tissue and 1.5, 3.0 or 4.5 mm transducer'],
        ['What may be felt?', 'Cool contact with a deeper pulse', 'Brief heat, tingling or deep ache'],
      ],
      bottomLine: 'A small tip can solve a contact problem. If the important question is where a tissue plane lies, live ultrasound imaging may be more useful.',
    },
    candidacy: {
      idealFor: [
        { title: 'A discrete cheek pocket', detail: 'The concern occupies a small, clearly identifiable region.' },
        { title: 'Adequate tissue thickness', detail: 'The planned focal plane fits the anatomy of that region.' },
        { title: 'Complex surface curvature', detail: 'The round pen makes consistent contact along the proposed path.' },
        { title: 'A limited goal', detail: 'The patient seeks a subtle contour change while retaining a natural smile fold.' },
      ],
      cautionOrDefer: [
        { title: 'Thin or hollow cheeks', detail: 'Consider leaving tissue untreated where remaining volume supports projection.' },
        { title: 'Uncertain focal plane', detail: 'Reassess with imaging or omit the area if a safe target is unclear.' },
        { title: 'Altered sensation', detail: 'Review numbness, previous nerve symptoms and recent facial surgery.' },
        { title: 'Irritated contact site', detail: 'Defer over infection, open skin or unresolved tenderness from another procedure.' },
      ],
    },
    timelineStages: [
      { phase: 'Assessment', title: 'Locate the cheek ridge', description: 'Compare relaxed and smiling views from the same angle.' },
      { phase: 'Treatment day', title: 'Check pen contact', description: 'Expect a cool surface sensation with possible brief deeper discomfort.' },
      { phase: 'Early recovery', title: 'Allow puffiness to recede', description: 'Small changes in swelling can temporarily alter the smile line.' },
      { phase: 'Later review', title: 'Compare cheek projection', description: 'Review the mapped pocket and surrounding volume before considering another session.' },
    ],
    protocolSteps: [
      { title: 'Review prior work', description: 'Identify fillers, threads and previous ultrasound treatment along the fold.' },
      { title: 'Outline each pocket', description: 'Check anatomy, permitted treatment sites and available focal settings.' },
      { title: 'Confirm coupling and cooling', description: 'Recheck the pen’s fit as the curve changes and pause for unexpected pain.' },
      { title: 'Record the treated sites', description: 'Document coverage on each side and check sensation before departure.' },
    ],
    specialistNote: 'Dr. Kwon uses Ultherapy PRIME for broad, imaging-guided passes and considers CoolSoniq for small contours that are difficult to approach with a larger handpiece.',
    synergySlugs: ['ultherapy-prime', 'vectra-h2'],
    postCare: [
      { title: 'Leave tender pockets alone', guidance: 'Avoid repeated pressing or firm massage while the cheek is sore.' },
      { title: 'Resume skincare gradually', guidance: 'Ask when to restart exfoliation, especially after combined procedures.' },
      { title: 'Protect curved areas', guidance: 'Apply recommended sun protection across the cheek and beside the nose.' },
      { title: 'Report changes in sensation', guidance: 'Seek prompt assessment for new numbness, weakness, blistering or worsening redness, swelling or pain.' },
    ],
    clinicalEvidence: {
      reviewedBy: 'Dr. Hyun-jung Kwon, M.D. & Dr. Soo-yi Choi, M.D.',
      safetySummary:
        'Redness, tenderness and swelling may follow CoolSoniq. Burns and sensory changes have been reported with focused ultrasound. Surface cooling cannot eliminate deeper tissue risks.',
      limitationsNote:
        'The cheek examples describe BOMÉ’s assessment approach. Verify the device configuration and local indications at consultation. Evidence from other ultrasound systems cannot establish CoolSoniq outcomes.',
      sources: [
        { label: 'CoolSoniq pen applicator and ACC technology', publisher: 'ASTERASYS', context: 'Contact cooling and handpiece design for curved surfaces.' },
        { label: 'How imaging guides focused ultrasound', publisher: 'BOMÉ Clinical Desk', context: 'Anatomy and focal depth in imaging-guided ultrasound planning.' },
        { label: 'Systematic review of microfocused ultrasound for facial tightening, PMID 36674277', publisher: 'PubMed', context: 'General ultrasound adverse effects across studies of other devices.' },
      ],
    },
    faqs: [
      {
        question: 'Does CoolSoniq cooling eliminate discomfort?',
        answer: 'Contact cooling may make the skin feel more comfortable. A deeper pulse can still sting or ache depending on the site and settings. Report sharp or lingering pain immediately.',
      },
      {
        question: 'Will treating above the nasolabial fold erase my smile line?',
        answer: 'A natural smile creates a fold even in firm skin. The dermatologist evaluates a small pocket above the crease and may advise leaving it alone if cheek support or facial movement explains the line.',
      },
      {
        question: 'Could a small HIFU tip still affect a thin cheek?',
        answer: 'Yes. Tip width describes the contact area. The ultrasound focus can still reach tissue that contributes to cheek volume. Tell the dermatologist about recent weight loss or hollowing before deciding on treatment.',
      },
      {
        question: 'Can CoolSoniq replace a full Ultherapy PRIME session?',
        answer: 'The two plans cover different needs at BOMÉ. CoolSoniq can suit an isolated curve. Ultherapy PRIME provides live tissue imaging for broader passes. Some patients may have no suitable target for either device.',
      },
      {
        question: 'When can I compare both cheeks after treatment?',
        answer: 'Wait for tenderness and swelling to resolve before comparing the two sides. Repeat photographs with the same expression at the agreed review. Avoid booking another pass solely because one side looks fuller on the first day.',
      },
      {
        question: 'How much time should I leave before travel or photographs?',
        answer: 'The treated area may be small, yet swelling near a smile line can be visible. Discuss departure and event dates before mapping. Allow time for a local review if pain or altered sensation persists.',
      },
    ],
  },
  {
    slug: 'exion',
    name: 'BTL EXION',
    koreanName: '엑시온',
    manufacturer: 'BTL Aesthetics',
    category: 'Lifting & Contour',
    modality: 'Medical Device',
    image: '/images/devices/exion.png',
    shortTagline: 'Fractional RF or Non-Invasive RF and Ultrasound',
    editorialHeadline: 'BTL EXION for Enlarged Pores, Acne Scars and Mild Laxity in Apgujeong, Seoul',
    lastReviewedAt: '2026-12-29',
    headlineSummary:
      'At BOMÉ Dermatologic Clinic, an EXION consultation starts with the texture of the cheek. Enlarged pores accompanied by mild laxity, oily pores and depressed acne scars can each lead to a different treatment plan.',
    sessionTime: 'Confirmed after assessment and treatment-area mapping',
    downtime: 'Fractional RF can cause micro-crusting for roughly 7–14 days. Recovery varies with settings and area.',
    anesthesia: 'Local comfort measures selected after assessment',
    recommendedCycle: 'Review response and recovery before repeating',
    directAnswer: {
      question: 'Does every BTL EXION treatment involve microneedling?',
      answer:
        'BTL EXION offers two distinct approaches at BOMÉ. Fractional RF uses gold-coated microneedles to deliver monopolar radiofrequency into tissue. A separate non-invasive applicator combines RF and targeted ultrasound through intact skin. The dermatologist considers pore appearance, acne scars, skin thickness and lower-face laxity when deciding which approach may be appropriate.',
      quickFacts: [
        { label: 'Fractional option', value: 'AI-controlled monopolar RF microneedling' },
        { label: 'Extended mode', value: 'Optional extension of the thermal effect' },
        { label: 'Surface option', value: 'RF with targeted ultrasound' },
        { label: 'Fractional recovery', value: 'Possible micro-crusting for roughly 7–14 days' },
      ],
    },
    overview: [
      'Pores can appear prominent when oil collects at the opening or when the skin around the opening loses support. The dermatologist asks how the appearance changes through the day and examines the surrounding cheek for fine folds and reduced recoil.',
      'Side lighting can reveal shallow depressions left by acne. Narrow pits, broader indentations and scars tethered to deeper tissue can sit side by side. A plan for diffuse texture may leave an individual deep scar largely unchanged.',
      'The cheek near the nose can differ in thickness from the tissue over the cheekbone. Before selecting a handpiece, the dermatologist considers where facial fat supports projection and how much visible recovery the patient can accommodate.',
    ],
    targetIndications: [
      { title: 'Enlarged pores with laxity', description: 'Check whether reduced skin support accompanies prominent pore openings.' },
      { title: 'Depressed acne scars', description: 'Examine scar shape, depth and tethering after active inflammation settles.' },
      { title: 'Mild lower-face laxity', description: 'Map areas of reduced recoil against skin thickness and fat distribution.' },
      { title: 'Preference to avoid needles', description: 'Assess whether surface RF and targeted ultrasound suit the clinical goal.' },
    ],
    mechanismTitle: 'How EXION separates needle depth from thermal reach',
    mechanismSubtitle: 'Fractional monopolar RF, optional extended mode and a separate surface applicator',
    mechanismDescription:
      'EXION Fractional RF uses AI-controlled energy delivery through an array of gold-coated needles. Tissue resistance produces small heated zones around the needles. Extended mode can carry the thermal effect beyond the insertion depth for selected tightening targets. With the non-invasive handpiece, RF and targeted ultrasound deliver energy across the surface without creating needle channels.',
    depthOrTipSpecs: [
      { label: 'EXION Fractional RF', targetLayer: 'Dermis', spec: 'Gold-coated microneedles', purpose: 'Adjust needle depth and monopolar RF energy by region.' },
      { label: 'Extended mode', targetLayer: 'Selected deeper thermal targets', spec: 'Optional thermal extension', purpose: 'Extend heating beyond needle depth where anatomy permits.' },
      { label: 'Non-invasive handpiece', targetLayer: 'Cutaneous and subcutaneous targets', spec: 'RF and targeted ultrasound', purpose: 'Offer a surface option when microneedling is unsuitable.' },
    ],
    advantages: [
      { title: 'Regional adjustment', description: 'The clinician can vary depth and energy between a scarred cheek and thinner adjacent skin.' },
      { title: 'Selective thermal extension', description: 'Extended mode can be omitted where deeper heating would be undesirable.' },
      { title: 'A separate surface option', description: 'Patients who wish to avoid needle entry can discuss a different approach on the same platform.' },
    ],
    comparison: {
      title: 'Which EXION handpiece, and when to consider Thermage FLX?',
      subtitle: 'Confirm the handpiece before comparing recovery or setting a travel date.',
      headers: ['Clinical feature', 'EXION Fractional RF', 'EXION non-invasive', 'Thermage FLX'],
      rows: [
        ['Skin contact', 'Gold-coated needles', 'Surface handpiece', 'Cooled contact tip'],
        ['Energy delivery', 'Fractional monopolar RF', 'RF and targeted ultrasound', 'Volumetric monopolar RF'],
        ['Reason to consider', 'Selected scars or pores with mild laxity', 'Appropriate targets when needles are unsuitable', 'Diffuse creasing and reduced firmness'],
        ['Recovery consideration', 'Possible 7–14 days of micro-crusting', 'Skin response to surface heating', 'Temporary redness, swelling or tenderness'],
      ],
      bottomLine: 'Fractional treatment creates needle channels and requires a healing plan. A surface option has different tissue effects and cannot promise the same change in scar texture.',
    },
    candidacy: {
      idealFor: [
        { title: 'Pore enlargement with mild laxity', detail: 'Visible pores coincide with a change in lower-cheek firmness.' },
        { title: 'Stable acne scarring', detail: 'The scar pattern and surrounding skin can be assessed without an active flare.' },
        { title: 'Suitable tissue thickness', detail: 'Regional anatomy allows a conservative depth and energy plan.' },
        { title: 'Time for healing', detail: 'The patient can follow wound care and attend review if fractional RF is selected.' },
      ],
      cautionOrDefer: [
        { title: 'Thin skin or little underlying fat', detail: 'Avoid unnecessary deep heating and reassess whether fractional treatment is suitable.' },
        { title: 'Predominantly oily pores', detail: 'Assess sebum production and active acne before choosing a tightening procedure.' },
        { title: 'Infection or impaired healing', detail: 'Review open lesions, cold sores, scarring history and conditions that delay repair.' },
        { title: 'Implants or bleeding risk', detail: 'Check RF restrictions, implanted devices and medication relevant to needling.' },
      ],
    },
    timelineStages: [
      { phase: 'Baseline', title: 'Photograph texture', description: 'Use consistent light to distinguish pore openings from depressed scars.' },
      { phase: 'Treatment day', title: 'Identify the handpiece', description: 'Confirm the expected skin response and aftercare for the selected application.' },
      { phase: 'Days 1–14', title: 'Monitor fractional healing', description: 'Tiny crusts can remain for roughly 7–14 days. The course varies by region and settings.' },
      { phase: 'After healing', title: 'Review texture and firmness separately', description: 'Compare scar contours, pore visibility and lower-face recoil before repeating treatment.' },
    ],
    protocolSteps: [
      { title: 'Characterize the concern', description: 'Review oiliness, active acne, prior scar procedures and pigment changes after injury.' },
      { title: 'Map tissue thickness', description: 'Identify thin skin and areas where underlying fat contributes to facial shape.' },
      { title: 'Choose the delivery method', description: 'Agree on comfort measures. For fractional care, confirm a new sterile needle cartridge and regional settings.' },
      { title: 'Document the application', description: 'Record the handpiece, treatment areas and any use of extended mode, then review the healing plan.' },
    ],
    specialistNote: 'In Dr. Kwon’s small clinical series, patients with enlarged pores and mild laxity reported the highest satisfaction. Thin skin and predominantly oil-related pores required a different assessment.',
    synergySlugs: ['thermage-flx', 'ultherapy-prime', 'ldm-med'],
    postCare: [
      { title: 'Protect the healing surface', guidance: 'Follow the handpiece-specific cleansing instructions. Allow pinpoint crusts to shed on their own.' },
      { title: 'Check product timing', guidance: 'Ask when makeup, retinoids, acids and other active products can resume after needling.' },
      { title: 'Limit sun exposure', guidance: 'Use shade and follow the clinic’s guidance on when to apply sunscreen to healing skin.' },
      { title: 'Recognize complications', guidance: 'Seek prompt medical review for increasing redness, swelling, pain, drainage, blisters, numbness or a new indentation.' },
    ],
    clinicalEvidence: {
      reviewedBy: 'Dr. Hyun-jung Kwon, M.D. & Dr. Soo-yi Choi, M.D.',
      safetySummary:
        'Fractional RF may cause redness, swelling, pinpoint crusts, infection or pigment changes. The FDA has received reports of burns, scarring, fat loss, disfigurement and nerve damage with certain uses of RF microneedling. Surface treatment also requires thermal precautions.',
      limitationsNote:
        'Dr. Kwon’s small series describes patient satisfaction at BOMÉ. It cannot predict individual results or establish comparative efficacy. The FDA safety communication concerns a device class and provides no EXION-specific risk rate.',
      sources: [
        { label: 'EXION platform and applicator information', publisher: 'BTL Aesthetics', context: 'Fractional RF and separate surface treatment options.' },
        { label: 'Potential Risks with Certain Uses of Radiofrequency (RF) Microneedling', publisher: 'U.S. FDA', context: 'Safety communication on reported serious complications of RF microneedling.' },
        { label: 'Microneedling Devices', publisher: 'U.S. FDA', context: 'Patient selection, single-use needle cartridges and post-procedure skin care.' },
      ],
    },
    faqs: [
      {
        question: 'How uncomfortable is EXION Fractional RF compared with the surface handpiece?',
        answer: 'Fractional RF can feel like repeated pinpricks with heat. Local comfort measures depend on the area and examination. The surface applicator can feel warm without needle entry. Report intense or persistent heat with either method.',
      },
      {
        question: 'Does extended mode mean the needles go farther into my skin?',
        answer: 'Needle insertion depth and thermal reach are separate. Extended mode can extend heating beyond the needle tips. Ask why deeper heating would be useful in the proposed area, particularly if your cheeks are thin.',
      },
      {
        question: 'Is EXION appropriate when my pores look larger by midday?',
        answer: 'A change that tracks oil production calls for an assessment of sebum and acne. In Dr. Kwon’s experience, predominantly oil-related pores warrant a different discussion from enlarged pores accompanied by laxity.',
      },
      {
        question: 'Can the needle-free EXION handpiece treat the same scars?',
        answer: 'The surface handpiece combines RF and targeted ultrasound. Its energy distribution differs from fractional needling. Scar depth and attachment to underlying tissue influence whether either option is likely to address a particular depression.',
      },
      {
        question: 'How long do the tiny crusts last and when can I repeat EXION?',
        answer: 'After fractional RF, micro-crusting can last roughly 7–14 days depending on settings and location. Let the skin heal and review any persistent redness or pigment change before scheduling another procedure.',
      },
      {
        question: 'Should I book fractional EXION just before flying home from Seoul?',
        answer: 'Plan for access to follow-up during the healing period, especially if your itinerary includes outdoor activities or an event. If you leave soon, discuss postponing fractional treatment and how to obtain medical review at home.',
      },
    ],
  },
];
