export const workSteps = [
  {
    number: '01',
    icon: 'message',
    title: 'Initial Consultation',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.',
  },
  {
    number: '02',
    icon: 'compass',
    title: 'Solution Design',
    text: 'Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum cras mattis.',
  },
  {
    number: '03',
    icon: 'cap',
    title: 'Implementation & Support',
    text: 'Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna vel scelerisque nisl.',
  },
]

export const faqs = [
  {
    question: 'Lorem ipsum dolor sit amet consectetur?',
    answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla.',
  },
  {
    question: 'Vestibulum id ligula porta felis?',
    answer: 'Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Maecenas faucibus mollis interdum.',
  },
  {
    question: 'Donec ullamcorper nulla non metus?',
    answer: 'Cras mattis consectetur purus sit amet fermentum. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.',
  },
  {
    question: 'Integer posuere erat a ante venenatis?',
    answer: 'Nullam quis risus eget urna mollis ornare vel eu leo. Etiam porta sem malesuada magna mollis euismod. Sed posuere consectetur est at lobortis.',
  },
]

export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Practice Focus', to: '/focus', dropdown: true },
  { label: 'People', to: '/people' },
  { label: 'Blog', to: '/blog' },
]

export const socialLinks = {
  instagram: 'https://www.instagram.com/deneoscholars',
  facebook: '', // Add the confirmed Facebook profile URL for DLC SCHOLARS.
  tiktok: '', // Add the confirmed TikTok profile URL for DLC SCHOLARS.
  name: 'DLC SCHOLARS',
}

export const footerServiceLinks = [
  { label: 'Study Abroad Advisory', to: '/focus/study-abroad-advisory' },
  { label: 'Admissions Support', to: '/focus/admissions-support' },
  { label: 'Career Development', to: '/focus/career-development' },
  { label: 'Career Management & Counseling', to: '/focus/career-management-counseling' },
  { label: 'Student Placement', to: '/focus/student-placement' },
  { label: 'Visa & Scholarship Guidance', to: '/focus/visa-scholarship-guidance' },
]

export const consentCopy = {
  required: 'I agree to Deneo Liontari Consult Ltd processing my personal data—including transferring relevant records to overseas partner institutions or employers where required for my application—in accordance with the Privacy Policy.',
  optional: 'I would like to receive updates on international admissions, training programmes, and career opportunities from Deneo Liontari Consult Ltd.',
}

