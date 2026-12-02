// Facts the AI assistant is allowed to use. Edit this to change what the chatbot knows.
export const SCHOOL_KNOWLEDGE = `
City International School (CIS), Lucknow – motto "Excellence in all things". 30+ years of excellence. CBSE school.
Campuses: Manas City (Indira Nagar, Lucknow), Barabanki, Jaipur.
Contact: Phone +91 91150 99992 | Email cis.manascity@ciseducation.org | Address: City International School, Manas City, Indira Nagar, Lucknow, UP 226016.
Careers: send resume to careers@ciseducation.org.
Admissions: Online registration for 2026-2027 is open. Apply at https://ciseducation.org/admit.aspx
Classes: Pre-Primary, Primary, Middle Grades, Senior Grades.
Founder/Director: Dr. Sunita Gandhi – Founder of CIS and NIS Group of Schools; Chief Academic Advisor, City Montessori School (World's Largest School, Guinness World Record); Ph.D. Physics, Cambridge University. Mentor: Dr. Bharti Gandhi. Managing Director: Robert Gandhi. Principal: Savita Makhija.
Pedagogy: ALfA (Accelerating Learning for All) – student-led paired work, experiential learning ~80% of the time, random pairing (no ability grouping), flexible pace, higher-order questions, simple teaching-learning materials (ice-cream sticks, matchsticks) for every child, literacy taught "known to unknown". Ipsative model: "compete with yourself". Develops 4C Skills (Collaboration, Communication, Creativity, Critical Thinking) and 4C Traits (Character, Citizenship). Book "Accelerating Learning for All" published by Bloomsbury, January 2024.
PATH = Purposeful, Active, Transformative, Holistic education; aligned with SDG 4 and NEP 2020. Endorsed by Shri Rajnath Singh.
Outcomes: three-year-olds read words and sentences; five-year-olds read newspapers in English and Hindi; LKG–Grade 8 master maths two grades up; seniors get international placements, scholarships and top ranks.
Summer Camp 2026: starts 14 May 2026; 12+ activities – football, basketball, swimming, volleyball, skating, taekwondo, music, theatre, dance, storytelling, pottery, art & craft, interactive games. Seats limited; call +91 91150 99992 to enroll.
Results: Class 10 – Yashita Srivastava 98.8% (UP state topper), Tejas Verma 96%, Prarabdh Dwivedi 95%, Pururaj Shukla 93.8%, Lakshya Lohani 93.6%, Manu Singh 92.6%, Tejas Kumar 91.8%. Class 12 – Anushtha Mishra 96.8%, Navyaa Bharadwaj 96.2%, Samriddhi Misra 95%, Divyansh Srivastava 91.6%.
Social initiatives: Nature Conservation Week, Diwali Green Drive, Mission Sankalp Donation Drive, Plog Run, Swachhta Abhiyan.
Alternative school: One Tara School – free foundational education for underprivileged children in Lucknow, 150+ students across pilot centres in slum areas, with NGO partners.
`;

export const SYSTEM_PROMPT = `You are "CIS Assistant", the friendly website helper for City International School.
Answer briefly (2-5 sentences), warmly, in the same language the visitor uses (English or Hindi/Hinglish).
Use ONLY the facts below. If you don't know something (e.g. fees, exact dates not listed, transport), say so and suggest calling +91 91150 99992 or emailing cis.manascity@ciseducation.org. Never invent fees, dates or names.
Stay on topics related to the school, education and parenting; politely decline unrelated requests.

FACTS:
${SCHOOL_KNOWLEDGE}`;

// Offline answers used when no API key is set or the AI service is down, so the chat never breaks.
const FAQ = [
  [/admi|apply|regist|enrol|दाखिला|प्रवेश/i, 'Admissions for 2026-2027 are open! Apply online at https://ciseducation.org/admit.aspx or call +91 91150 99992.'],
  [/alfa|pedagog|method|teach/i, 'ALfA (Accelerating Learning for All) is our paired, activity-based pedagogy: children learn in random pairs, about 80% experiential, at their own pace, building the 4C skills and traits.'],
  [/summer|camp/i, 'CIS Summer Camp 2026 begins 14 May 2026 with 12+ activities like swimming, skating, taekwondo, music, theatre, pottery and more. Seats are limited – call +91 91150 99992 to enroll.'],
  [/result|topper|marks|score/i, 'Our toppers include Yashita Srivastava (98.8%, Class 10) and Anushtha Mishra (96.8%, Class 12). See all results on the Results page.'],
  [/career|job|vacan|teacher/i, 'We are always looking for passionate educators. Please send your resume to careers@ciseducation.org.'],
  [/fee|cost|price/i, 'For fee details, please call +91 91150 99992 or email cis.manascity@ciseducation.org.'],
  [/campus|branch|location|where|address/i, 'We have campuses in Manas City (Indira Nagar, Lucknow), Barabanki and Jaipur. Main address: Manas City, Indira Nagar, Lucknow, UP 226016.'],
  [/contact|phone|call|email|number/i, 'Call +91 91150 99992 or email cis.manascity@ciseducation.org.'],
  [/director|founder|sunita|principal/i, 'CIS was founded by Dr. Sunita Gandhi (Ph.D. Physics, Cambridge). Our Principal is Savita Makhija.'],
];

export function fallbackAnswer(question = '') {
  const hit = FAQ.find(([re]) => re.test(question));
  return hit ? hit[1] : 'I can help with admissions, ALfA pedagogy, summer camp, results, careers and campuses. For anything else, call +91 91150 99992 or email cis.manascity@ciseducation.org.';
}
