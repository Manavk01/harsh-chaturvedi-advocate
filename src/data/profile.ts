export interface CredentialRow {
  particular: string;
  detail: string;
  badge?: string;
}

export interface PracticeArea {
  id: string;
  number: string;
  title: string;
  shortTag: string;
  description: string;
  forums: string[];
  iconName: 'gavel' | 'shield' | 'building' | 'scale' | 'landmark' | 'scroll';
}

export interface Achievement {
  id: string;
  year: string;
  category: string;
  title: string;
  description: string;
}

export const ADVOCATE_PROFILE = {
  name: 'Harsh Chaturvedi',
  title: 'Advocate',
  designation:
    'Advocate | Litigation | Corporate & Commercial Disputes | Criminal & Economic Offences',
  location: 'New Delhi, India',
  pitch:
    'Providing strategic legal representation and litigation services in criminal, corporate, commercial and economic offence matters before various Courts, Supreme Court of India, High Courts and Tribunals in India.',
  supportingLine:
    "Committed to effective advocacy, strategic legal solutions and the protection of clients' legal rights.",
  heroBadges: [
    'GNIDA Empanelled Advocate',
    'Supreme Court Bar Association',
    'BAI 23rd Governing Council',
  ],
  contact: {
    email: 'adv.harshchaturvedi@gmail.com',
    phoneDisplay: '+91 80769 21528',
    phoneRaw: '+918076921528',
    whatsappNumber: '918076921528',
    association: 'Corporate Judis LLP',
    officeArea: 'Sector-5, Noida, UP-201301',
    officeAddressNote: 'B-117, Sector-5, Noida, UP-201301',
    hoursNote: 'Monday – Saturday | By Prior Appointment',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=B-117,%20Sector-5,%20Noida,%20UP-201301&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  biography: [
    'Harsh Chaturvedi is an Advocate practising in India, with a focus on criminal litigation, corporate and commercial disputes, economic offences, regulatory proceedings and arbitration. He holds a Bachelor of Arts and Bachelor of Laws (B.A. LL.B.) degree from IMS Law College, affiliated with Chaudhary Charan Singh University.',
    'He commenced his legal career with practical exposure to litigation and court proceedings, having worked with established legal chambers before joining Corporate Judis LLP, New Delhi, as an Associate. His professional experience includes appearances and assistance in matters before the Delhi High Court, Punjab and Haryana High Court, District Courts, National Company Law Tribunal (NCLT), National Company Law Appellate Tribunal (NCLAT), PMLA Appellate Tribunal, DRT and other judicial and quasi-judicial forums.',
    'His practice involves advising and representing individuals, companies and institutional clients in complex litigation, regulatory proceedings and legal disputes. He is also associated with the Greater Noida Industrial Development Authority (GNIDA) as an empanelled counsel, representing the Authority in legal proceedings.',
  ],
  philosophy:
    "Every legal matter deserves a well-researched strategy, meticulous preparation and committed representation. My approach is centred on understanding the client's concerns, identifying the strongest legal grounds and pursuing practical, legally sustainable solutions with professionalism, integrity and transparency.",
  credentials: [
    {
      particular: 'Name & Designation',
      detail: 'Harsh Chaturvedi — Advocate',
    },
    {
      particular: 'State Bar Council',
      detail: 'Bar Council of Delhi (Enrolled September 2024)',
      badge: 'Verified Enrolment',
    },
    {
      particular: 'Supreme Court Bar Association',
      detail: 'Member — Enrolled 30 April 2025',
      badge: 'SCBA Member',
    },
    {
      particular: 'Bar Association of India',
      detail: 'Elected to the 23rd Governing Council from Uttar Pradesh (2026)',
      badge: '23rd Governing Council',
    },
    {
      particular: 'Institutional Empanelment',
      detail: 'Empanelled Advocate, Greater Noida Industrial Development Authority (GNIDA) — Since April 2026',
      badge: 'GNIDA Counsel',
    },
    {
      particular: 'Current Association',
      detail: 'Associate, Corporate Judis LLP, New Delhi',
    },
    {
      particular: 'Academic Qualification',
      detail: 'B.A. LL.B., IMS Law College (Chaudhary Charan Singh University)',
    },
  ] as CredentialRow[],
  practiceAreas: [
    {
      id: 'criminal-litigation',
      number: '01',
      title: 'Criminal Litigation & Bail Matters',
      shortTag: 'High Courts & Trial Courts',
      description:
        'Representation in criminal proceedings, including regular bail, anticipatory bail, quashing of FIRs, criminal appeals and other criminal remedies. Special focus on proceedings involving complex criminal allegations and matters before the High Courts and District Courts.',
      forums: ['Delhi High Court', 'Punjab & Haryana HC', 'District & Sessions Courts'],
      iconName: 'gavel',
    },
    {
      id: 'economic-offences',
      number: '02',
      title: 'Economic Offences & White-Collar Crimes',
      shortTag: 'Investigating Agencies & PMLA',
      description:
        'Legal representation in matters involving the Enforcement Directorate (ED), Serious Fraud Investigation Office (SFIO), Economic Offences Wing (EOW), Registrar of Companies (ROC) and other investigating agencies. Assistance in proceedings involving allegations of financial fraud, corporate misconduct, money laundering and regulatory violations.',
      forums: ['ED / PMLA', 'SFIO & ROC', 'Economic Offences Wing'],
      iconName: 'shield',
    },
    {
      id: 'corporate-commercial',
      number: '03',
      title: 'Corporate & Commercial Litigation',
      shortTag: 'NCLT, NCLAT & Commercial Courts',
      description:
        'Handling corporate disputes, commercial recovery proceedings, contractual disputes, shareholder disputes and other business-related litigation. Representation before Commercial Courts, High Courts, NCLT, NCLAT and other relevant forums.',
      forums: ['NCLT', 'NCLAT', 'Commercial Courts'],
      iconName: 'building',
    },
    {
      id: 'arbitration',
      number: '04',
      title: 'Arbitration & Dispute Resolution',
      shortTag: 'Domestic Arbitration & Enforcement',
      description:
        'Representation in domestic arbitration proceedings, contractual disputes, enforcement of arbitral awards and related court proceedings. Assistance in arbitration-related applications, interim relief, challenges to arbitral awards and execution proceedings.',
      forums: ['Arbitral Tribunals', 'Sec. 9 / 11 / 34 Petitions', 'Award Execution'],
      iconName: 'scale',
    },
    {
      id: 'regulatory-financial',
      number: '05',
      title: 'Regulatory, Financial & Tax Litigation',
      shortTag: 'Statutory & Appellate Tribunals',
      description:
        'Representation in proceedings involving PMLA, DRT, taxation, customs, regulatory authorities and statutory tribunals. Assistance in developing legal strategies concerning financial liabilities, regulatory actions and statutory appeals.',
      forums: ['PMLA Appellate Tribunal', 'Debt Recovery Tribunal', 'Tax & Customs'],
      iconName: 'landmark',
    },
    {
      id: 'civil-writ',
      number: '06',
      title: 'Civil Litigation & Writ Jurisdiction',
      shortTag: 'Constitutional & Civil Remedies',
      description:
        'Handling civil disputes, recovery matters, injunctions, property-related disputes, writ petitions and other constitutional and civil remedies before appropriate judicial forums.',
      forums: ['Writ Petitions (Art. 226)', 'Civil Suits & Injunctions', 'Property Disputes'],
      iconName: 'scroll',
    },
  ] as PracticeArea[],
  achievements: [
    {
      id: 'gnida',
      year: 'April 2026',
      category: 'Institutional Empanelment',
      title: 'Empanelled Advocate — Greater Noida Industrial Development Authority (GNIDA)',
      description:
        'Appointed to represent the statutory Authority in legal proceedings and institutional litigation matters.',
    },
    {
      id: 'bai',
      year: '2026',
      category: 'Bar Governance',
      title: 'Elected to the 23rd Governing Council — Bar Association of India',
      description:
        'Elected representative from Uttar Pradesh to the 23rd Governing Council of the Bar Association of India.',
    },
    {
      id: 'scba',
      year: 'April 2025',
      category: 'Apex Bar Membership',
      title: 'Member — Supreme Court Bar Association (SCBA)',
      description:
        'Enrolled member of the Supreme Court Bar Association since 30 April 2025.',
    },
    {
      id: 'high-courts',
      year: 'Ongoing',
      category: 'Appellate & Writ Practice',
      title: 'High Court Litigation Exposure',
      description:
        'Regular appearances and assistance in matters before the Delhi High Court and the Punjab and Haryana High Court.',
    },
    {
      id: 'tribunals',
      year: 'Ongoing',
      category: 'Tribunals & Quasi-Judicial Forums',
      title: 'Specialised Tribunal Representation',
      description:
        'Active litigation practice across NCLT, NCLAT, PMLA Appellate Tribunal, Debt Recovery Tribunal (DRT), and statutory forums.',
    },
    {
      id: 'agencies',
      year: 'Ongoing',
      category: 'Economic & Regulatory Defence',
      title: 'Complex Investigation & Agency Matters',
      description:
        'Professional exposure in white-collar and regulatory proceedings involving ED, SFIO, EOW, and ROC inquiries.',
    },
  ] as Achievement[],
  forumsList: [
    'Supreme Court of India (SCBA Member)',
    'High Court of Delhi',
    'High Court of Punjab & Haryana',
    'NCLT & NCLAT',
    'PMLA Appellate Tribunal',
    'Debt Recovery Tribunal (DRT)',
    'District & Commercial Courts',
    'Domestic Arbitral Tribunals',
  ],
  disclaimer:
    'This website is intended solely for providing general information about the legal professional, professional experience and areas of practice. The information contained herein does not constitute legal advice, solicitation or advertisement. Accessing this website does not create an advocate-client relationship. Any person accessing this website acknowledges that they are doing so voluntarily for informational purposes, in compliance with the Bar Council of India Rules (including Rule 36).',
};
