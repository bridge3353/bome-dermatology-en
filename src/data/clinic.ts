import type { ClinicProfile, DoctorProfile, SignatureProtocol } from '../types/clinic';

export const CLINIC_PROFILE: ClinicProfile = {
  "brandName": "BOMÉ Dermatologic Clinic",
  "legalName": "보메피부과의원",
  "tagline": "Beauty of Me — Guided by Balance, driven to Optimize, practicing Mindful care, and delivering Elegance.",
  "acronymPillars": [
    {
      "letter": "B",
      "word": "Balance",
      "summary": "Consider skin health and facial proportion together."
    },
    {
      "letter": "O",
      "word": "Optimize",
      "summary": "Select treatment according to the clinical finding."
    },
    {
      "letter": "M",
      "word": "Mindful",
      "summary": "Account for sensitivity, priorities and recovery time."
    },
    {
      "letter": "E",
      "word": "Elegance",
      "summary": "Preserve the features that make each face distinctive."
    }
  ],
  "addressEnglish": "5F, A857 Tower, 857 Nonhyeon-ro, Gangnam-gu, Seoul (Sinsa-dong)",
  "addressKorean": "서울특별시 강남구 논현로 857, A857타워 5층 (신사동)",
  "subway": "Apgujeong Station (Line 3), Exit 4 — 1-minute walk",
  "parking": "Valet parking available (KRW 4,000, complimentary for procedure patients).",
  "phoneDisplay": "+82-2-514-1019",
  "phoneHref": "tel:+82-2-514-1019",
  "businessNumber": "388-47-01068",
  "kakaoUrl": "http://pf.kakao.com/_dZVRX",
  "naverBookingUrl": "https://map.naver.com/p/entry/place/2012861659",
  "naverMapUrl": "https://naver.me/FkabuTDl",
  "kakaoMapUrl": "https://place.map.kakao.com/1783976872",
  "koreanSiteUrl": "https://bomeskin.co.kr/",
  "hours": [
    {
      "days": "Mon / Thu / Fri",
      "hours": "10:00 – 19:00"
    },
    {
      "days": "Tue",
      "hours": "10:00 – 20:00"
    },
    {
      "days": "Sat",
      "hours": "10:00 – 15:00"
    },
    {
      "days": "Weekday lunch",
      "hours": "13:00 – 14:00"
    },
    {
      "days": "Wed / Sun / Public holidays",
      "hours": "Closed"
    }
  ],
  "hoursNotes": [
    "Reception closes 30 minutes before closing."
  ],
  "specialistHighlight": {
    "statLabel": "About 2% of physicians in Korea are board-certified dermatologists",
    "headline": "Dr. Hyun-jung Kwon & Dr. Soo-yi Choi — Two Board-Certified Dermatologists",
    "description": "A board-certified dermatologist personally assesses your skin, plans and performs physician procedures, and guides your recovery.",
    "guarantees": [
      "Specialist-led assessment",
      "Individualized treatment planning",
      "Post-treatment follow-up"
    ]
  },
  "interiorSpaces": [
    {
      "title": "Entrance signage",
      "caption": "Bronze lettering marks the clinic entrance.",
      "image": "/images/clinic/entrance-signage.png",
      "aspect": "landscape"
    },
    {
      "title": "Reception",
      "caption": "The reception desk sits beneath the clinic emblem.",
      "image": "/images/clinic/reception-wide.png",
      "aspect": "landscape"
    },
    {
      "title": "Lounge",
      "caption": "Neutral stone surfaces frame the seating area.",
      "image": "/images/clinic/lounge-wide.png",
      "aspect": "landscape"
    },
    {
      "title": "Corridor",
      "caption": "Soft lighting runs along the passage between rooms.",
      "image": "/images/clinic/corridor.png",
      "aspect": "landscape"
    },
    {
      "title": "Treatment suite",
      "caption": "A closer view inside a treatment room.",
      "image": "/images/clinic/suite-detail.png",
      "aspect": "landscape"
    },
    {
      "title": "Wall relief",
      "caption": "A sculptural relief frames the BO/ME emblem.",
      "image": "/images/clinic/wall-relief.png",
      "aspect": "landscape"
    },
    {
      "title": "Terrazzo emblem",
      "caption": "The emblem is set into a speckled stone surface.",
      "image": "/images/clinic/terrazzo-emblem.png",
      "aspect": "landscape"
    },
    {
      "title": "Door plaque",
      "caption": "A close-up of the clinic’s room signage.",
      "image": "/images/clinic/door-plaque.png",
      "aspect": "portrait"
    },
    {
      "title": "Ceiling arch",
      "caption": "An arched ceiling detail shapes the interior.",
      "image": "/images/clinic/ceiling-arch.png",
      "aspect": "portrait"
    }
  ],
  "additionalMedicalCare": [
    {
      "id": "co2-laser",
      "name": "CO2 Laser Lesion Removal",
      "koreanName": "CO2 레이저 — 점·사마귀·비립종 등",
      "category": "Laser Dermatology",
      "summary": "Targeted CO2 laser ablation for selected superficial skin lesions.",
      "clinicalScope": "A dermatologist evaluates lesions with dermoscopy when indicated and determines whether laser removal is appropriate for selected moles, warts, milia or other benign lesions."
    },
    {
      "id": "botox",
      "name": "Precision Neuromodulator",
      "koreanName": "보톡스",
      "category": "Injectable Treatment",
      "summary": "Individualized botulinum toxin treatment for expression lines, jawline contour or excessive sweating.",
      "clinicalScope": "Your dermatologist assesses facial movement, jaw muscle anatomy or the area affected by excessive sweating and selects the injection sites and dose accordingly."
    },
    {
      "id": "inflammation-care",
      "name": "Targeted Acne & Inflammation Care",
      "koreanName": "염증주사",
      "category": "Acne Care",
      "summary": "A localized intralesional injection for selected acutely inflamed acne nodules or cysts.",
      "clinicalScope": "The dermatologist assesses whether an injection is appropriate to reduce local inflammation, which can contribute to scarring."
    },
    {
      "id": "hydrafacial",
      "name": "HydraFacial MD",
      "koreanName": "하이드라페이셜",
      "category": "Newly Introduced Medical Skincare",
      "summary": "Vortex-Fusion skincare for gentle pore cleansing, hydration and antioxidant care.",
      "clinicalScope": "The dermatologist selects a three-step sequence around compatible procedures or a five-step standalone protocol based on skin sensitivity and barrier condition."
    },
    {
      "id": "medical-skincare",
      "name": "Medical-Grade Barrier Skincare",
      "koreanName": "피부관리",
      "category": "Skin Barrier Care",
      "summary": "Dermatologist-directed skincare for hydration, comfort and recovery after a procedure.",
      "clinicalScope": "The dermatologist tailors hydration and soothing care to skin sensitivity, barrier condition and the stage of recovery."
    }
  ],
  "faqs": [
    {
      "question": "Which subway exit is closest?",
      "answer": "Use Exit 4 at Apgujeong Station on Line 3."
    },
    {
      "question": "How can I book?",
      "answer": "Book through Naver, contact the clinic through KakaoTalk, or call +82-2-514-1019."
    },
    {
      "question": "Is valet parking available?",
      "answer": "Valet costs KRW 4,000 and is complimentary for procedure patients."
    }
  ]
};

