// All site content lives here, so text and pictures can be updated without touching components.
// Images are served from this project's own /public folder (downloaded with `npm run images`).
// If a local file is missing, <Img> falls back to the original copy on ciseducation.org.
export const REMOTE_IMAGE_BASE = 'https://ciseducation.org';
export const img = (path) => `/${path}`;
export const remoteImg = (path) => `${REMOTE_IMAGE_BASE}/${path}`;

export const contact = {
  phone: '+91 91150 99992',
  tel: '+919115099992',
  email: 'cis.manascity@ciseducation.org',
  careersEmail: 'careers@ciseducation.org',
  address: 'City International School, Manas City, Indira Nagar, Lucknow, UP, 226016',
  admitUrl: 'https://ciseducation.org/admit.aspx',
};

export const social = {
  youtube: 'https://www.youtube.com/channel/UCiZ90qAE3WfOoSTtDwGjSMQ',
  facebook: 'https://www.facebook.com/CISManasCity',
  instagram: 'https://www.instagram.com/cis_manascity',
};

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/path', label: 'PATH x ALfA' },
  { to: '/admission', label: 'Admission' },
  { to: '/results', label: 'Results' },
  { to: '/careers', label: 'Careers' },
  { href: 'https://ciseducation.org/News.html', label: 'News' },
  { href: 'https://ciseducation.org/campus.html', label: 'Campus' },
  { href: 'https://ciseducation.org/parent-testimonies.html', label: 'Our Testimonies' },
  { href: 'https://ciseducation.org/UDISE-information.html', label: 'CIS Information' },
  { href: 'https://ciseducation.org/newsletter.html', label: 'Newsletter' },
];

export const slides = [
  { image: 'images/slider/slider-01.jpg', title: 'HARD WORK' },
  { image: 'images/slider/slider-02.jpg', title: 'STATE-OF-THE-ART' },
  { image: 'images/slider/slider-03.jpg', title: 'CONFIDENCE' },
];

export const summerCamp = {
  title: 'CIS SUMMER CAMP 2026',
  image: 'images/summerCamp-02.jpg',
  paragraphs: [
    'This summer, give your child more than just a holiday—give them an opportunity to grow, explore, and discover their true potential at City International School.',
    'Starting from 14th May 2026, the Summer Camp is thoughtfully designed to offer a perfect blend of learning and fun. With over 12 engaging activities, children get the chance to try new things, build confidence, and create lasting memories in a safe and encouraging environment.',
    'The camp offers a wide range of activities across different interests. In sports and fitness, children can participate in football, basketball, swimming, volleyball, skating, and taekwondo, helping them stay active while learning discipline and teamwork.',
    'For those inclined towards creativity and expression, activities like music, theatre, dance, and storytelling provide a platform to build confidence and explore their talents.',
    'The camp also includes skill-based and fun learning activities such as pottery, art and craft, and interactive games that enhance creativity, focus, and social skills.',
    'What makes this summer camp special is its focus on overall development. It is not just about activities, but about helping children become more confident, expressive, and socially aware individuals under the guidance of experienced mentors.',
  ],
  highlight: ['Seats are limited, and admissions are now open.', 'Camp begins on 14th May 2026.'],
  cta: 'Let your child explore, learn, and shine this summer. For enrollment',
};

export const director = {
  image: 'images/team/management/sunita-gandhi-01.jpg',
  name: 'Dr. Sunita Gandhi',
  roles: [
    'Founder, CIS and NIS Group of Schools',
    "Chief Academic Advisor, City Montessori School, World's Largest School (Guinness World Record)",
    'Ph.D. (Physics), Cambridge University, UK',
  ],
  paragraphs: [
    'City International School promotes a broader and bolder education. The process of learning incorporates the 21st Century 4C Skills and 4C Traits.',
    'CIS is constantly innovating. CIS teachers are on-going action researchers.',
    'Children actively teach and learn with each other, creating a dynamic and happy learning environment. Research shows both predictable patterns of learning and boredom reduce learning outcome. You can walk in any day and you will see the children engaged in a myriad activities.',
    'We follow IPSATIVE: Compared with self ideology and the Accelerating Learning for All pedagogy. The intrinsic motivational processes ensure children are confident and have the skill to learn by self. Parents report a greater level of effort and self-study by the children.',
    'The end result is a broader and bolder outcome. All children thrive.',
  ],
};

export const pathAlfa = {
  logo: 'images/alfa-logo-01.png',
  intro: 'Hi PATH is a revolutionary education that grew out of two decades of research. Hi PATH aligns closely with SDG 4, NEP2020, and other progressive global and state education policies.',
  quote: [
    'My warm congratulations to Dr. Sunita Gandhi and her team at the Global Education and Training Institute (GETI). The PATH Movement for transforming education is being launched at this roundtable.',
    "India's National Education Policy (NEP) 2020 rightly emphasizes moving from teaching to learning, from memorization to understanding, and from passive listening to active participation.",
    'Dr. Sunita Gandhi and GETI have demonstrated that these are not just ideas but practical realities that can be implemented across schools of every size and type.',
  ],
  quoteBy: 'Shri Rajnath Singh',
  quoteRole: 'Hon. Defence Minister of India, Former Minister of Education, UP',
  video: '2O8FAeA22eg',
};

