// Static datasets for commercial hospital platform

export const accreditations = [
  { id: 1, name: "JCI Accredited", badge: "Gold Seal of Approval", desc: "International Healthcare Standard" },
  { id: 2, name: "NABH Certified", badge: "National Accreditation", desc: "Hospitals & Healthcare Providers" },
  { id: 3, name: "ISO 9001:2015", badge: "Quality System", desc: "Quality Management Certified" },
  { id: 4, name: "Transplant Licensed", badge: "Government Approved", desc: "Multi-Organ Transplant Center" },
];

export const hospitalStats = [
  { label: "Years of Excellence", count: "18+", icon: "🏆" },
  { label: "Recovered Patients", count: "85,000+", icon: "👥" },
  { label: "Specialist Doctors", count: "120+", icon: "👨‍⚕️" },
  { label: "Medical Departments", count: "25+", icon: "🏥" },
  { label: "Emergency Beds", count: "150+", icon: "🚨" },
  { label: "Patient Satisfaction", count: "99.4%", icon: "⭐" },
];

export const departments = [
  {
    id: "cardiology",
    title: "Cardiology & Cardiac Surgery",
    shortDesc: "Comprehensive diagnosis and advanced treatment for heart diseases and cardiovascular conditions.",
    fullDesc: "Our Cardiology department features state-of-the-art cath labs, electrophysiology studies, non-invasive cardiac imaging, and 24/7 emergency angioplasty support. Managed by world-renowned cardiologists and cardiac surgeons.",
    icon: "🫀",
    specialityTag: "General physician",
    image: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&q=80&w=600",
    features: ["24/7 Primary PCI (Angioplasty)", "3D Echocardiography & TEE", "Coronary Artery Bypass (CABG)", "Heart Failure & Pacemaker Clinic"],
    headDoctor: "Dr. Richard James",
  },
  {
    id: "neurology",
    title: "Neurology & Neurosurgery",
    shortDesc: "Advanced stroke care, brain surgery, spine procedures, and neurological rehabilitation.",
    fullDesc: "Equipped with high-field 3T MRI, neuro-navigation systems, and a dedicated Comprehensive Stroke Unit. We provide expert care for stroke, epilepsy, Parkinson's disease, brain tumors, and complex spinal disorders.",
    icon: "🧠",
    specialityTag: "Neurologist",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=600",
    features: ["Dedicated Stroke Unit", "Minimally Invasive Spine Surgery", "Epilepsy Monitoring", "Deep Brain Stimulation (DBS)"],
    headDoctor: "Dr. Christopher Lee",
  },
  {
    id: "orthopedics",
    title: "Orthopedics & Joint Replacement",
    shortDesc: "Robotic joint replacement, sports injury care, trauma care, and spine interventions.",
    fullDesc: "Specializing in computer-navigated total knee and hip replacements, arthroscopic sports surgery, complex fracture reconstruction, and pediatric orthopedics.",
    icon: "🦴",
    specialityTag: "General physician",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=600",
    features: ["Robotic Knee Replacement", "Arthroscopic Surgery", "Trauma & Fracture Center", "Physiotherapy & Rehab Unit"],
    headDoctor: "Dr. Patrick Harris",
  },
  {
    id: "gastroenterology",
    title: "Gastroenterology & Hepatology",
    shortDesc: "Advanced digestive care, liver transplants, and endoscopic procedures.",
    fullDesc: "Offering comprehensive diagnosis and treatment for liver diseases, stomach disorders, colon cancers, pancreatitis, and inflammatory bowel disease (IBD).",
    icon: "🩺",
    specialityTag: "Gastroenterologist",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600",
    features: ["Advanced Endoscopy & ERCP", "Liver Disease Clinic", "GI Oncology", "Colonoscopy Screening"],
    headDoctor: "Dr. Chloe Evans",
  },
  {
    id: "pediatrics",
    title: "Pediatrics & Child Care",
    shortDesc: "Compassionate healthcare for newborns, infants, children, and adolescents.",
    fullDesc: "Our pediatric unit provides 24/7 emergency care, Level-III NICU for premature infants, pediatric cardiology, immunization services, and child psychology.",
    icon: "👶",
    specialityTag: "Pediatricians",
    image: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&q=80&w=600",
    features: ["Level-III NICU & PICU", "Child Vaccination Drive", "Pediatric Surgery", "Growth & Development Clinic"],
    headDoctor: "Dr. Emily Larson",
  },
  {
    id: "gynecology",
    title: "Gynecology & Obstetrics",
    shortDesc: "Comprehensive women's healthcare, high-risk maternity, and laparoscopic surgeries.",
    fullDesc: "Providing personalized maternity care, painless labor options, advanced laparoscopic gynecological surgeries, fertility consultations, and menopause management.",
    icon: "🌸",
    specialityTag: "Gynecologist",
    image: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&q=80&w=600",
    features: ["High-Risk Pregnancy Unit", "Laparoscopic Hysterectomy", "Infertility Clinic", "3D/4D Obstetric Ultrasound"],
    headDoctor: "Dr. Sarah Cameron",
  },
  {
    id: "dermatology",
    title: "Dermatology & Cosmetology",
    shortDesc: "Expert skin care, laser treatments, hair restoration, and dermatological surgery.",
    fullDesc: "Treating acne, eczema, psoriasis, skin allergies, skin cancer screenings, as well as cosmetic procedures including laser hair removal and anti-aging treatments.",
    icon: "✨",
    specialityTag: "Dermatologist",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=600",
    features: ["Laser Skin Surgery", "Acne & Scar Therapy", "Dermato-pathology", "Hair Transplantation"],
    headDoctor: "Dr. Anne Williams",
  },
  {
    id: "emergency",
    title: "Emergency & Critical Care",
    shortDesc: "24/7 trauma emergency care, cardiac resuscitation, and level-1 trauma care.",
    fullDesc: "Equipped with advanced triage systems, fully equipped resuscitation bays, mobile ICU ambulances, and round-the-clock emergency physicians and surgeons.",
    icon: "🚨",
    specialityTag: "General physician",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600",
    features: ["24/7 Triage & Trauma Resuscitation", "Mobile ICU Cardiac Ambulance", "Poisoning & Burn Management", "Emergency Surgery Theatres"],
    headDoctor: "Dr. Timothy White",
  },
];

