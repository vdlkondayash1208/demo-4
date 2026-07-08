import { useParams, Link } from 'react-router-dom';

const COURSE_DETAILS = {
  'indian-air-force': {
    technical: {
      name: 'Indian Air Force Technical',
      emblem: 'AFT',
      category: 'indian-air-force',
      categoryName: 'Indian Air Force',
      overview: 'The Indian Air Force Technical entry is for candidates with a science background who aspire to join the IAF in technical roles. This includes aircraft engineering, electronics, and mechanical maintenance. Comprehensive coaching covers the written exam, AFSB interview, and physical fitness.',
      eligibility: 'Candidates must have passed 10+2 with Physics, Chemistry, and Mathematics from a recognized board.',
      ageLimit: '16½ to 21 years (relaxation as per government norms).',
      education: '10+2 with PCM with minimum 50% marks aggregate. For Diploma holders: Three-year diploma in Engineering with 60% marks.',
      selection: 'Written Exam → Physical Fitness Test → AFSB Interview → Medical Examination → Document Verification',
      physical: {
        height: 'Minimum 152.5 cm',
        weight: 'Proportionate to height and age',
        chest: 'Minimum 77 cm (with 5 cm expansion)',
        vision: '6/6 in better eye, 6/12 in worse eye (correctable to 6/6)',
        fitness: '1.6 km run in 8 minutes, 20 squats, 10 push-ups',
      },
      medical: 'Must meet IAF medical standards. No color blindness, no chronic diseases, good mental health. Candidates with LV Prasad Eye Institute correction are eligible.',
      examPattern: 'English (20 questions), Mathematics (25 questions), Physics (25 questions), General Awareness (10 questions) — total 80 questions, 1 hour duration. Negative marking: 0.25 marks per wrong answer.',
      syllabus: 'Mathematics: Algebra, Trigonometry, Geometry, Statistics. Physics: Mechanics, Heat, Light, Sound, Electricity. English: Grammar, Comprehension, Vocabulary. General Awareness: Current Affairs, History, Geography, Sports.',
      physicalTest: '1.6 km run (8 minutes), 10 push-ups, 20 squats, chin-ups (minimum 6). Physical fitness is qualifying in nature.',
      documents: ['10th Mark Sheet', '12th Mark Sheet', 'Domicile Certificate', 'Caste Certificate (if applicable)', 'Character Certificate', 'Medical Certificate', 'Recent Photographs', 'Aadhaar Card'],
      training: 'Basic Military Training at Air Force Training Establishment followed by specialized technical training. Duration: 24 weeks basic + 52 weeks technical.',
      career: 'Technical Officer positions in Aircraft Engineering, Electronics, Mechanical, Administration, and Logistics branches. Promotions up to Air Marshal level.',
      faqs: [
        { q: 'Can girls apply for IAF Technical?', a: 'Yes, women are eligible for Technical branches in the Indian Air Force.' },
        { q: 'Is there negative marking in the exam?', a: 'Yes, 0.25 marks are deducted for each wrong answer.' },
        { q: 'What is the training period?', a: 'Initial training is 24 weeks, followed by specialized technical training of 52 weeks.' },
        { q: 'Can I apply with a diploma?', a: 'Yes, three-year engineering diploma holders with 60% marks can apply.' },
      ],
    },
    'non-technical': {
      name: 'Indian Air Force Non-Technical',
      emblem: 'AFN',
      category: 'indian-air-force',
      categoryName: 'Indian Air Force',
      overview: 'The Non-Technical entry in the Indian Air Force includes administration, logistics, accounts, education, and ground duty branches. Candidates with diverse educational backgrounds can apply.',
      eligibility: 'Candidates must be graduates (BA/B.Com/B.Sc) from a recognized university with minimum 50% marks.',
      ageLimit: '20 to 24 years for flying branch; 20 to 26 years for ground duty (relaxation as per norms).',
      education: 'Graduation in any discipline with at least 50% marks aggregate. Post-graduation is an added advantage.',
      selection: 'AFCAT Written Exam → AFSB Interview (3 stages) → Medical Examination → Document Verification',
      physical: {
        height: 'Minimum 157.5 cm for men, 152 cm for women',
        weight: 'Proportionate to height',
        chest: 'Minimum 77 cm (with 5 cm expansion) for men',
        vision: '6/12 in better eye, 6/18 in worse eye correctable to 6/6',
        fitness: '1.6 km run in 10 minutes, 15 push-ups, 20 sit-ups',
      },
      medical: 'Must meet IAF medical standards for Ground Duty branches. Color vision normal, no chronic illnesses, good overall health.',
      examPattern: 'AFCAT: General Awareness (20 questions), Verbal Ability (20 questions), Numerical Ability (20 questions), Reasoning & Military Aptitude (20 questions) — 80 questions, 2 hours. Negative marking: 0.33 per wrong answer.',
      syllabus: 'General Awareness: Current Affairs, History, Geography, Polity. Verbal Ability: Grammar, Vocabulary, Comprehension. Numerical Ability: Arithmetic, Algebra, Statistics. Reasoning: Verbal & Non-verbal reasoning.',
      physicalTest: '1.6 km run in 10 minutes, 15 push-ups, 20 sit-ups. Physical fitness is qualifying in nature for ground duty branches.',
      documents: ['10th Mark Sheet', '12th Mark Sheet', 'Graduation Degree & Marksheets', 'Domicile Certificate', 'Caste Certificate', 'Character Certificate', 'Recent Photographs', 'Aadhaar Card'],
      training: 'Basic training at Air Force Academy (Dundigal) for 12 weeks, followed by specialization training at respective ground duty schools.',
      career: 'Ground Duty Officers in Administration, Logistics, Accounts, Education, and Meteorology branches. Promotions up to Air Vice Marshal.',
      faqs: [
        { q: 'What is AFCAT?', a: 'Air Force Common Admission Test conducted twice a year for entry into the IAF.' },
        { q: 'Can commerce graduates apply?', a: 'Yes, all streams are eligible for Non-Technical branches.' },
        { q: 'Is physical test mandatory?', a: 'Yes, physical fitness is a qualifying requirement for all branches.' },
        { q: 'What is the AFSB interview duration?', a: 'The AFSB interview spans 3-5 days with multiple stages.' },
      ],
    },
    'air-garud-police': {
      name: 'Indian Air Force Air Garud Police',
      emblem: 'GAR',
      category: 'indian-air-force',
      categoryName: 'Indian Air Force',
      overview: 'The Garud Commando Force is the elite special forces unit of the Indian Air Force. Candidates undergo rigorous training in counter-terrorism, force protection, and high-altitude warfare.',
      eligibility: 'Candidates must have passed 10+2 with Physics, Chemistry, and Mathematics from a recognized board.',
      ageLimit: '18 to 22 years (relaxation as per government norms).',
      education: '10+2 with PCM or equivalent from a recognized board. Minimum 45% aggregate marks.',
      selection: 'Written Exam → Physical Fitness Test → PST → Medical Examination → Interview → Final Merit',
      physical: {
        height: 'Minimum 165 cm',
        weight: 'Proportionate to height (minimum 55 kg)',
        chest: 'Minimum 80 cm (with 5 cm expansion)',
        vision: '6/6 in both eyes (without correction)',
        fitness: '2.4 km run in 12 minutes, 20 push-ups, 20 sit-ups, 6 chin-ups',
      },
      medical: 'Very stringent medical standards. Perfect vision (6/6), no color blindness, no physical deformities, excellent mental health.',
      examPattern: 'Written exam: General Awareness, Mathematics, Physics, English, Reasoning — total 100 questions, 1.5 hours.',
      syllabus: 'Same as IAF Technical entry with additional focus on physical endurance and tactical awareness.',
      physicalTest: '2.4 km run, push-ups, sit-ups, chin-ups, rope climbing, obstacle course. Physical standards are very high for Garud.',
      documents: ['10th Mark Sheet', '12th Mark Sheet', 'Domicile Certificate', 'Caste Certificate', 'Character Certificate', 'Medical Certificate', 'Recent Photographs'],
      training: 'Rigorous 12-month commando training at Garud Regimental Training Centre. Includes para-training, jungle warfare, and CQB.',
      career: 'Garud Commando in IAF security, VVIP protection, counter-terrorism operations. Promotions up to Junior Commissioned Officer.',
      faqs: [
        { q: 'Is Garud training dangerous?', a: 'Training is extremely rigorous but conducted with full safety protocols.' },
        { q: 'Can civilians apply directly?', a: 'Yes, recruitment is through central Airmen recruitment rallies.' },
        { q: 'What is the role of Garud?', a: 'Force protection, counter-terrorism, and base security for IAF.' },
        { q: 'Is there a height relaxation?', a: 'Height standards are strict for Garud due to operational requirements.' },
      ],
    },
  },
  'indian-navy': {
    aa: {
      name: 'Indian Navy AA (Artificer Apprentice)',
      emblem: 'NAV',
      category: 'indian-navy',
      categoryName: 'Indian Navy',
      overview: 'Artificer Apprentice (AA) entry into the Indian Navy is for candidates with a science background who wish to work in technical roles such as marine engineering, electrical, and weapon systems.',
      eligibility: 'Candidates must have passed 10+2 with Physics, Chemistry, and Mathematics.',
      ageLimit: '17 to 21 years (born between 1 Aug 2003 and 31 Jul 2007).',
      education: '10+2 with PCM with minimum 50% marks aggregate. Diploma holders in relevant engineering branches can also apply.',
      selection: 'Written Exam → Physical Fitness Test → Medical Examination → Merit List → Document Verification',
      physical: {
        height: 'Minimum 157 cm',
        weight: 'Proportionate to height',
        chest: 'Minimum 77 cm (with 5 cm expansion)',
        vision: '6/12 in better eye, 6/24 in worse eye correctable to 6/6',
        fitness: '1.6 km run in 7 minutes, 20 squats, 10 push-ups',
      },
      medical: 'Comprehensive medical examination. Must meet Navy medical standards. No color blindness, no asthma, no chronic conditions.',
      examPattern: 'English (20 questions), Physics (30 questions), Chemistry (20 questions), Mathematics (30 questions) — total 100 questions, 1 hour. Negative marking: 0.25 marks.',
      syllabus: 'Physics: Mechanics, Heat, Light, Sound, Electricity. Chemistry: Atomic Structure, Chemical Bonding, Acids & Bases. Mathematics: Algebra, Trigonometry, Calculus. English: Grammar, Comprehension, Vocabulary.',
      physicalTest: '1.6 km run in 7 minutes, 20 squats, 10 push-ups. Physical fitness is qualifying.',
      documents: ['10th Mark Sheet', '12th Mark Sheet', 'Domicile Certificate', 'Caste Certificate', 'Character Certificate', 'Medical Certificate', 'Recent Photographs', 'Aadhaar Card'],
      training: 'Basic Naval Training at INS Chilka (24 weeks) followed by technical training at various Naval Technical Schools.',
      career: 'Artificer Apprentice → Leading Rate → Petty Officer → Chief Petty Officer → Master Chief Petty Officer',
      faqs: [
        { q: 'What is the difference between AA and SSR?', a: 'AA is for technical trades with PCM background, SSR is for general entry with 10+2.' },
        { q: 'Is swimming mandatory?', a: 'Swimming is an essential part of naval training.' },
        { q: 'Can diploma holders apply?', a: 'Yes, three-year diploma holders in engineering trades can apply.' },
        { q: 'Where is training conducted?', a: 'Initial training at INS Chilka, Odisha, followed by specialized schools.' },
      ],
    },
    ssr: {
      name: 'Indian Navy SSR (Senior Secondary Recruit)',
      emblem: 'SSR',
      category: 'indian-navy',
      categoryName: 'Indian Navy',
      overview: 'Senior Secondary Recruit (SSR) entry is the most common entry for 10+2 candidates into the Indian Navy. Suitable for candidates seeking a career in the Navy across various branches.',
      eligibility: 'Candidates must have passed 10+2 with Science (PCM) or Arts/Commerce from a recognized board.',
      ageLimit: '17 to 21 years (born between 1 Aug 2003 and 31 Jul 2007).',
      education: '10+2 with any stream. Science (PCM) preferred. Minimum 45% marks aggregate.',
      selection: 'Written Exam → Physical Fitness Test → Medical Examination → Merit List → Document Verification',
      physical: {
        height: 'Minimum 157 cm',
        weight: 'Proportionate to height',
        chest: 'Minimum 77 cm (with 5 cm expansion)',
        vision: '6/12 in better eye, 6/24 in worse eye correctable to 6/6',
        fitness: '1.6 km run in 7 minutes, 20 squats, 10 push-ups',
      },
      medical: 'Must meet Navy medical standards. No color blindness, no chronic medical conditions, good mental health.',
      examPattern: 'English (20 questions), Science (30 questions), Mathematics (30 questions), General Awareness (20 questions) — 100 questions, 1 hour. Negative marking: 0.25.',
      syllabus: 'English: Grammar, Vocabulary, Comprehension. Science: Physics, Chemistry, Biology basics. Mathematics: Arithmetic, Algebra, Geometry. General Awareness: Current Affairs, History, Geography.',
      physicalTest: '1.6 km run in 7 minutes, 20 squats, 10 push-ups. Qualifying in nature.',
      documents: ['10th Mark Sheet', '12th Mark Sheet', 'Domicile Certificate', 'Caste Certificate', 'Character Certificate', 'Medical Certificate', 'Recent Photographs'],
      training: 'Basic Naval Training at INS Chilka (24 weeks) followed by professional training in respective branches.',
      career: 'Senior Secondary Recruit → Leading Rate → Petty Officer → Chief Petty Officer',
      faqs: [
        { q: 'Can arts students apply for SSR?', a: 'Yes, candidates from any stream can apply.' },
        { q: 'Is the written exam tough?', a: 'The exam is of 10+2 level. Consistent preparation is key.' },
        { q: 'What is the salary during training?', a: 'Trainees receive stipend as per government norms during training period.' },
        { q: 'Can I choose my branch?', a: 'Branch allocation is based on merit and preference.' },
      ],
    },
    mr: {
      name: 'Indian Navy Matric Recruitment (MR)',
      emblem: 'MR',
      category: 'indian-navy',
      categoryName: 'Indian Navy',
      overview: 'Matric Recruit (MR) entry is for candidates who have completed matriculation (10th standard). This is an entry-level position for various support roles in the Indian Navy.',
      eligibility: 'Candidates must have passed 10th standard from a recognized board.',
      ageLimit: '17 to 21 years (born between 1 Apr 2003 and 31 Mar 2007).',
      education: 'Matriculation (10th pass) with minimum 45% marks aggregate. Mathematics and Science subjects preferred.',
      selection: 'Written Exam → Physical Fitness Test → Medical Examination → Merit List → Document Verification',
      physical: {
        height: 'Minimum 152 cm',
        weight: 'Minimum 45 kg',
        chest: 'Minimum 75 cm (with 5 cm expansion)',
        vision: '6/18 in better eye, 6/24 in worse eye correctable to 6/6',
        fitness: '1.6 km run in 8 minutes, 15 squats, 8 push-ups',
      },
      medical: 'Must meet Navy MR medical standards. Basic health requirements, no major disabilities.',
      examPattern: 'General Knowledge (30 questions), Mathematics (30 questions), Science (20 questions), English (20 questions) — 100 questions, 1 hour. No negative marking for MR.',
      syllabus: 'General Knowledge: India, Current Affairs, Sports. Mathematics: Basic Arithmetic, Algebra, Geometry. Science: Basic Physics, Chemistry. English: Grammar, Comprehension.',
      physicalTest: '1.6 km run, squats, push-ups. Qualifying in nature.',
      documents: ['10th Mark Sheet', 'Domicile Certificate', 'Caste Certificate', 'Character Certificate', 'Medical Certificate', 'Recent Photographs'],
      training: 'Basic military training followed by on-the-job training for specific roles.',
      career: 'Matric Recruit → Leading Rate → Petty Officer. Limited promotion opportunities compared to SSR/AA.',
      faqs: [
        { q: 'What is the minimum qualification?', a: 'Only 10th pass is required for MR entry.' },
        { q: 'Is there negative marking?', a: 'No negative marking for MR exam.' },
        { q: 'What roles are available?', a: 'Support roles like cook, steward, sanitary, and general duties.' },
        { q: 'Can I upgrade later?', a: 'Yes, through internal exams and promotions.' },
      ],
    },
  },
  'indian-coast-guard': {
    'navik-db': {
      name: 'Indian Coast Guard Navik (DB)',
      emblem: 'CGD',
      category: 'indian-coast-guard',
      categoryName: 'Indian Coast Guard',
      overview: 'Navik (Domestic Branch) entry into the Indian Coast Guard. Candidates serve in general duties, catering, and administrative roles aboard Coast Guard vessels and shore establishments.',
      eligibility: 'Candidates must have passed 10+2 from a recognized board.',
      ageLimit: '18 to 22 years (born between 1 Feb 2002 and 31 Jan 2006).',
      education: '10+2 with any stream from a recognized board. Minimum 50% marks aggregate.',
      selection: 'Written Exam → Physical Fitness Test → Medical Examination → Interview → Document Verification',
      physical: {
        height: 'Minimum 157 cm',
        weight: 'Proportionate to height',
        chest: 'Minimum 77 cm (with 5 cm expansion)',
        vision: '6/12 in better eye, 6/24 in worse eye correctable to 6/6',
        fitness: '1.6 km run in 7 minutes, 10 push-ups, 20 sit-ups, 6 chin-ups',
      },
      medical: 'Stringent Coast Guard medical standards. No color blindness, no chronic diseases, good physical and mental health.',
      examPattern: 'Mathematics (30 questions), Science (20 questions), English (25 questions), General Knowledge (25 questions) — 100 questions, 1 hour. Negative marking: 0.33 marks.',
      syllabus: 'Mathematics: Arithmetic, Algebra. Science: Basic Physics, Chemistry. English: Grammar, Vocabulary, Comprehension. General Knowledge: Current Affairs, History, Geography.',
      physicalTest: '1.6 km run, push-ups, sit-ups, chin-ups. All components are qualifying.',
      documents: ['10th Mark Sheet', '12th Mark Sheet', 'Domicile Certificate', 'Caste Certificate', 'Character Certificate', 'Medical Certificate', 'Recent Photographs'],
      training: 'Basic training at Indian Coast Guard Training Centre, followed by on-vessel training.',
      career: 'Navik → Leading Navik → Petty Officer → Chief Petty Officer → Master Chief Petty Officer',
      faqs: [
        { q: 'What is the role of Navik DB?', a: 'General duties, catering, storekeeping, and administrative tasks on ships.' },
        { q: 'Is swimming mandatory?', a: 'Swimming is part of the training curriculum.' },
        { q: 'Can women apply?', a: 'Currently, Navik DB is open for men only.' },
        { q: 'What is the posting location?', a: 'Postings across Coast Guard stations and ships throughout India.' },
      ],
    },
    yantrik: {
      name: 'Indian Coast Guard Yantrik',
      emblem: 'CGY',
      category: 'indian-coast-guard',
      categoryName: 'Indian Coast Guard',
      overview: 'Yantrik is the technical entry into the Indian Coast Guard for candidates with engineering/diploma backgrounds. Responsible for maintenance and operation of Coast Guard equipment.',
      eligibility: 'Candidates must have passed 10+2 with Physics, Chemistry, and Mathematics, plus a Diploma in relevant Engineering.',
      ageLimit: '18 to 22 years (born between 1 Feb 2002 and 31 Jan 2006).',
      education: '10+2 with PCM + Diploma in Mechanical/Electrical/Electronics/Telecommunication Engineering with minimum 60% marks.',
      selection: 'Written Exam → Physical Fitness Test → Medical Examination → Interview → Document Verification',
      physical: {
        height: 'Minimum 157 cm',
        weight: 'Proportionate to height',
        chest: 'Minimum 77 cm (with 5 cm expansion)',
        vision: '6/12 in better eye, 6/24 in worse eye correctable to 6/6',
        fitness: '1.6 km run in 7 minutes, 10 push-ups, 20 sit-ups, 6 chin-ups',
      },
      medical: 'Same stringent standards as Navik DB. Technical roles require excellent color vision and hearing.',
      examPattern: 'Engineering subjects (40 questions), General Knowledge (20 questions), English (20 questions), Mathematics (20 questions) — 100 questions, 1 hour.',
      syllabus: 'Engineering: Mechanical/Electrical/Electronics fundamentals. Mathematics: Algebra, Trigonometry. English: Grammar, Comprehension. GK: Current Affairs, Science & Tech.',
      physicalTest: '1.6 km run, push-ups, sit-ups, chin-ups. Qualifying.',
      documents: ['10th Mark Sheet', '12th Mark Sheet', 'Diploma Degree & Marksheets', 'Domicile Certificate', 'Caste Certificate', 'Character Certificate', 'Medical Certificate', 'Recent Photographs'],
      training: 'Technical training at Coast Guard Training Centre followed by on-the-job training on vessels.',
      career: 'Yantrik → Leading Yantrik → Petty Officer (Technical) → Chief Petty Officer (Technical)',
      faqs: [
        { q: 'Which engineering branches are eligible?', a: 'Mechanical, Electrical, Electronics, and Telecommunication Engineering.' },
        { q: 'Is diploma mandatory?', a: 'Yes, a three-year diploma in relevant engineering is required.' },
        { q: 'What is the work of Yantrik?', a: 'Maintenance and repair of engines, electrical systems, and electronic equipment.' },
        { q: 'Are postings at sea?', a: 'Yes, Yantriks serve on Coast Guard ships and shore establishments.' },
      ],
    },
  },
  'indian-army': {
    technical: {
      name: 'Indian Army Technical',
      emblem: 'IAT',
      category: 'indian-army',
      categoryName: 'Indian Army',
      overview: 'Technical entry into the Indian Army for candidates with a science background. Roles include engineering, signals, electronics, and mechanical maintenance in various Army corps.',
      eligibility: 'Candidates must have passed 10+2 with Physics, Chemistry, and Mathematics.',
      ageLimit: '17½ to 21 years (born between 1 Oct 2003 and 1 Apr 2007).',
      education: '10+2 with PCM with minimum 50% marks aggregate. Or three-year Diploma in Engineering with 60% marks.',
      selection: 'Written Exam → Physical Fitness Test → Medical Examination → Merit List → Document Verification',
      physical: {
        height: 'Minimum 163 cm (varies by region)',
        weight: 'Minimum 50 kg',
        chest: 'Minimum 77 cm (with 5 cm expansion)',
        vision: '6/6 in better eye, 6/12 in worse eye correctable to 6/6',
        fitness: '1.6 km run in 7 minutes, 10 push-ups, 10 sit-ups, 6 chin-ups',
      },
      medical: 'Must meet Army medical standards. Good physical and mental health, no color blindness, no chronic diseases.',
      examPattern: 'Physics (40 questions), Chemistry (30 questions), Mathematics (40 questions), English (15 questions), General Knowledge (15 questions) — 140 questions, 2 hours. Negative marking: 0.25.',
      syllabus: 'Physics: 11th & 12th standard NCERT. Chemistry: 11th & 12th standard NCERT. Mathematics: 11th & 12th standard NCERT. English: Grammar, Comprehension. GK: Current Affairs, Defence.',
      physicalTest: '1.6 km run in 7 minutes, 10 push-ups, 10 sit-ups, 6 chin-ups. Physical efficiency is qualifying.',
      documents: ['10th Mark Sheet', '12th Mark Sheet', 'Domicile Certificate', 'Caste Certificate', 'Character Certificate', 'Medical Certificate', 'Recent Photographs', 'Aadhaar Card'],
      training: 'Basic Military Training at Army Training Centres (24 weeks) followed by technical training at respective Corps Schools.',
      career: 'Soldier Technical → Naik → Havaldar → Junior Commissioned Officer → Commissioned Officer (limited)',
      faqs: [
        { q: 'Can diploma holders apply?', a: 'Yes, three-year engineering diploma holders can apply for Technical entry.' },
        { q: 'What is the height requirement?', a: 'Minimum 163 cm (varies for different regions and tribes).' },
        { q: 'Is there a physical test?', a: 'Yes, physical fitness test is mandatory and qualifying.' },
        { q: 'What corps can I join?', a: 'Corps of Engineers, Signals, EME, and Army Ordnance Corps.' },
      ],
    },
    'clerk-store-keeper': {
      name: 'Indian Army Clerk / Store Keeper',
      emblem: 'CLK',
      category: 'indian-army',
      categoryName: 'Indian Army',
      overview: 'Clerk and Store Keeper positions in the Indian Army handle administrative, accounting, and inventory management tasks. Suitable for candidates with good typing and computer skills.',
      eligibility: 'Candidates must have passed 10+2 with any stream from a recognized board.',
      ageLimit: '17½ to 23 years (born between 1 Oct 2001 and 1 Apr 2007).',
      education: '10+2 with minimum 60% marks aggregate (50% for reserved categories). Typing speed of 40 WPM in Hindi or 35 WPM in English.',
      selection: 'Written Exam → Physical Fitness Test → Typing Test → Medical Examination → Document Verification',
      physical: {
        height: 'Minimum 162 cm',
        weight: 'Minimum 50 kg',
        chest: 'Minimum 77 cm (with 5 cm expansion)',
        vision: '6/12 in better eye, 6/18 in worse eye correctable to 6/6',
        fitness: '1.6 km run in 7 minutes, 10 push-ups, 10 sit-ups',
      },
      medical: 'General Army medical standards. Good health, no chronic conditions.',
      examPattern: 'General Knowledge (20 questions), Mathematics (20 questions), English (20 questions), Hindi (10 questions), Computer Basics (10 questions) — 80 questions, 1.5 hours.',
      syllabus: 'GK: Current Affairs, History, Geography. Mathematics: Arithmetic, Algebra. English: Grammar, Comprehension. Computer: MS Office, Internet basics. Hindi: Grammar, Composition.',
      physicalTest: '1.6 km run in 7 minutes, push-ups, sit-ups. Qualifying.',
      documents: ['10th Mark Sheet', '12th Mark Sheet', 'Typing Certificate', 'Domicile Certificate', 'Caste Certificate', 'Character Certificate', 'Recent Photographs'],
      training: 'Basic Military Training (24 weeks) followed by specialized clerical training at Army Clerk Training School.',
      career: 'Soldier Clerk → Naik → Havaldar → JCO. Administrative career path with regular promotions.',
      faqs: [
        { q: 'What typing speed is required?', a: '40 WPM in Hindi or 35 WPM in English.' },
        { q: 'Is computer knowledge needed?', a: 'Basic computer knowledge is essential for the role.' },
        { q: 'What is the work environment?', a: 'Office-based work in Army establishments and headquarters.' },
        { q: 'Can I be posted in field areas?', a: 'Yes, clerks are posted in both peace and field areas.' },
      ],
    },
    'general-duty': {
      name: 'Indian Army General Duty',
      emblem: 'GD',
      category: 'indian-army',
      categoryName: 'Indian Army',
      overview: 'General Duty (GD) is the backbone of the Indian Army soldier recruitment. Candidates are trained for combat and support roles across all Army regiments.',
      eligibility: 'Candidates must have passed 10th or 12th standard from a recognized board.',
      ageLimit: '17½ to 21 years (born between 1 Oct 2003 and 1 Apr 2007).',
      education: '10th pass (45% marks) or 12th pass (40% marks) depending on region and notification.',
      selection: 'Written Exam → Physical Fitness Test → Medical Examination → Merit List → Document Verification',
      physical: {
        height: 'Minimum 166 cm (varies by region)',
        weight: 'Minimum 50 kg',
        chest: 'Minimum 77 cm (with 5 cm expansion)',
        vision: '6/6 in better eye, 6/12 in worse eye',
        fitness: '1.6 km run in 7 minutes, 10 push-ups, 10 sit-ups, 6 chin-ups',
      },
      medical: 'Stringent Army medical standards for GD soldiers. Perfect vision in one eye, good overall health.',
      examPattern: 'General Knowledge (25 questions), Mathematics (25 questions), Science (15 questions), Reasoning (15 questions), English (20 questions) — 100 questions, 1.5 hours.',
      syllabus: 'GK: Current Affairs, Defence, Sports. Mathematics: Arithmetic, Algebra. Science: Basic Physics & Chemistry. Reasoning: Verbal, Non-verbal. English: Grammar, Comprehension.',
      physicalTest: '1.6 km run, push-ups, sit-ups, chin-ups. Pull-ups and balance test also conducted.',
      documents: ['10th Mark Sheet', '12th Mark Sheet (if applicable)', 'Domicile Certificate', 'Caste Certificate', 'Character Certificate', 'Medical Certificate', 'Recent Photographs'],
      training: '48 weeks of Basic Military Training at various Regimental Training Centres across India.',
      career: 'Soldier GD → Naik → Havaldar → Junior Commissioned Officer. Opportunity to join special forces.',
      faqs: [
        { q: 'What is the minimum height for GD?', a: '166 cm for general category, varies for different regions.' },
        { q: 'Can I join special forces from GD?', a: 'Yes, outstanding soldiers can volunteer for special forces selection.' },
        { q: 'Is 12th required?', a: '10th pass is minimum; 12th gives advantage in merit.' },
        { q: 'What is the salary?', a: 'As per 7th Pay Commission with allowances for field postings.' },
      ],
    },
    tradesman: {
      name: 'Indian Army Tradesman',
      emblem: 'TRD',
      category: 'indian-army',
      categoryName: 'Indian Army',
      overview: 'Tradesman entry in the Indian Army is for candidates skilled in various trades such as cooking, tailoring, carpentry, plumbing, electrical work, and other vocational skills.',
      eligibility: 'Candidates must have passed 8th or 10th standard from a recognized board.',
      ageLimit: '17½ to 23 years (born between 1 Oct 2001 and 1 Apr 2007).',
      education: '8th pass for most trades. 10th pass for certain specialized trades. Relevant trade certificate preferred.',
      selection: 'Written Exam → Physical Fitness Test → Trade Test → Medical Examination → Document Verification',
      physical: {
        height: 'Minimum 160 cm',
        weight: 'Minimum 48 kg',
        chest: 'Minimum 75 cm (with 5 cm expansion)',
        vision: '6/12 in better eye, 6/18 in worse eye',
        fitness: '1.6 km run in 8 minutes, 8 push-ups, 8 sit-ups',
      },
      medical: 'General Army medical standards appropriate for trade roles.',
      examPattern: 'General Knowledge (20 questions), Mathematics (15 questions), General Science (15 questions), Trade-specific (30 questions) — 80 questions, 1 hour.',
      syllabus: 'GK: Current Affairs, General Awareness. Mathematics: Basic Arithmetic. Science: Everyday Science. Trade: Subject related to specific trade applied for.',
      physicalTest: '1.6 km run, push-ups, sit-ups. Lower standards compared to GD.',
      documents: ['Educational Certificates', 'Trade Certificate (ITI preferred)', 'Domicile Certificate', 'Caste Certificate', 'Character Certificate', 'Recent Photographs'],
      training: 'Basic Military Training (24 weeks) followed by trade-specific training at respective Army Trade Schools.',
      career: 'Soldier Tradesman → Naik → Havaldar. Opportunity to learn new skills and upgrade trades.',
      faqs: [
        { q: 'What trades are available?', a: 'Cooking, Tailoring, Carpentry, Plumbing, Electrical, Mason, Painter, and more.' },
        { q: 'Is ITI mandatory?', a: 'ITI certificate is preferred but not mandatory for all trades.' },
        { q: 'Can I change my trade later?', a: 'Trade changes are limited but possible through internal examinations.' },
        { q: 'What is the promotion timeline?', a: 'Promotions based on time scale and performance, typically 5-10 years for Naik.' },
      ],
    },
  },
};

