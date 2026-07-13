export interface Course {
  id: string;
  name: string;
  fullName: string;
  duration: string;
  feesGovt: string;
  feesPrivate: string;
  entranceExam: string[];
  eligibility: string;
  difficulty: "High" | "Medium" | "Low";
  careerRoles: string[];
  description: string;
  pros: string[];
  cons: string[];
  category: "Medical" | "Allied Health" | "Research/Biotech" | "Alternative Medicine";
  lastUpdated: string;
}

export interface College {
  id: string;
  name: string;
  type: "Government" | "Private" | "Deemed";
  location: string;
  established: number;
  coursesOffered: string[];
  annualFees: string;
  rating: number;
  isSponsored: boolean;
  sponsoredTagline?: string;
  imageUrl: string;
  contactNumber: string;
  website: string;
  lastUpdated: string;
}

export interface Exam {
  id: string;
  name: string;
  fullName: string;
  conductingBody: string;
  examDate: string;
  applicationDeadline: string;
  mode: string;
  frequency: string;
  eligibility: string;
  pattern: string;
  officialWebsite: string;
  lastUpdated: string;
}

export interface CareerPath {
  id: string;
  title: string;
  averageSalary: string;
  growthRate: "High" | "Steady" | "Moderate";
  difficulty: "High" | "Medium" | "Low";
  educationRequired: string;
  topRecruiters: string[];
  outlook: string;
  jobRoleDescription: string;
  lastUpdated: string;
}

export interface Scholarship {
  id: string;
  name: string;
  provider: string;
  amount: string;
  eligibility: string;
  closingDate: string;
  isClosingSoon: boolean;
  applyLink: string;
  description: string;
  lastUpdated: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  readTime: string;
  publishDate: string;
  tags: string[];
  imageUrl: string;
  category: string;
}