export const hospitalServices = [
  {
    id: "emergency-247",
    title: "24/7 Emergency & Trauma",
    desc: "Round-the-clock emergency response with mobile ICU ambulances and trauma surgeons on standby.",
    icon: "🚨",
    badge: "24/7 Available",
  },
  {
    id: "icu-nicu",
    title: "ICU & NICU Units",
    desc: "Advanced multi-disciplinary Intensive Care Unit and Level-III Neonatal ICU for critical monitoring.",
    icon: "🏥",
    badge: "Level 3 Critical",
  },
  {
    id: "radiology",
    title: "3T MRI & 128-Slice CT",
    desc: "High-resolution diagnostic imaging including 3T MRI, 128-slice CT scans, digital X-rays, and USG.",
    icon: "🔬",
    badge: "Digital Imaging",
  },
  {
    id: "laboratory",
    title: "Automated Diagnostic Lab",
    desc: "Fully automated pathology laboratory providing accurate blood, tissue, and molecular diagnostics.",
    icon: "🧪",
    badge: "Same-Day Reports",
  },
  {
    id: "operation-theatres",
    title: "Modular Operation Theatres",
    desc: "Ultra-clean laminar airflow surgical suites equipped with robotic and laparoscopic surgery towers.",
    icon: "⚔️",
    badge: "Sterile Airflow",
  },
  {
    id: "ambulance",
    title: "Cardiac Mobile ICU Ambulance",
    desc: "GPS-enabled ambulances with ventilators, defibrillators, and trained paramedics for rapid transport.",
    icon: "🚑",
    badge: "Hotline 911/108",
  },
  {
    id: "pharmacy",
    title: "In-House 24/7 Pharmacy",
    desc: "Fully stocked pharmacy providing authentic prescription medicines, medical supplies, and home delivery.",
    icon: "💊",
    badge: "100% Genuine",
  },
  {
    id: "dialysis",
    title: "Advanced Dialysis Center",
    desc: "Heated ultrapure water dialysis machines with dedicated single-use dialyzers for kidney care.",
    icon: "💧",
    badge: "Kidney Care",
  },
];