export const achievements = [
  'Three-year-olds read words and sentences',
  'Five-year-olds read newspapers in English and Hindi',
  'Children of LKG to Grade 8 master mathematics two grades up',
  'Senior children get international placements, scholarships and top ranks in competitions',
  'CIS students are confident, articulate, informed and caring world citizens',
];

export const grades = [
  { label: 'PRE-PRIMARY', image: 'images/grades/Pre-Primary.jpg', href: 'https://ciseducation.org/pre-primary.html' },
  { label: 'PRIMARY', image: 'images/grades/primary.jpg', href: 'https://ciseducation.org/primary.html' },
  { label: 'MIDDLE GRADES', image: 'images/grades/middle.jpg', href: 'https://ciseducation.org/middle-grades.html' },
  { label: 'SENIOR GRADES', image: 'images/grades/Seniors.jpg', href: 'https://ciseducation.org/senior.html' },
];

export const features = [
  {
    title: 'ALfA Pedagogy',
    image: 'images/icon/pedagogy-01.jpg',
    href: 'https://ciseducation.org/alfa.html',
    text: 'The Ipsative Model: We embrace the ideology to "compete with yourself." This intrinsic motivational process ensures children become confident, self-directed learners. As a result, parents report a greater level of effort and self-study from their children. Alfa Pedagogy: This framework ensures "Accelerating Learning for All" through: Active and Collaborative Learning.',
  },
  {
    title: 'Social Initiatives',
    image: 'images/icon/social-initiatives-01.jpg',
    href: 'https://ciseducation.org/socialIntitaives.html',
    text: 'City International School students actively lead meaningful social initiatives that inspire responsibility and compassion. Through Nature Conservation Week, Diwali Green Drive, Mission Sankalp Donation Drive, Plog Run, and Swachhta Abhiyan, students promote environmental sustainability and social awareness. These initiatives reflect CIS’s commitment to nurturing socially responsible citizens with strong values and a sense of duty towards society and nature.',
  },
  {
    title: 'Alternative School',
    image: 'images/icon/alternative-education.jpg',
    href: 'https://ciseducation.org/alternative-schools.html',
    text: 'One Tara School, an initiative of City International School, is a community-driven program providing free foundational education to underprivileged children in Lucknow. It empowers students in literacy and numeracy through volunteer support, simple and effective methods like ALfa pedagogy, and an EdTech-enabled model that helps citizens open local learning centers. Currently, over 150 students are enrolled for free across pilot centers in slum areas, in partnership with NGOs for grassroots impact.',
  },
];

export const comparison = [
  ['Learning methodology', ['Student-led paired work', 'Experiential learning about 80% of the time.'], ['Teacher-led whole class', 'Experiential learning about 20% of the time.']],
  ['Grouping strategy', ['Random Pairing', 'No child feels that there are low expectations of them.'], ['Ability Grouping', "Those in 'remedial' group lose self-esteem."]],
  ['Timetabling', ['Significant Flexibility', 'Students can progress through the books at their own pace.'], ['Detailed Prescriptions', 'Rigid, many are left behind the curriculum.']],
  ['Type of questions', ['Higher-order thinking', 'Students pose questions for each other, developing cognitive skills.'], ['Lower-order questions', 'Matching, true & false, fill in the blank style.']],
  ['Numeracy Methodology', ['Simple TLMs for All', 'Ice-cream sticks & matchsticks are provided to enable all children to participate.'], ['Insufficient TLMs', 'Pictorial representation of activities in books, but without TLMs for everyone to participate.']],
  ['Literacy Methodology', ['Known to Unknown', 'Sound is derived from a picture, which is associated with a letter. Substantial reading practice for each matra. 9-10 letters introduced per page. Writing introduced after reading.'], ['Unknown to Known', '‘A se Anaar’. One or at most two letters introduced per page. Minimal reading practice for any given matra. Writing introduced simultaneously with reading.']],
];

export const homeToppers = [
  { name: 'Yashita Srivastava', cls: 'Class 10', score: '98.8%', image: 'images/result/Yashita-10.jpg', tag: 'UP STATE TOPPER' },
  { name: 'Tejas Verma', cls: 'Class 10', score: '96%', image: 'images/result/Tejas-10.jpg' },
  { name: 'Anushtha Mishra', cls: 'Class 12', score: '96.8%', image: 'images/result/Anustha-Grade12.jpg' },
];

// Decorative images used on the home page
export const icons = {
  instagram: 'images/icon/insta.png',
  scoreBadge: 'images/icon/toppers.png',
};