export const COURSES: Course[] = [
  {
    id: "mbbs",
    name: "MBBS",
    fullName: "Bachelor of Medicine, Bachelor of Surgery",
    duration: "5.5 Years (including 1 Year compulsory rotatory internship)",
    feesGovt: "₹5,000 - ₹50,000 per year",
    feesPrivate: "₹12 Lakhs - ₹25 Lakhs per year",
    entranceExam: ["NEET-UG"],
    eligibility: "10+2 with Physics, Chemistry, Biology, and English (minimum 50% aggregate for General, 40% for OBC/SC/ST)",
    difficulty: "High",
    careerRoles: ["General Physician", "Medical Officer", "Surgeon (after MS)", "Physician (after MD)", "Public Health Specialist"],
    description: "The gold standard of medical education in India and globally. MBBS teaches students about human anatomy, physiology, pharmacology, pathology, and clinical medicine. It requires tremendous dedication, study, and high scores in the national NEET-UG exam.",
    pros: ["Highest social prestige and job security", "Limitless specialization pathways (MD/MS/MCh)", "High lifelong earning potential", "Direct positive impact on human lives"],
    cons: ["Very long duration of study & specialized training", "Extremely competitive entry criteria", "High work stress and demanding schedules"],
    category: "Medical",
    lastUpdated: "June 15, 2026"
  },
  {
    id: "bds",
    name: "BDS",
    fullName: "Bachelor of Dental Surgery",
    duration: "5 Years (including 1 Year internship)",
    feesGovt: "₹15,000 - ₹60,000 per year",
    feesPrivate: "₹3 Lakhs - ₹8 Lakhs per year",
    entranceExam: ["NEET-UG"],
    eligibility: "10+2 with PCB (minimum 50% marks, NEET qualified)",
    difficulty: "High",
    careerRoles: ["Dentist", "Dental Surgeon", "Prosthodontist (after MDS)", "Orthodontist", "Oral Maxillofacial Surgeon"],
    description: "The primary degree for dental practitioners. It covers aspects of dental health, surgery, oral hygiene, and treatment of various maxillofacial disorders. BDS is ideal for students who want a surgical and practical hand-on career with more regulated working hours than MBBS.",
    pros: ["Good option for starting an independent private clinic", "More balanced work-life compared to MBBS", "Relatively shorter path to starting a practice"],
    cons: ["Saturated market in tier-1 cities", "Initial equipment/clinic setup costs are high"],
    category: "Medical",
    lastUpdated: "June 20, 2026"
  },
  {
    id: "bams",
    name: "BAMS",
    fullName: "Bachelor of Ayurvedic Medicine and Surgery",
    duration: "5.5 Years (including 1 Year internship)",
    feesGovt: "₹10,000 - ₹40,000 per year",
    feesPrivate: "₹2 Lakhs - ₹5 Lakhs per year",
    entranceExam: ["NEET-UG"],
    eligibility: "10+2 with PCB (minimum 50% marks, NEET qualified)",
    difficulty: "Medium",
    careerRoles: ["Ayurveda Doctor", "Panchakarma Specialist", "Ayurvedic Pharmacist", "Research Scientist", "Wellness Advisor"],
    description: "A professional degree integrating traditional Indian Ayurvedic medicine with modern medical science. BAMS teaches holistic health, natural therapies, and pharmacology of herbal medicines, rapidly growing in demand due to global wellness shifts.",
    pros: ["Rising global and domestic demand for alternative medicine", "Government-backed integration in primary health centers", "Fewer side effects, highly trusted for chronic illness"],
    cons: ["Struggle for recognition among pure allopathic practitioners in some regions", "Lower initial pay scales in comparison to MBBS"],
    category: "Alternative Medicine",
    lastUpdated: "May 10, 2026"
  },
  {
    id: "bvsc",
    name: "BVSc & AH",
    fullName: "Bachelor of Veterinary Science and Animal Husbandry",
    duration: "5.5 Years (including 1 Year compulsory internship)",
    feesGovt: "₹10,000 - ₹30,000 per year",
    feesPrivate: "₹1.5 Lakhs - ₹5 Lakhs per year",
    entranceExam: ["NEET-UG", "State Entrance Exams"],
    eligibility: "10+2 with PCB and English (minimum 50% aggregate)",
    difficulty: "High",
    careerRoles: ["Veterinary Surgeon", "Animal Nutritionist", "Livestock Inspector", "Zoo Veterinarian", "Veterinary Consultant"],
    description: "A highly rewarding career path focused on animal health, anatomy, surgery, breeding, and pathology. Covers livestock management, companion animals, wildlife medicine, and public health regarding zoonotic diseases.",
    pros: ["Outstanding employment rate in govt. veterinary hospitals & milk cooperatives", "Great satisfaction working with animals", "Relatively low competition compared to MBBS"],
    cons: ["Physically demanding and hazard-prone work", "Requires deep empathy and physical resilience"],
    category: "Medical",
    lastUpdated: "April 28, 2026"
  },
  {
    id: "bpt",
    name: "BPT",
    fullName: "Bachelor of Physiotherapy",
    duration: "4.5 Years (including 6 Months internship)",
    feesGovt: "₹20,000 - ₹50,000 per year",
    feesPrivate: "₹1 Lakh - ₹3.5 Lakhs per year",
    entranceExam: ["CUET-UG", "State CET", "University Specific Exams"],
    eligibility: "10+2 with PCB (minimum 50% aggregate)",
    difficulty: "Medium",
    careerRoles: ["Physiotherapist", "Sports Rehab Specialist", "Cardiopulmonary Therapist", "Osteopath", "Ergonomics Consultant"],
    description: "An allied healthcare profession specializing in physical rehabilitation, movement science, and therapeutic exercise. Physiotherapists help patients recover from stroke, sports injuries, surgeries, and chronic musculoskeletal pain.",
    pros: ["Independent clinical practice without needing a medical license (Dr. prefix used in some regions)", "Strong demand in sports organizations, fitness centers, and geriatric homes", "No hard dependency on NEET for admission"],
    cons: ["Physically exhausting, requires high manual skill and patience", "Average starting salaries in hospitals can be low"],
    category: "Allied Health",
    lastUpdated: "July 01, 2026"
  },
  {
    id: "bpharm",
    name: "B.Pharm",
    fullName: "Bachelor of Pharmacy",
    duration: "4 Years",
    feesGovt: "₹15,000 - ₹40,000 per year",
    feesPrivate: "₹80,000 - ₹2 Lakhs per year",
    entranceExam: ["CUET-UG", "State CET", "MHT-CET", "WBJEE"],
    eligibility: "10+2 with PCB or PCM (minimum 45%-50% aggregate)",
    difficulty: "Medium",
    careerRoles: ["Drug Inspector", "Pharmacist", "Clinical Research Associate", "Formulation Scientist", "Medical Writer", "Pharmaceutical Sales Manager"],
    description: "The gateway to the pharmaceutical industry. B.Pharm focuses on biochemistry, drug manufacturing, pharmacology, drug analysis, and retail pharmacy. It opens up lucrative paths in research, industrial manufacture, quality assurance, and state-level regulatory boards.",
    pros: ["Incredibly diverse range of job profiles (industry, research, marketing, govt)", "High growth sector (India is the 'Pharmacy of the World')", "Option to launch a retail or wholesale pharmacy business immediately"],
    cons: ["Starting salaries for freshers in sales or manufacturing are quite modest", "Heavy emphasis on chemistry memorization"],
    category: "Allied Health",
    lastUpdated: "June 25, 2026"
  },
  {
    id: "bsc-biotech",
    name: "B.Sc. Biotechnology",
    fullName: "Bachelor of Science in Biotechnology",
    duration: "3 Years",
    feesGovt: "₹5,000 - ₹25,000 per year",
    feesPrivate: "₹50,000 - ₹1.5 Lakhs per year",
    entranceExam: ["CUET-UG", "State Entrance Exams", "Merit-based admission"],
    eligibility: "10+2 with Physics, Chemistry, Biology (minimum 50% marks)",
    difficulty: "Medium",
    careerRoles: ["Research Analyst", "Lab Technician", "Biotech Product Specialist", "Quality Control Analyst", "Geneticist Assist"],
    description: "An academic and applied science degree focusing on using biological systems, living organisms, or derivatives to develop products (vaccines, genetically modified crops, bio-fuels, enzymes). Heavily lab-oriented and highly scientific.",
    pros: ["Fascinating, cutting-edge science (CRISPR, gene editing, mRNA technology)", "Great global opportunities for higher studies (MS/PhD)", "Typically lower tuition fees"],
    cons: ["Strictly requires a Master's or PhD for high-paying core research roles", "Fewer high-paying jobs in India at the undergraduate level"],
    category: "Research/Biotech",
    lastUpdated: "June 05, 2026"
  },
  {
    id: "bsc-nursing",
    name: "B.Sc. Nursing",
    fullName: "Bachelor of Science in Nursing",
    duration: "4 Years",
    feesGovt: "₹2,000 - ₹15,000 per year",
    feesPrivate: "₹60,000 - ₹1.8 Lakhs per year",
    entranceExam: ["NEET-UG", "AIIMS Nursing Exam", "State Exams", "Indian Army Nursing"],
    eligibility: "10+2 with PCB (minimum 45% aggregate and medically fit)",
    difficulty: "Medium",
    careerRoles: ["Staff Nurse", "Nursing Officer", "Military Nursing Officer", "Industrial Nurse", "Nurse Educator", "Clinical Researcher"],
    description: "A vital healthcare course preparing professionals to provide patient care, manage hospital administration, and assist in clinical operations. Nursing combines scientific knowledge, clinical procedures, and high empathy.",
    pros: ["Extremely high global demand (insanely fast path to working in UK, US, Canada, Gulf)", "Near 100% job placement immediately after graduation", "Excellent government pathways (Nursing Officers in AIIMS, Military Nursing Service)"],
    cons: ["High physical workload, overnight shifts, and emotional stress", "Sometimes faces hierarchical issues in traditional hospital setups"],
    category: "Allied Health",
    lastUpdated: "July 02, 2026"
  },
  {
    id: "bsc-psychology",
    name: "B.Sc. Psychology",
    fullName: "Bachelor of Science in Clinical Psychology / Psychology",
    duration: "3 Years",
    feesGovt: "₹3,000 - ₹20,000 per year",
    feesPrivate: "₹40,000 - ₹1.2 Lakhs per year",
    entranceExam: ["CUET-UG", "Merit-based admission"],
    eligibility: "10+2 from any stream (Science PCB/PCM preferred for B.Sc. Clinical Psychology, minimum 50% marks)",
    difficulty: "Low",
    careerRoles: ["Counselor", "Mental Health Practitioner", "HR Associate", "Research Assistant", "Clinical Psychologist (after M.Phil/PsyD)"],
    description: "The scientific study of the human mind and behavior. B.Sc. Psychology focuses heavily on cognitive processes, neuro-anatomy, clinical assessment tools, counseling methodologies, and industrial psychology.",
    pros: ["Fascinating insight into human behavior, self, and relationships", "Rapidly expanding relevance in corporates, schools, and private wellness", "No competitive PCB entrance stress like NEET"],
    cons: ["Cannot practice as a certified Clinical Psychologist without at least a Master's + RCI-approved M.Phil/PsyD", "Lower undergraduate salary prospects"],
    category: "Research/Biotech",
    lastUpdated: "May 15, 2026"
  }
];