export const healthPackages = [
  {
    id: "basic-checkup",
    name: "Essential Health Checkup",
    price: 99,
    originalPrice: 199,
    recommendedFor: "Men & Women aged 18-40",
    testCount: "45 Tests Included",
    tests: [
      "Complete Blood Count (CBC)",
      "Fast Blood Sugar (FBS)",
      "Lipid Profile (Cholesterol)",
      "Kidney Function Test (KFT)",
      "Liver Function Test (LFT)",
      "Urine Routine & Microscopy",
      "Doctor Consultation",
    ],
    popular: false,
  },
  {
    id: "executive-checkup",
    name: "Executive Comprehensive Care",
    price: 199,
    originalPrice: 349,
    recommendedFor: "Working Professionals & Adults 35+",
    testCount: "75 Tests Included",
    tests: [
      "All Essential Checkup Tests",
      "HbA1c Diabetes Profile",
      "Thyroid Profile (T3, T4, TSH)",
      "Vitamin D3 & B12 Levels",
      "ECG (Electrocardiogram)",
      "Chest X-Ray (PA View)",
      "Abdominal Ultrasound",
      "Senior Cardiologist Consultation",
    ],
    popular: true,
  },
  {
    id: "cardiac-wellness",
    name: "Advanced Heart Wellness",
    price: 249,
    originalPrice: 399,
    recommendedFor: "Individuals with High BP or Family Cardiac History",
    testCount: "60 Tests Included",
    tests: [
      "Comprehensive Cardiac Lipid Panel",
      "High-Sensitivity CRP (hs-CRP)",
      "Treadmill Test (TMT / Stress Test)",
      "2D Echocardiography & Color Doppler",
      "HbA1c & Fasting Insulin",
      "Renal Function Test",
      "Senior Cardiologist Consultation",
    ],
    popular: false,
  },
  {
    id: "women-wellness",
    name: "Women's Total Wellness",
    price: 179,
    originalPrice: 299,
    recommendedFor: "Women of all age groups",
    testCount: "65 Tests Included",
    tests: [
      "Complete Blood & Anemia Screening",
      "Pap Smear Screening",
      "Mammogram / Breast Ultrasound",
      "Bone Mineral Density (DEXA Scan)",
      "Thyroid & Hormone Panel",
      "Pelvic Ultrasound",
      "Senior Gynecologist Consultation",
    ],
    popular: false,
  },
];

export const hospitalGallery = [
  {
    id: 1,
    title: "Advanced Operation Theatre",
    category: "Operation Theatre",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Subspecialty ICU Ward",
    category: "ICU",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "3T MRI Diagnostic Center",
    category: "Equipment",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Executive Patient Suite",
    category: "Patient Rooms",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 5,
    title: "Main Hospital Entrance & Reception",
    category: "Hospital",
    image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 6,
    title: "Robotic Surgical System",
    category: "Equipment",
    image: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&q=80&w=800",
  },
];