export const DOCTOR_PROFILE: DoctorProfile = {
  "name": "Dr. Hyun-jung Kwon, M.D.",
  "koreanName": "권현정 대표원장",
  "credentials": "Board-Certified Dermatologist",
  "role": "Chief Director & Founder",
  "portraitImage": "/images/doctor/dr-kwon.png",
  "signatureImage": "/images/brand/doctor-sign.svg",
  "headline": "Dermatology guided by skin health and individual anatomy",
  "philosophyLead": "Care begins by listening to the patient and understanding how their skin behaves over time.",
  "greetingParagraphs": [
    "The consultation considers a patient’s concerns, skin characteristics and previous treatments before defining a goal.",
    "The clinic favors measured changes and ongoing care that respect the patient’s features and skin health."
  ],
  "highlights": [
    "Current Principal Investigator at KC Skin Clinical Research Center",
    "Former Director at Lim Ee-seok Thema Dermatology Sinsa"
  ],
  "societies": [
    "Korean Dermatological Association",
    "Association of Korean Dermatologists",
    "Korean Society for Aesthetic & Laser Dermatology",
    "Korean Society for Skin Barrier Research",
    "Korean Society for Acne & Rosacea Research",
    "Korean Society of Skin Phenotype Research",
    "Korean Skin Anti-Aging Research Society"
  ],
  "formerRoles": ["Former Director at Lim Ee-seok Thema Dermatology Sinsa"],
  "consultationPrinciples": [
    {
      "title": "Assess the concern",
      "description": "Review skin condition, medical history and anatomy before choosing a device."
    },
    {
      "title": "Calibrate the plan",
      "description": "Discuss the treatment area, expected changes and recovery before proceeding."
    },
    {
      "title": "Review recovery",
      "description": "Use post-treatment findings to decide when to resume skincare or consider another session."
    }
  ]
};