export const COLLEGES: College[] = [
  {
    id: "aiims-delhi",
    name: "All India Institute of Medical Sciences (AIIMS)",
    type: "Government",
    location: "Ansari Nagar, New Delhi",
    established: 1956,
    coursesOffered: ["MBBS", "B.Sc. Nursing", "BPT"],
    annualFees: "₹1,628 (Excluding hostel and food)",
    rating: 4.9,
    isSponsored: false,
    imageUrl: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=600",
    contactNumber: "+91-11-26588500",
    website: "https://www.aiims.edu",
    lastUpdated: "July 05, 2026"
  },
  {
    id: "afmc-pune",
    name: "Armed Forces Medical College (AFMC)",
    type: "Government",
    location: "Wanowrie, Pune, Maharashtra",
    established: 1948,
    coursesOffered: ["MBBS", "B.Sc. Nursing"],
    annualFees: "₹25,000 (Fully subsidized by Indian Armed Forces service contract)",
    rating: 4.8,
    isSponsored: false,
    imageUrl: "https://images.unsplash.com/photo-1590105253874-423951079f30?auto=format&fit=crop&q=80&w=600",
    contactNumber: "+91-20-24022201",
    website: "https://afmc.nic.in",
    lastUpdated: "June 30, 2026"
  },
  {
    id: "kmc-manipal",
    name: "Kasturba Medical College (KMC)",
    type: "Private",
    location: "Manipal, Karnataka",
    established: 1953,
    coursesOffered: ["MBBS", "BDS", "BPT"],
    annualFees: "₹17,800,000 per year (Merit Seats)",
    rating: 4.7,
    isSponsored: true,
    sponsoredTagline: "Admissions open for 2026-27! NAAC A++ Rated with world-class medical simulation labs.",
    imageUrl: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=600",
    contactNumber: "+91-9243777733",
    website: "https://manipal.edu/kmc",
    lastUpdated: "July 11, 2026"
  },
  {
    id: "cmc-vellore",
    name: "Christian Medical College (CMC)",
    type: "Private",
    location: "Ida Scudder Road, Vellore, Tamil Nadu",
    established: 1900,
    coursesOffered: ["MBBS", "B.Sc. Nursing", "BPT"],
    annualFees: "₹52,000 (Subsidized trust college)",
    rating: 4.8,
    isSponsored: false,
    imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600",
    contactNumber: "+91-416-2281000",
    website: "https://www.cmch-vellore.edu",
    lastUpdated: "June 18, 2026"
  },
  {
    id: "jipmer-puducherry",
    name: "Jawaharlal Institute of Postgraduate Medical Education & Research (JIPMER)",
    type: "Government",
    location: "Dhanvantari Nagar, Puducherry",
    established: 1964,
    coursesOffered: ["MBBS", "B.Sc. Nursing"],
    annualFees: "₹7,620 (Excluding clinical security deposits)",
    rating: 4.7,
    isSponsored: false,
    imageUrl: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600",
    contactNumber: "+91-413-2296000",
    website: "https://jipmer.edu.in",
    lastUpdated: "May 25, 2026"
  },
  {
    id: "dy-patil-pune",
    name: "Dr. D.Y. Patil Medical College & Research Centre",
    type: "Deemed",
    location: "Pimpri, Pune, Maharashtra",
    established: 1996,
    coursesOffered: ["MBBS", "BDS", "B.Pharm"],
    annualFees: "₹2,500,000 per year",
    rating: 4.3,
    isSponsored: true,
    sponsoredTagline: "Premium medical infrastructure, multi-specialty hospital training & state-of-the-art campus.",
    imageUrl: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=600",
    contactNumber: "+91-20-27805000",
    website: "https://medical.dpu.edu.in",
    lastUpdated: "July 10, 2026"
  },
  {
    id: "bhu-varanasi",
    name: "Banaras Hindu University (IMS-BHU)",
    type: "Government",
    location: "Varanasi, Uttar Pradesh",
    established: 1960,
    coursesOffered: ["MBBS", "BAMS", "B.Sc. Nursing"],
    annualFees: "₹14,000 per year",
    rating: 4.6,
    isSponsored: false,
    imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=600",
    contactNumber: "+91-542-2367568",
    website: "https://www.bhu.ac.in/ims",
    lastUpdated: "June 12, 2026"
  },
  {
    id: "amrita-pharmacy",
    name: "Amrita School of Pharmacy",
    type: "Deemed",
    location: "AIMS Campus, Kochi, Kerala",
    established: 1997,
    coursesOffered: ["B.Pharm"],
    annualFees: "₹1,80,000 per year",
    rating: 4.5,
    isSponsored: true,
    sponsoredTagline: "NIRF Top 15 ranked pharmacy school with premium placement records in global pharma.",
    imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600",
    contactNumber: "+91-484-2851234",
    website: "https://amrita.edu",
    lastUpdated: "July 09, 2026"
  }
];