export default function CoursePage() {
  const { category, course } = useParams();
  const catData = COURSE_DETAILS[category];
  const courseData = catData?.[course];

  if (!courseData) {
    return (
      <div className="course-page section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '20px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem' }}>Course Not Found</h2>
        <p style={{ color: 'var(--clr-white-50)' }}>The course you're looking for doesn't exist.</p>
        <Link to="/" className="btn-primary">Back to Home</Link>
      </div>
    );
  }

  const sections = [
    { id: 'overview', label: 'Course Overview', content: courseData.overview, type: 'text' },
    { id: 'eligibility', label: 'Eligibility Criteria', content: courseData.eligibility, type: 'text' },
    { id: 'age', label: 'Age Limit', content: courseData.ageLimit, type: 'text' },
    { id: 'education', label: 'Educational Qualification', content: courseData.education, type: 'text' },
    { id: 'selection', label: 'Selection Process', content: courseData.selection, type: 'text' },
    { id: 'physical', label: 'Physical Standards', type: 'table', data: courseData.physical },
    { id: 'medical', label: 'Medical Standards', content: courseData.medical, type: 'text' },
    { id: 'exam', label: 'Exam Pattern', content: courseData.examPattern, type: 'text' },
    { id: 'syllabus', label: 'Syllabus', content: courseData.syllabus, type: 'text' },
    { id: 'physicaltest', label: 'Physical Test Details', content: courseData.physicalTest, type: 'text' },
    { id: 'documents', label: 'Required Documents', content: courseData.documents, type: 'list' },
    { id: 'training', label: 'Training Information', content: courseData.training, type: 'text' },
    { id: 'career', label: 'Career Opportunities', content: courseData.career, type: 'text' },
    { id: 'faqs', label: 'Frequently Asked Questions', content: courseData.faqs, type: 'faqs' },
  ];

  return (
    <div className="course-page section" style={{ paddingTop: '120px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div className="cat-breadcrumb">
          <Link to="/" className="cat-breadcrumb-link">Home</Link>
          <span className="cat-breadcrumb-sep">/</span>
          <Link to={`/courses/${courseData.category}`} className="cat-breadcrumb-link">{courseData.categoryName}</Link>
          <span className="cat-breadcrumb-sep">/</span>
          <span className="cat-breadcrumb-current">{courseData.name}</span>
        </div>

        {/* Hero */}
        <div className="cat-hero">
          <div className="cat-emblem">{courseData.emblem}</div>
          <h1 className="cat-title">{courseData.name}</h1>
          <p className="cat-desc">{courseData.overview}</p>
        </div>

        {/* Navigation tabs */}
        <div className="course-detail-nav">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="course-detail-nav-link">{s.label}</a>
          ))}
        </div>

        {/* Sections */}
        <div className="course-detail-content">
          {sections.map((s) => (
            <div key={s.id} id={s.id} className="course-detail-block">
              <h2 className="detail-block-title">{s.label}</h2>

              {s.type === 'text' && (
                <p className="detail-block-text">{s.content}</p>
              )}

              {s.type === 'table' && s.data && (
                <div className="detail-table">
                  {Object.entries(s.data).map(([key, val]) => (
                    <div key={key} className="detail-table-row">
                      <span className="detail-table-label">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                      <span className="detail-table-value">{val}</span>
                    </div>
                  ))}
                </div>
              )}

              {s.type === 'list' && s.content && (
                <ul className="detail-list">
                  {s.content.map((item, i) => (
                    <li key={i} className="detail-list-item">{item}</li>
                  ))}
                </ul>
              )}

              {s.type === 'faqs' && s.content && (
                <div className="detail-faqs">
                  {s.content.map((faq, i) => (
                    <details key={i} className="detail-faq">
                      <summary className="detail-faq-q">{faq.q}</summary>
                      <p className="detail-faq-a">{faq.a}</p>
                    </details>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Apply CTA */}
        <div className="course-detail-cta">
          <h3>Ready to Start Your Journey?</h3>
          <p>Contact us today for comprehensive coaching and guidance.</p>
          <a href="/#contact" className="btn-primary" style={{ marginTop: '16px' }}>Apply Now</a>
        </div>
      </div>
    </div>
  );
}