// Candidate combinations for consultation. Device selection is individualized.
export const DOCTOR_PROFILES: DoctorProfile[] = [
  DOCTOR_PROFILE,
  {
    "name": "Dr. Soo-yi Choi, M.D.",
    "koreanName": "최수이 원장",
    "credentials": "Board-Certified Dermatologist",
    "role": "Director",
    "portraitImage": "/images/doctor/dr-choi.png",
    "signatureImage": "/images/brand/dr-choi-sign.svg",
    "specialtyFocus": "Anatomical Lifting, Pigment Laser Precision & Clinical Barrier Dermatology",
    "headline": "Treatment planning grounded in anatomy, pigmentation and skin barrier health",
    "philosophyLead": "I start by identifying the tissue layer or skin condition that explains your concern. That diagnosis guides the treatment, its intensity and its timing.",
    "greetingParagraphs": [
      "I am Soo-yi Choi, a board-certified dermatologist at BOMÉ. I examine facial anatomy before planning lifting and assess pigment depth and skin reactivity before choosing a laser.",
      "I personally assess and perform physician procedures and review how your skin responds. If inflammation or sensitivity changes the plan, I explain which care to prioritize and when we can reassess."
    ],
    "highlights": [
      "Director at BOMÉ Dermatologic Clinic",
      "Board-Certified Dermatologist"
    ],
    "societies": [
      "Full Member, The Korean Dermatological Association (대한피부과학회 정회원)",
      "Full Member, Association of Korean Dermatologists (대한피부과의사회 정회원)",
      "Full Member, Korean Association for Anti-Aging Dermatology (대한피부항노화학회 정회원)",
      "Full Member, Korean Society of Dermatologic Laser Surgery (대한피부레이저학회 정회원)",
      "Full Member, Korean Society for Clinical Therapeutic Dermatology (대한임상피부치료연구회 정회원)"
    ],
    "formerRoles": [
      "Former Director, Yonsei Bombit Dermatology Clinic (전) 연세봄빛피부과 원장)",
      "Former Director, Galleria Dermatology Clinic — Gangdong-Songpa (전) 갤러리아피부과 강동송파점 원장)"
    ],
    "consultationPrinciples": [
      {
        "title": "Map the anatomy",
        "description": "Assess tissue thickness, contour and facial movement before selecting a lifting target."
      },
      {
        "title": "Identify the source of pigment",
        "description": "Review pigment pattern and skin reactivity before choosing a wavelength or setting."
      },
      {
        "title": "Plan for recovery",
        "description": "Review barrier condition before treatment and use follow-up findings to guide the next visit."
      }
    ]
  },
];

export const SIGNATURE_PROTOCOLS: SignatureProtocol[] = [
  {
    "slug": "bome-architecture-lift",
    "name": "BOMÉ Architecture Lift",
    "subtitle": "Imaging-led contour planning",
    "focusArea": "Lower face and neck",
    "summary": "A staged assessment and treatment plan for visible laxity.",
    "duration": "Confirmed after assessment",
    "downtime": "Depends on components selected",
    "includedDeviceSlugs": [
      "vectra-h2",
      "ultherapy-prime",
      "thermage-flx"
    ],
    "idealFor": [
      "Jawline definition",
      "Lower-face laxity"
    ],
    "clinicalRationale": "3D images document contour while live ultrasound guides focal-depth selection. RF may address a separate skin-firmness concern."
  },
  {
    "slug": "bome-needle-free-contour",
    "name": "BOMÉ Needle-Free Contour",
    "subtitle": "Skin and muscle assessment",
    "focusArea": "Face",
    "summary": "Surface-applied options chosen for the dominant concern.",
    "duration": "Confirmed after assessment",
    "downtime": "Depends on components selected",
    "includedDeviceSlugs": [
      "emface",
      "alltite",
      "ole-wave"
    ],
    "idealFor": [
      "Needle-free consultation",
      "Facial contour concerns"
    ],
    "clinicalRationale": "Facial movement and tissue thickness guide whether muscle stimulation, RF or an acoustic approach warrants consideration."
  },
  {
    "slug": "bome-barrier-tone-reset",
    "name": "BOMÉ Barrier & Tone Reset",
    "subtitle": "Staged care for sensitivity and discoloration",
    "focusArea": "Skin tone and barrier",
    "summary": "An assessment-led plan that addresses irritation before considering light.",
    "duration": "Confirmed after assessment",
    "downtime": "Depends on components selected",
    "includedDeviceSlugs": [
      "bbl-hero",
      "ldm-med",
      "astrodom-oxygen"
    ],
    "idealFor": [
      "Uneven tone",
      "Reactive skin"
    ],
    "clinicalRationale": "Pigment and redness are assessed separately. Active irritation can change eligibility for light-based treatment."
  },
  {
    "slug": "bome-autologous-cellular",
    "name": "BOMÉ Autologous Cellular",
    "subtitle": "Autologous platelet preparation",
    "focusArea": "Skin quality",
    "summary": "A consultation about preparation of platelet concentrate from the patient’s own blood.",
    "duration": "Confirmed after assessment",
    "downtime": "Depends on components selected",
    "includedDeviceSlugs": [
      "zimmer-gps3",
      "ldm-med"
    ],
    "idealFor": [
      "Interest in autologous care",
      "Recovery planning"
    ],
    "clinicalRationale": "The discussion centers on PRP composition, evidence for the intended application and timing of any supportive care."
  }
];