export const healthBlogs = [
  {
    id: "cardiac-health-tips",
    title: "10 Essential Habits for a Healthy Heart in 2026",
    category: "Cardiology",
    author: "Dr. Richard James",
    date: "July 15, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800",
    excerpt: "Learn how daily physical activity, balanced nutrition, and stress management can significantly reduce the risk of heart disease.",
    content: `Cardiovascular disease remains the leading cause of health complications worldwide. Fortunately, up to 80% of premature heart disease can be prevented through lifestyle modifications.

1. Prioritize 30 Minutes of Daily Exercise: Brisk walking, cycling, or swimming strengthens the heart muscle and improves lipid profiles.
2. Adopt a Mediterranean-Style Diet: Focus on whole grains, fresh vegetables, lean proteins, olive oil, and omega-3 rich foods.
3. Monitor Blood Pressure Regularly: Hypertension often produces no noticeable symptoms until advanced stages.`,
  },
  {
    id: "stroke-awareness-fast",
    title: "Recognizing Early Signs of Stroke: The F.A.S.T Protocol",
    category: "Neurology",
    author: "Dr. Christopher Lee",
    date: "July 10, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800",
    excerpt: "Time is brain when dealing with a stroke. Discover the F.A.S.T warning signs and how rapid intervention saves lives.",
    content: `During an acute ischemic stroke, approximately 1.9 million neurons are lost every minute treatment is delayed. Knowing the warning signs allows family members to seek immediate emergency care.

- F (Face Drooping): Does one side of the face droop or feel numb?
- A (Arm Weakness): Is one arm weak or numb when raised?
- S (Speech Difficulty): Is speech slurred or hard to understand?
- T (Time to Call Emergency): Call emergency medical services immediately!`,
  },
  {
    id: "childhood-vaccination-guide",
    title: "The Ultimate Parental Guide to Child Vaccinations",
    category: "Pediatrics",
    author: "Dr. Emily Larson",
    date: "June 28, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&q=80&w=800",
    excerpt: "Everything parents need to know about immunization schedules, vaccine safety, and protecting children against infectious diseases.",
    content: `Immunization is one of the most effective public health interventions in history, shielding children from life-threatening diseases such as measles, polio, and rotavirus.

Vaccines undergo rigorous safety trials before approval and are continuously monitored by global health authorities. Following the recommended schedule ensures your child develops strong immunity at key developmental milestones.`,
  },
];

export const hospitalFaqs = [
  {
    question: "How do I book an appointment with a specialist doctor?",
    answer: "You can book an appointment online by selecting your preferred doctor or specialty, choosing an available date and time slot, and confirming your details. You can also call our 24/7 helpline at (415) 555-0132.",
  },
  {
    question: "What medical insurance plans do you accept?",
    answer: "We partner with over 40 leading insurance providers and cashless TPA services. Please bring your valid insurance card and photo ID during registration.",
  },
  {
    question: "Are emergency and ambulance services available 24/7?",
    answer: "Yes, our Emergency & Level-1 Trauma Department and Cardiac Mobile ICU Ambulances operate round-the-clock. Call our dedicated emergency hotline at 911 / (415) 555-0132 for immediate assistance.",
  },
  {
    question: "How can I access my diagnostic lab test reports online?",
    answer: "Once your lab tests are completed, you can view and download your digital medical reports directly from your Patient Portal account under the 'Medical Records' tab.",
  },
  {
    question: "What is your cancellation and rescheduling policy?",
    answer: "Appointments can be cancelled or rescheduled free of charge up to 2 hours prior to the scheduled slot via your Patient Dashboard or by notifying our support team.",
  },
];

export const ceoMessage = {
  name: "Dr. Alexander Wright, MD, FACS",
  title: "Chief Executive Officer & Medical Director",
  quote: "Our sacred mission is to combine compassionate clinical care with cutting-edge medical technology, ensuring every patient receives world-class treatment in a dignified environment.",
  bio: "With over 25 years of healthcare leadership across top international institutions, Dr. Wright leads Prescripto Hospital towards pioneering clinical innovations and patient-centered excellence.",
  image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600",
};