export const EXAMS: Exam[] = [
  {
    id: "neet-ug",
    name: "NEET-UG",
    fullName: "National Eligibility cum Entrance Test (Undergraduate)",
    conductingBody: "National Testing Agency (NTA)",
    examDate: "May 3, 2026 (Annual)",
    applicationDeadline: "March 9, 2026",
    mode: "Offline (Pen and Paper - OMR sheet based)",
    frequency: "Once a year",
    eligibility: "Completed 17 years of age on or before December 31st of the admission year. Passed 10+2 with Physics, Chemistry, Biology/Biotech, and English as core subjects with minimum 50% for General and 40% for Reserved categories.",
    pattern: "200 multiple-choice questions (180 to be answered) spanning Physics (45), Chemistry (45), and Biology (Botany + Zoology) (90). Total marks: 720. Marks scheme: +4 for correct, -1 for incorrect. Duration: 3 hours 20 minutes.",
    officialWebsite: "https://exams.nta.ac.in/NEET-UG",
    lastUpdated: "July 01, 2026"
  },
  {
    id: "cuet-ug",
    name: "CUET-UG",
    fullName: "Common University Entrance Test (Undergraduate)",
    conductingBody: "National Testing Agency (NTA)",
    examDate: "May 15 - May 31, 2026",
    applicationDeadline: "April 5, 2026",
    mode: "Computer-Based Test (CBT) & Pen-Paper Hybrid",
    frequency: "Once a year",
    eligibility: "No strict age limit. Candidates who have passed or are appearing in 10+2 are eligible. University-specific rules apply based on mapping of domains (e.g. PCB mapping for Biotechnology).",
    pattern: "Multiple Choice Questions based on Class 12 syllabus of specific subjects (Physics, Chemistry, Biology, English). Section 1A: Languages, Section 2: Domain Subjects, Section 3: General Test.",
    officialWebsite: "https://exams.nta.ac.in/CUET-UG",
    lastUpdated: "July 01, 2026"
  },
  {
    id: "aiims-nursing",
    name: "AIIMS B.Sc. Nursing Entrance",
    fullName: "AIIMS B.Sc. (Hons) Nursing Entrance Exam",
    conductingBody: "All India Institute of Medical Sciences, New Delhi",
    examDate: "June 13, 2026",
    applicationDeadline: "April 20, 2026",
    mode: "Computer-Based Test (CBT)",
    frequency: "Once a year",
    eligibility: "Only female candidates are eligible for B.Sc. Hons Nursing. Must have completed 17 years, and passed 10+2 with PCB and English securing a minimum of 55% aggregate.",
    pattern: "100 multiple-choice questions. Physics (30), Chemistry (30), Biology (30), General Knowledge (10). Negative marking: -1/3 for each wrong answer.",
    officialWebsite: "https://aiimsexams.ac.in",
    lastUpdated: "May 20, 2026"
  }
];