export const legalPages = {
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    effective: 'Effective date: [Insert Date, e.g., January 1, 2027]',
    updated: 'Last updated: [Insert Date, e.g., January 1, 2027]',
    intro: 'Deneo Liontari Consult Ltd (\u0022we\u0022, \u0022us\u0022, or \u0022our\u0022) respects your privacy and is committed to protecting the personal data you share with us.',
    help: {
      title: 'Privacy Desk',
      text: 'Questions about your personal data?',
      email: 'privacy@deneoliontari.com',
    },
    sections: [
      {
        id: 'introduction',
        title: 'Introduction and Data Controller Identity',
        paragraphs: [
          'Deneo Liontari Consult Ltd (\u0022we\u0022, \u0022us\u0022, or \u0022our\u0022), established in 2019, respects your privacy and is committed to protecting the personal data you share with us. Under the Nigeria Data Protection Act (NDPA) 2023, the Nigeria Data Protection Commission (NDPC) General Application and Implementation Directive (GAID) 2025, and the UK General Data Protection Regulation (UK GDPR), Deneo Liontari Consult Ltd is the Data Controller responsible for your personal information.',
        ],
        list: [
          'Registered Name: Deneo Liontari Consult Ltd',
          'RC / Registration Number: [Insert CAC RC Number]',
          'Registered Office Address: [Insert Registered Office Address in Nigeria]',
          'Principal Contact: Chiedozie Chukwujiuba Nwagu, Founder and Principal Consultant',
          'Data Protection Officer (DPO) / Privacy Desk: [Insert Privacy Email, e.g., privacy@deneoliontari.com]',
        ],
      },
      {
        id: 'collection',
        title: 'Personal Data We Collect',
        paragraphs: ['Depending on how you interact with our website and services, we may collect and process the following categories of personal data:'],
        list: [
          'Identity and Contact Data: Full legal name, date of birth, gender, nationality, residential address, email address, and telephone or WhatsApp number.',
          'Academic and Professional Credentials: University degree certificates, academic transcripts, Curriculum Vitae (CV), Nigerian Law School Call to Bar certificates, Supreme Court Enrolment Numbers (SCN), employment history, and professional references.',
          'Identity and Immigration Readiness Records: International passport bio-data pages, visa history declarations, and proof of financial sponsorship required for pre-screening international admissions, professional exams, internships, apprenticeships, or employment placements.',
          'Financial and Billing Data: Payment confirmations, instalment records, and billing details (we do not store full debit or credit card numbers on our servers).',
          'Technical and Usage Data: IP address, browser type, device identifiers, and website interaction data collected via strictly necessary cookies (and analytics cookies only where you have given explicit opt-in consent).',
        ],
      },
      {
        id: 'lawful-bases',
        title: 'How We Use Your Data and Lawful Bases',
        paragraphs: ['We process your personal data only when permitted by law under the NDPA 2023 and UK GDPR:'],
        list: [
          'To Deliver Requested Services (Contractual Necessity): Assessing eligibility and processing applications for university admissions (UK, US, Canada, China), professional qualification cohorts, continuous professional development (CPD) training, internships, apprenticeships, and global employment placements.',
          'To Verify Credentials and Maintain Compliance (Legitimate Interests and Legal Obligation): Conducting academic, professional, and regulatory pre-screening to prevent fraud and meet partner institution governance standards (including the UK Agent Quality Framework).',
          'To Send Service Updates and Career Opportunities (Explicit Consent): Sending newsletters, intake alerts, or training announcements only where you have ticked an unbundled opt-in consent box.',
        ],
      },
      {
        id: 'sharing',
        title: 'Sharing Your Data and Cross-Border Transfers',
        paragraphs: ['We never sell or rent your personal data. To deliver the services you request, we may share relevant portions of your application dossier with:'],
        list: [
          'Partner Academic and Training Institutions: Accredited universities, law schools, and professional training providers in the United Kingdom, United States, Canada, and China.',
          'Approved Recruitment Platforms and Employers: Verified global admissions platforms, internship hosts, and international employers relevant to your selected pathway.',
          'Professional Service Providers: Secure cloud hosting providers, payment processors, and examination registration bodies where instructed by you.',
        ],
      },
      {
        id: 'contact',
        title: 'Contact Us',
        paragraphs: ['If you have any questions about this Privacy Policy or our processing of your personal data, please contact our Privacy Desk at [Insert Privacy Email, e.g., privacy@deneoliontari.com].'],
      },
    ],
  },
  cookies: {
    eyebrow: 'Legal',
    title: 'Cookie Policy',
    effective: 'Effective date: [Insert Date, e.g., January 1, 2027]',
    updated: 'Last updated: [Insert Date, e.g., January 1, 2027]',
    intro: 'This Cookie Policy explains how Deneo Liontari Consult Ltd uses cookies and similar technologies on our website.',
    help: {
      title: 'Privacy Desk',
      text: 'Questions about cookies or your choices?',
      email: 'privacy@deneoliontari.com',
    },
    sections: [
      {
        id: 'overview',
        title: 'We Value Your Privacy',
        paragraphs: ['Deneo Liontari Consult Ltd uses strictly necessary cookies to keep our website secure and functional. With your permission, we would also like to use optional analytics cookies to improve your browsing experience. Non-essential cookies remain disabled unless you opt in.'],
      },
      {
        id: 'choices',
        title: 'Your Cookie Choices',
        paragraphs: ['You can accept all cookies, reject non-essential cookies, or manage your preferences at any time.'],
        list: ['Accept All', 'Reject Non-Essential', 'Manage Preferences'],
      },
      {
        id: 'contact',
        title: 'Contact Us',
        paragraphs: ['If you have any questions about our use of cookies, please contact our Privacy Desk at [Insert Privacy Email, e.g., privacy@deneoliontari.com].'],
      },
    ],
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms & Conditions',
    updated: 'Last updated: December 2026',
    intro: 'Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum cras mattis consectetur purus sit amet fermentum.',
    sections: [
      {
        id: 'acceptance',
        title: 'Acceptance of Terms',
        paragraphs: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla.',
          'Vestibulum id ligula porta felis euismod semper. Maecenas faucibus mollis interdum. Aenean lacinia bibendum nulla sed consectetur.',
        ],
      },
      {
        id: 'use',
        title: 'Use of the Website',
        paragraphs: ['Cras mattis consectetur purus sit amet fermentum. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.'],
        list: ['Lorem ipsum dolor sit amet, consectetur adipiscing elit.', 'Vestibulum id ligula porta felis euismod semper.', 'Maecenas faucibus mollis interdum cras mattis consectetur.'],
      },
      {
        id: 'content',
        title: 'Content & Materials',
        paragraphs: [
          'Etiam porta sem malesuada magna mollis euismod. Nullam quis risus eget urna mollis ornare vel eu leo. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.',
          'Donec ullamcorper nulla non metus auctor fringilla. Cras justo odio, dapibus ac facilisis in, egestas eget quam.',
        ],
      },
      {
        id: 'third-party',
        title: 'Third-Party Links',
        paragraphs: ['Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Sed posuere consectetur est at lobortis.'],
      },
      {
        id: 'liability',
        title: 'Limitation of Liability',
        paragraphs: [
          'Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec sed odio dui.',
          'Nullam id dolor id nibh ultricies vehicula ut id elit. Maecenas sed diam eget risus varius blandit sit amet non magna.',
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        paragraphs: ['Curabitur blandit tempus porttitor. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Contact our placeholder team at hello@dlc.example with any questions.'],
      },
    ],
  },
}