export const results = {
  class10: [
    { name: 'Yashita Srivastava', score: '98.8%', image: 'images/result/Yashita-01.jpg' },
    { name: 'Tejas Verma', score: '96%', image: 'images/result/Tejas-02.jpg' },
    { name: 'Prarabdh Dwivedi', score: '95%', image: 'images/result/prarbdh-01.jpg' },
    { name: 'Pururaj Shukla', score: '93.8%', image: 'images/result/pururaj-01.jpg' },
    { name: 'Lakshya Lohani', score: '93.6%', image: 'images/result/lakshya-01.jpg' },
    { name: 'Manu Singh', score: '92.6%', image: 'images/result/manu-01.jpg' },
    { name: 'Tejas Kumar', score: '91.8%', image: 'images/result/Tejas-01.jpg' },
  ],
  class12: [
    { name: 'Anushtha Mishra', score: '96.8%', image: 'images/result/12/anushta-01.jpg' },
    { name: 'Navyaa Bharadwaj', score: '96.2%', image: 'images/result/12/navya-01.jpg' },
    { name: 'Samriddhi Misra', score: '95%', image: 'images/result/12/samridhi-01.jpg' },
    { name: 'Divyansh Srivastava', score: '91.6%', image: 'images/result/12/divyansh-01.jpg' },
  ],
};

export const book = {
  image: 'images/books/alfa-01.png',
  published: 'Published By Bloomsbury, January 2024',
  text: 'ALfA breaks the shackles of the industrial education system, revolutionizing the school experience through peer learning and hands-on activities.',
  quote: '“All students should be able to learn to read quickly so that they can maximize their academic potential and ALfA does that.”',
  quoteBy: 'Jon Corippo',
  quoteRole: 'Founder of EduProtocols',
};

export const campusVideos = [
  { label: 'JAIPUR', id: 'BHSuWVnSkFg', thumb: 'video/thumb/barabanki-01.jpg' },
  { label: 'MANAS CITY', id: 'Jv5z1wOebWU', thumb: 'video/thumb/manascity-02.jpg' },
  { label: 'BARABANKI', id: 'LfQueQ1HmAw', thumb: 'video/thumb/manascity-01.jpg' },
];

export const campuses = [
  { label: 'Manascity', href: 'https://ciseducation.org/manascity.html' },
  { label: 'Barabanki', href: 'https://ciseducation.org/barabanki.html' },
  { label: 'Jaipur', href: 'https://ciseducation.org/jaipur.html' },
];

export const about = {
  images: { hero: 'images/about/about-cis-01.jpg', story: 'images/about/our-story-01.jpg' },
  intro: 'City International School (CIS) believes in a broader and bolder education, one that fosters World Citizens and a true spirit of global citizenship. Our process is driven by the motto, "Excellence in all things," inspiring students to compete not with others, but with themselves.',
  mission: 'ALfA Accelerating Learning For All and Igniting Futures. City International School (CIS) provides a comprehensive and progressive learning environment designed to ignite futures. Our mission is to equip students with the essential skills for the 21st century, focusing on the 4C Skills (Collaboration, Communication, Creativity, Critical Thinking) and the 4C Traits (Character and Citizenship).',
  pedagogy: [
    'CIS is a center of constant innovation, where our teachers are active, on-going action researchers. We create a dynamic and happy learning environment where children actively teach and learn from one another.',
    'We know that engagement is key to deep learning, which is why we move beyond predictable patterns to keep the environment fresh and inspiring. You can walk in any day and you will see children actively engaged in a myriad of activities.',
  ],
  foundations: [
    'Active and Collaborative Learning',
    'Learning-focused, Structured Framework for Teaching',
    'Fast, Improved Feedback Mechanisms',
    'All-round Professional Growth for educators',
  ],
  results: [
    'Three-year-olds read words and sentences.',
    'Five-year-olds read newspapers in English and Hindi.',
    'Children from LKG to Grade 8 master mathematics one grade above their level.',
    'Senior students achieve international placements, scholarships, and top ranks in competitions.',
  ],
  team: [
    { name: 'Dr. Sunita Gandhi', role: 'Our Director', image: 'images/team/management/sunita-gandhi-01.jpg' },
    { name: 'Dr. Bharti Gandhi', role: 'Our Mentor', image: 'images/team/management/drbharti.jpg' },
    { name: 'Robert Gandhi', role: 'Managing Director', image: 'images/team/management/robert-01.jpg' },
    { name: 'Savita Makhija', role: 'Our Principal', image: 'images/team/management/principal-03.jpg' },
  ],
};

export const careers = {
  image: 'images/career/career-01.jpg',
  paragraphs: [
    'At City International School, we are committed to redefining education by focusing on the unique learning needs of each student. Our innovative approach is centered around ALfA pedagogy, which empowers children to become independent learners and critical thinkers. We believe that our educators are the catalysts for this transformation.',
    'We look for passionate and dedicated individuals who are eager to make a difference in the lives of our students. If you are inspired by the idea of nurturing young minds and contributing to an environment that prioritizes student-centered learning, we would love to hear from you.',
    'Share your details with us, and we will get back to you as soon as we have the most suitable role opening for you.',
  ],
};