export const CAREER_PATHS: CareerPath[] = [
  {
    id: "clinical-doctor",
    title: "Clinical Medical Doctor (Allopathy)",
    averageSalary: "₹8 Lakhs - ₹35 Lakhs+ per annum",
    growthRate: "High",
    difficulty: "High",
    educationRequired: "MBBS (mandatory) followed by MD/MS (highly recommended for specialization) + MCI/NMC Registration.",
    topRecruiters: ["Apollo Hospitals", "Fortis Healthcare", "Max Healthcare", "AIIMS/Govt. Hospitals", "Independent Private Clinic"],
    outlook: "The demand for healthcare professionals is virtually inelastic. With a growing population, increasing insurance penetration, and medical tourism boom in Asia, specialization (Cardiology, Oncology, Pediatrics) yields outstanding growth.",
    jobRoleDescription: "Diagnose human illnesses, perform physical examinations, prescribe medications, interpret medical diagnostics (X-ray, MRI, blood reports), perform surgeries, and coordinate preventive public health measures.",
    lastUpdated: "July 04, 2026"
  },
  {
    id: "veterinarian",
    title: "Veterinary Doctor",
    averageSalary: "₹4.5 Lakhs - ₹15 Lakhs+ per annum",
    growthRate: "Steady",
    difficulty: "High",
    educationRequired: "BVSc & AH (mandatory) + State Veterinary Council Registration. Specialization (MVSc) increases hiring rates in pet clinics and food safety bodies.",
    topRecruiters: ["State Animal Husbandry Departments", "Amul & Mother Dairy cooperatives", "Royal Canin & Pet Food majors", "Wildlife Sanctuaries & Zoos", "Private Pet Hospitals & Care Centers"],
    outlook: "The pet ownership trend has experienced an exponential rise in major urban cities. Additionally, the organic animal husbandry, poultry, and dairy farming sectors require continuous clinical surveillance, making veterinary science highly secure.",
    jobRoleDescription: "Treat sick and injured animals, vaccinate pets and farm animals, perform surgeries, advise owners on animal welfare/breeding/nutrition, and handle governmental regulations on animal quarantine and disease control.",
    lastUpdated: "June 24, 2026"
  },
  {
    id: "biotech-scientist",
    title: "Biotechnology Research Scientist",
    averageSalary: "₹5 Lakhs - ₹22 Lakhs+ per annum",
    growthRate: "High",
    difficulty: "High",
    educationRequired: "B.Sc./B.Tech in Biotechnology, followed by M.Sc./M.Tech, and a PhD (essential for independent principal investigator roles).",
    topRecruiters: ["Biocon", "Serum Institute of India", "Dr. Reddy's Laboratories", "CSIR Labs", "ICMR Labs", "Syngene International"],
    outlook: "Global biotech is booming due to the post-pandemic focus on immunology, recombinant vaccines, agricultural biotechnology (drought-resistant seeds), and personal medicine. Research hubs in Bangalore, Pune, and Hyderabad are hiring actively.",
    jobRoleDescription: "Conduct complex laboratory experiments, analyze protein/DNA structures, design assays, develop biosimilar medicines, isolate molecular compounds, document FDA/patent clinical study files, and present papers.",
    lastUpdated: "June 11, 2026"
  },
  {
    id: "physiotherapist",
    title: "Physiotherapist & Sports Rehab Lead",
    averageSalary: "₹3 Lakhs - ₹12 Lakhs per annum",
    growthRate: "Steady",
    difficulty: "Medium",
    educationRequired: "BPT (mandatory) + MPT (Master of Physiotherapy in Sports, Orthopedics, or Neurology for premium roles).",
    topRecruiters: ["Sports Authority of India (SAI)", "IPL/ISL Sports Clubs", "Rehabilitation clinics", "Specialty Orthopedic Hospitals", "Home Care service portals"],
    outlook: "With increasing sports leagues, expanding geriatric care requirements, and a general desk-job driven sedentary lifestyle, the need for rehabilitation, postural ergonomics, and muscle recovery specialists is expanding immensely.",
    jobRoleDescription: "Formulate personalized movement rehabilitation programs, perform manual therapies, use heat/cold/electrical stimulators, treat physical blockages, and guide patients on ergonomics.",
    lastUpdated: "July 01, 2026"
  }
];

