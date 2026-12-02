export type ServiceCategory = "Screening" | "Acute & Chronic Care" | "Minor Procedures" | "Documents & Referrals";

export type Service = {
  slug: string;
  title: string;
  category: ServiceCategory;
  icon: string; // lucide icon name, mapped in components/ServiceIcon
  summary: string;
  details: string[];
  featured?: boolean;
};

export const categories: { name: ServiceCategory; blurb: string }[] = [
  { name: "Screening", blurb: "Confidential testing and early detection, in a setting where you can ask anything." },
  { name: "Acute & Chronic Care", blurb: "From a sudden fever to long-term conditions that need steady follow-up." },
  { name: "Minor Procedures", blurb: "Procedures done in rooms, after a proper assessment and with your consent." },
  { name: "Documents & Referrals", blurb: "The paperwork that keeps your work, medication and specialist care moving." },
];

export const services: Service[] = [
  {
    slug: "hiv-counselling-and-testing",
    title: "HIV Counselling and Testing",
    category: "Screening",
    icon: "Ribbon",
    featured: true,
    summary:
      "Private pre- and post-test counselling with rapid testing, so you leave with a clear result and a plan.",
    details: [
      "Confidential counselling before and after your test",
      "Guidance on prevention options, including PrEP and PEP",
      "Linkage to treatment and follow-up if you need it",
    ],
  },
  {
    slug: "tb-screening",
    title: "TB Screening",
    category: "Screening",
    icon: "Wind",
    summary:
      "Symptom screening and testing for tuberculosis, with referral for further investigations when needed.",
    details: [
      "Assessment of cough, night sweats, weight loss and fever",
      "Sputum testing arranged where indicated",
      "Advice for household contacts",
    ],
  },
  {
    slug: "family-planning",
    title: "Family Planning",
    category: "Screening",
    icon: "Users",
    featured: true,
    summary:
      "Contraceptive advice and options that fit your health, your plans and your lifestyle.",
    details: [
      "Pills, injections and other contraceptive methods discussed",
      "Emergency contraception",
      "Pre-pregnancy health advice",
    ],
  },
  {
    slug: "sti-and-uti-screening",
    title: "STI and UTI Screening",
    category: "Screening",
    icon: "Microscope",
    featured: true,
    summary:
      "Non-judgemental assessment of urinary and sexually transmitted infections, with treatment where appropriate.",
    details: [
      "Assessment of burning, discharge or pain when passing urine",
      "Urine testing in rooms",
      "Partner notification guidance and prevention advice",
    ],
  },
  {
    slug: "prostate-and-bph-screening",
    title: "Prostate and BPH Screening",
    category: "Screening",
    icon: "ShieldCheck",
    summary:
      "Assessment of urinary symptoms in men and discussion of prostate screening, including PSA testing.",
    details: [
      "Review of symptoms such as a weak stream or waking at night to urinate",
      "PSA blood test where appropriate",
      "Specialist referral when results need further investigation",
    ],
  },
  {
    slug: "general-consultations",
    title: "General Medical Consultations",
    category: "Acute & Chronic Care",
    icon: "Stethoscope",
    featured: true,
    summary:
      "Unhurried consultations for adults and children — walk in, or book an online or in-person appointment.",
    details: [
      "Full history and physical examination",
      "Online consultations for suitable concerns",
      "Clear explanation of your diagnosis and next steps",
    ],
  },
  {
    slug: "hypertension-and-diabetes",
    title: "Hypertension and Diabetes Management",
    category: "Acute & Chronic Care",
    icon: "HeartPulse",
    featured: true,
    summary:
      "Regular monitoring of blood pressure and blood sugar, medication reviews and practical lifestyle support.",
    details: [
      "Blood pressure and glucose checks in rooms",
      "Medication review and adjustment",
      "Screening for complications and specialist referral when needed",
    ],
  },
  {
    slug: "acute-and-chronic-conditions",
    title: "Acute and Chronic Conditions",
    category: "Acute & Chronic Care",
    icon: "Thermometer",
    summary:
      "Care for common illnesses such as colds and flu, diarrhoeal disease and infections, plus ongoing conditions.",
    details: [
      "Colds, flu, chest and throat infections",
      "Diarrhoeal disease and dehydration",
      "Follow-up care for long-term conditions",
    ],
  },
  {
    slug: "iv-drip-therapy",
    title: "IV Drip Therapy",
    category: "Minor Procedures",
    icon: "Droplets",
    featured: true,
    summary:
      "Intravenous fluids and medication given in rooms when clinically appropriate, after an assessment by the doctor.",
    details: [
      "Hydration therapy",
      "Administration of prescribed medication",
      "Other IV therapies, including skin therapy, discussed during consultation",
    ],
  },
  {
    slug: "medical-termination-of-pregnancy",
    title: "Medical Termination of Pregnancy",
    category: "Minor Procedures",
    icon: "HeartHandshake",
    summary:
      "Confidential counselling and medical termination of pregnancy within the Choice on Termination of Pregnancy Act.",
    details: [
      "Private, non-judgemental counselling",
      "Clinical assessment to confirm eligibility and gestation",
      "Follow-up visit and contraceptive advice",
    ],
  },
  {
    slug: "pap-smears",
    title: "Pap Smears",
    category: "Minor Procedures",
    icon: "Flower2",
    summary:
      "Cervical screening to detect early cell changes, done in a private and comfortable setting.",
    details: [
      "Cervical cytology sample taken in rooms",
      "Results explained and follow-up planned",
      "Referral if further investigation is needed",
    ],
  },
  {
    slug: "wound-management",
    title: "Wound Management",
    category: "Minor Procedures",
    icon: "Bandage",
    summary: "Cleaning, dressing and follow-up of cuts, burns and slow-healing wounds.",
    details: [
      "Wound cleaning and dressing",
      "Assessment for infection",
      "Follow-up dressing changes",
    ],
  },
  {
    slug: "medical-certificates-and-pdps",
    title: "Medical Certificates and PDPs",
    category: "Documents & Referrals",
    icon: "FileCheck2",
    summary:
      "Sick notes after a consultation, and medical examinations for Professional Driving Permits.",
    details: [
      "Medical certificates issued after a clinical assessment",
      "PDP medical examinations and forms",
      "Fitness assessments where requested",
    ],
  },
  {
    slug: "prescriptions-and-script-renewals",
    title: "Prescriptions and Script Renewals",
    category: "Documents & Referrals",
    icon: "Pill",
    summary:
      "New prescriptions after assessment, and renewal of repeat scripts for stable chronic medication.",
    details: [
      "Review of your current medication",
      "Chronic script renewals after a check-up",
      "Advice on side effects and interactions",
    ],
  },
  {
    slug: "specialist-referrals",
    title: "Specialist Referrals",
    category: "Documents & Referrals",
    icon: "Send",
    summary:
      "When you need a specialist, we write a clear referral letter and help you understand the next step.",
    details: [
      "Referral letters with your relevant history",
      "Guidance on choosing and booking a specialist",
      "Follow-up when the specialist reports back",
    ],
  },
];

export const serviceTitles = services.map((s) => s.title);