export const SCHOLARSHIPS: Scholarship[] = [
  {
    id: "loreal-women-science",
    name: "L'Oréal India 'For Young Women in Science' Scholarship",
    provider: "L'Oréal India",
    amount: "₹2,50,000 for the entire graduation course",
    eligibility: "Only female candidates who passed 10+2 Science (PCB/PCM) with a minimum 85% aggregate in 2026. Annual family income must be under ₹6,00,000.",
    closingDate: "August 31, 2026",
    isClosingSoon: true,
    applyLink: "https://www.loreal.com/en/india",
    description: "Launched to encourage young women in India to build careers in science, this scholarship provides financial aid to cover tuition, hostel, and textbook expenses for science-based undergraduate courses.",
    lastUpdated: "July 11, 2026"
  },
  {
    id: "tata-trust-medical",
    name: "Tata Trusts Medical and Healthcare Scholarship",
    provider: "Tata Trusts",
    amount: "Up to 50% - 100% of the tuition fee",
    eligibility: "Students enrolled in MBBS, BDS, BAMS, BHMS, or Allied Health degrees in recognized colleges. Must have scored at least 60% in previous qualifying exam.",
    closingDate: "August 20, 2026",
    isClosingSoon: true,
    applyLink: "https://www.tatatrusts.org",
    description: "Provides critical economic assistance to highly meritorious students pursuing expensive medical and paramedical disciplines across India.",
    lastUpdated: "July 09, 2026"
  },
  {
    id: "hdfc-badhte-kadam",
    name: "HDFC Bank Badhte Kadam Scholarship",
    provider: "HDFC Bank (CSR initiative)",
    amount: "₹30,000 to ₹1,00,000 per year",
    eligibility: "Indian students in professional degree programs (including medical/nursing/allied health). Annual family income less than ₹6,00,000. Preference to families facing crisis.",
    closingDate: "August 15, 2026",
    isClosingSoon: true,
    applyLink: "https://www.hdfcbank.com",
    description: "Designed to provide financial cushioning to students belonging to weaker sections of society so they do not drop out of professional higher education.",
    lastUpdated: "July 05, 2026"
  },
  {
    id: "cbse-single-girl",
    name: "CBSE Single Girl Child Scholarship",
    provider: "Central Board of Secondary Education",
    amount: "₹500 per month for 2 years (Grades 11 and 12)",
    eligibility: "Only girl child of parents, who passed Class 10 from CBSE with 60% or more marks, and is continuing education in classes 11 & 12 in CBSE school.",
    closingDate: "September 15, 2026",
    isClosingSoon: false,
    applyLink: "https://www.cbse.gov.in",
    description: "A government initiative to support families who invest in educating their single daughter, reducing drop-outs between standard 10 and 12.",
    lastUpdated: "July 01, 2026"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "prep-neet-2027",
    title: "How to Prepare for NEET 2027: A Strategic Subject-Wise Guide",
    excerpt: "Cracking NEET requires more than hard work. Discover why active recall, NCERT reading routines, and structured mock test patterns hold the key to a 650+ score.",
    content: `Preparing for the National Eligibility cum Entrance Test (NEET) is a rigorous journey that tests both endurance and academic mastery. With over 20 Lakh students vying for a limited number of government MBBS seats, a scientific, structured strategy is essential.

### 1. Biology: The Foundation (360/720 Marks)
Biology represents 50% of the NEET score. Over 95% of questions are derived directly from the NCERT Class 11 and 12 textbooks.
- **Micro-Reading:** Read between the lines. Pay extreme attention to summary boxes, diagram labels, and footnotes.
- **Active Recall:** After reading a chapter (e.g., Plant Physiology), close the book and write down key concepts on a blank sheet from memory.
- **Avoid Over-Diversification:** Rely strictly on NCERT. Do not read multiple heavy postgraduate level reference books; they clutter working memory.

### 2. Chemistry: The Score Booster (180/720 Marks)
Chemistry is often divided into three sections, each requiring a distinct approach:
- **Physical Chemistry:** Treat it like physics. Focus on concepts, build a formula card, and practice numerical questions daily.
- **Organic Chemistry:** Create a separate 'Named Reactions' notebook. Understand mechanism pathways, specifically electrophilic substitution and nucleophilic addition.
- **Inorganic Chemistry:** Treat it like Biology. Direct NCERT facts, block properties, coordination compound isomers, and periodic trends must be memorized thoroughly.

### 3. Physics: The Rank Maker (180/720 Marks)
Many PCB students suffer from 'physics-phobia', which severely pulls down their rank. Physics is the differentiator between an average score and an outstanding college.
- **Concept first, formulas second:** Understand why a formula is used before memorizing it. Relate kinematics and thermodynamics to physical visuals.
- **Solve 30-50 problems daily:** Start with simple level-1 questions to build confidence, then progress to previous years' questions (PYQs).
- **Maintain a 'Mistake Logbook':** Document every calculation error or conceptual mistake you make during practice tests. Re-solve these exact questions weekly.

### Fact vs. Opinion Policy:
*   **Fact:** NEET is an offline, pen-and-paper exam consisting of 200 MCQ questions conducted once a year by NTA.
*   **Opinion (Expert Recommendation):** Solving full-length mock tests strictly between 2:00 PM and 5:20 PM (standard exam hours) trains the biological clock and drastically reduces test-day anxiety.`,
    author: "Dr. Amrita Sen, Senior Medical Educator",
    readTime: "6 Min Read",
    publishDate: "July 05, 2026",
    tags: ["NEET Preparation", "Study Plan", "Science Tips"],
    imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=600",
    category: "Exam Prep"
  },
  {
    id: "alternative-pcb-careers",
    title: "Beyond MBBS: Incredible Non-NEET Career Tracks for PCB Students",
    excerpt: "Didn't get the desired NEET score? Or maybe you don't want to spend 10 years in clinical study? Explore exciting, high-paying non-medical tracks in Biotech, Psychology, and Food Tech.",
    content: `For decades, students choosing the Physics, Chemistry, Biology (PCB) stream in high school were given a narrow binary choice: 'Become a medical doctor or you have failed.' This is an absolute myth. 

Today, the global life sciences sector is expanding far faster than standard clinical fields. Modern biotechnology, computational biology, neuroscience, and agricultural science are driving trillion-dollar global economies.

### 1. Biotechnology & Genetic Engineering
If you love scientific research, laboratory protocols, and molecular genetics, Biotechnology is a spectacular frontier.
- **What it is:** The application of biological processes to solve engineering, pharmaceutical, or agricultural problems.
- **Roles:** Recombinant DNA researchers, vaccine formulation analysts, food safety officers, CRISPR analysts.
- **Education:** B.Sc./B.Tech followed by M.Sc. and PhD. Specializations in bio-informatics pay highly due to computational data science integration.

### 2. Clinical Psychology & Neurosciences
The global conversation on mental health has moved from taboo to central policy.
- **What it is:** The diagnosis and therapeutic treatment of mental illnesses, stress disorders, and neurological rehabilitation.
- **Roles:** Licensed Clinical Psychologist, Cognitive Behavioral Therapist, Child Psychologist, Corporate Wellness Lead.
- **Education:** B.Sc./BA Psychology, followed by MA/M.Sc. and an RCI-registered M.Phil or Psy.D degree.

### 3. Sports Physiotherapy and Human Kinesiology
The professionalization of sports (IPL, ISL, kabaddi leagues) has created a massive demand for human muscle health and rehab.
- **What it is:** Restoring physical movement and strength to patients recovery from injuries or surgery.
- **Roles:** Team Physiotherapist, Geriatric Care rehabilitation coordinator, posture consultant at tech corporates.

### Fact vs. Opinion Policy:
*   **Fact:** Non-medical professions like Pharmacy, Physiotherapy, and Clinical Psychology do not require a NEET rank for university admission in India (they use CUET, state-level CETs, or high school merit).
*   **Opinion:** While starting salaries for research assistants can be low, the long-term career satisfaction and flexibility of working hours in these sectors routinely surpass those of general physicians who operate in high-burnout emergency rooms.`,
    author: "Rakesh Malhotra, Career Counselor",
    readTime: "5 Min Read",
    publishDate: "June 28, 2026",
    tags: ["Career Counseling", "Alternative Science", "Higher Education"],
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600",
    category: "Career Guidance"
  },
  {
    id: "allied-health-sciences",
    title: "Demystifying Allied Health: High-Demand Courses with Fastest Global Placements",
    excerpt: "Allied Health Sciences support hospitals behind the scenes. Learn about BSc Nursing, Optometry, Medical Lab Tech (MLT), and their massive international hiring prospects.",
    content: `While surgeons and physicians receive high visibility, hospital networks would completely collapse without the Allied Health Workforce. Allied health professionals handle key diagnostic, laboratory, therapeutic, and support procedures.

### Why Allied Health is Experiencing a Gold Rush
- **Global Labor Shortages:** Developed nations (USA, UK, Canada, Australia) are facing severe shortages of trained healthcare support staff. Nursing, medical lab technology, and imaging technicians have the fastest, most streamlined visa pathways.
- **Rapid Course-to-Job Pipeline:** Allied health degrees typically take 3 to 4 years, allowing students to start earning earlier than MBBS graduates, who face up to 8-10 years of study before practicing independently.

### Top In-Demand Allied Health Programs
1.  **B.Sc. Nursing:** Highly structured, involving pharmacology, clinical hygiene, and patient care. AIIMS Nursing and Military Nursing Service are premier domestic institutions.
2.  **Bachelor of Optometry (B.Optom):** Focuses on optical physics, vision defects, and refractive correction. Great potential to lead retail chain diagnostic branches.
3.  **B.Sc. Medical Laboratory Technology (BMLT):** Teaches pathology, hematology, microbiology, and handling diagnostic automation machines.

### Fact vs. Opinion Policy:
*   **Fact:** The World Health Organization (WHO) estimates a global healthcare worker shortage of 10 million by 2030, with allied health making up the bulk of the deficit.
*   **Opinion:** Pursuing a B.Sc. in Nursing followed by an IELTS/OET English qualification is the single cheapest and fastest legal path for middle-class Indian students to obtain permanent residency (PR) in English-speaking nations.`,
    author: "Sophia George, International Healthcare Recruiter",
    readTime: "4 Min Read",
    publishDate: "June 15, 2026",
    tags: ["Allied Health", "Nursing", "Jobs Abroad"],
    imageUrl: "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=600",
    category: "Allied Health"
  }
];
