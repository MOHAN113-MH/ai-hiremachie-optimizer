import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Layout, 
  Code2, 
  Stethoscope, 
  GraduationCap, 
  TrendingUp, 
  Megaphone, 
  Settings2, 
  Coffee,
  FileText,
  Mail,
  CheckCircle2,
  Copy,
  Download,
  Search,
  ChevronRight,
  Info
} from 'lucide-react';
import AppLayout from '../components/Layout';
import { cn } from '../lib/utils';

interface Template {
  id: string;
  title: string;
  industry: string;
  level: 'Entry' | 'Mid' | 'Executive';
  resumeContent: string;
  coverLetterContent: string;
  designTips: string[];
}

const templates: Template[] = [
  {
    id: 'tech-1',
    title: 'Software Engineer',
    industry: 'Technology',
    level: 'Mid',
    resumeContent: `[NAME]
[CITY, STATE] | [PHONE] | [EMAIL]
[LINKEDIN URL] | [GITHUB URL] | [PORTFOLIO URL]

PROFESSIONAL SUMMARY
Innovative Software Engineer with 5+ years of experience in full-stack development. Proven track record of building scalable web applications and optimizing system performance. Expert in React, Node.js, and cloud infrastructure.

TECHNICAL SKILLS
- Languages: JavaScript (ES6+), TypeScript, Python, SQL, HTML5, CSS3
- Frameworks/Libraries: React, Redux, Node.js, Express, Next.js, Tailwind CSS
- Tools & Technologies: Git, Docker, Kubernetes, AWS (EC2, S3, Lambda), Jenkins, CI/CD
- Databases: PostgreSQL, MongoDB, Redis

PROFESSIONAL EXPERIENCE
Senior Software Engineer | TechFlow Solutions | Jan 2021 – Present
- Led a team of 5 developers to rebuild the core customer dashboard, resulting in a 40% increase in user engagement.
- Optimized backend API response times by 60% through implementation of Redis caching and database indexing.
- Architected and deployed a microservices-based architecture using Docker and Kubernetes on AWS.
- Mentored 3 junior developers, improving team velocity by 25%.

Software Engineer | Innovate Systems | June 2018 – Dec 2020
- Developed and maintained 10+ high-traffic web applications using React and Node.js.
- Implemented automated testing suites using Jest and Cypress, reducing production bugs by 30%.
- Collaborated with UX designers to implement responsive designs, ensuring cross-browser compatibility.

EDUCATION
Bachelor of Science in Computer Science | University of Technology | 2014 – 2018

PROJECTS
Open Source Contributor | [PROJECT NAME]
- Contributed to a popular React component library with over 10k stars on GitHub.
- Fixed critical security vulnerabilities and improved documentation.`,
    coverLetterContent: `Dear [Hiring Manager Name],

I am writing to express my strong interest in the [Job Title] position at [Company Name], as advertised on [Platform]. With over 5 years of experience in full-stack development and a passion for building scalable, user-centric applications, I am confident that my technical expertise and leadership skills make me an ideal candidate for your team.

In my current role as a Senior Software Engineer at TechFlow Solutions, I led the successful overhaul of our core dashboard, which directly resulted in a 40% increase in user engagement. I am particularly proud of my work in optimizing backend performance, where I achieved a 60% reduction in API response times. These experiences have honed my ability to solve complex technical challenges while keeping business goals at the forefront.

I have long admired [Company Name]'s commitment to [mention a specific company value or project], and I am eager to bring my skills in React, Node.js, and cloud architecture to help drive your mission forward. I am a firm believer in continuous learning and collaborative problem-solving, and I am excited about the possibility of contributing to your innovative team.

Thank you for your time and consideration. I look forward to the opportunity to discuss how my background and skills align with the needs of [Company Name].

Sincerely,

[Your Name]`,
    designTips: [
      "Use a clean, sans-serif font (e.g., Inter, Roboto) for a modern tech feel.",
      "Include a dedicated 'Technical Skills' section categorized by type.",
      "Hyperlink your GitHub and Portfolio prominently.",
      "Use bullet points to highlight quantifiable achievements (e.g., %, $)."
    ]
  },
  {
    id: 'health-1',
    title: 'Registered Nurse',
    industry: 'Healthcare',
    level: 'Mid',
    resumeContent: `[NAME], RN
[CITY, STATE] | [PHONE] | [EMAIL]
[NURSING LICENSE NUMBER]

PROFESSIONAL SUMMARY
Dedicated and compassionate Registered Nurse with 7+ years of experience in high-volume acute care settings. Expert in patient assessment, care planning, and emergency response. Committed to providing high-quality, patient-centered care and maintaining strict adherence to safety protocols.

CERTIFICATIONS & LICENSES
- Registered Nurse (RN), State Board of Nursing
- Basic Life Support (BLS) Certification
- Advanced Cardiovascular Life Support (ACLS) Certification
- Pediatric Advanced Life Support (PALS) Certification

PROFESSIONAL EXPERIENCE
Registered Nurse - ICU | City General Hospital | March 2019 – Present
- Provide comprehensive care for critically ill patients in a 20-bed ICU unit.
- Monitor vital signs, administer medications, and manage advanced life support equipment.
- Collaborate with a multidisciplinary team of physicians, therapists, and social workers to develop and implement care plans.
- Educate patients and families on disease management and post-discharge care.
- Recognized as "Nurse of the Month" for exceptional patient advocacy and clinical excellence.

Registered Nurse - Med-Surg | Lakeside Medical Center | June 2016 – Feb 2019
- Managed a diverse patient load of 5-7 patients per shift in a fast-paced medical-surgical unit.
- Performed wound care, IV therapy, and post-operative monitoring.
- Maintained accurate and detailed electronic health records (EHR) using Epic.
- Assisted in the orientation and training of new nursing staff and students.

EDUCATION
Bachelor of Science in Nursing (BSN) | State University School of Nursing | 2012 – 2016

SKILLS
- Patient Assessment & Triage
- Critical Care Nursing
- Medication Administration
- EHR Proficiency (Epic, Cerner)
- Wound Care & Phlebotomy
- Patient & Family Education`,
    coverLetterContent: `Dear [Hiring Manager Name],

I am writing to apply for the Registered Nurse position at [Hospital/Clinic Name], as listed on [Source]. As a highly skilled and compassionate nurse with over 7 years of experience in acute care and ICU environments, I am eager to bring my clinical expertise and dedication to patient-centered care to your esteemed healthcare team.

Throughout my career at City General Hospital, I have developed a strong foundation in managing complex patient cases and collaborating effectively within multidisciplinary teams. My experience in the ICU has sharpened my ability to remain calm and decisive in high-pressure situations, ensuring the best possible outcomes for my patients. I am particularly proud of my commitment to patient advocacy, which was recognized when I was named "Nurse of the Month."

I am drawn to [Hospital/Clinic Name] because of your reputation for [mention a specific hospital achievement or specialty]. I am confident that my skills in patient assessment, care planning, and advanced life support, combined with my empathetic approach to care, would make me a valuable asset to your nursing staff.

I am eager to discuss how my background and passion for nursing can contribute to the high standard of care at [Hospital/Clinic Name]. Thank you for considering my application.

Sincerely,

[Your Name], RN`,
    designTips: [
      "Prioritize your licenses and certifications at the top of the resume.",
      "Use a clean, professional layout with clear headings.",
      "Include specific clinical skills and EHR systems you are proficient in.",
      "Focus on patient outcomes and clinical excellence in your bullet points."
    ]
  },
  {
    id: 'edu-1',
    title: 'High School Teacher',
    industry: 'Education',
    level: 'Mid',
    resumeContent: `[NAME]
[CITY, STATE] | [PHONE] | [EMAIL]
[TEACHING CERTIFICATION DETAILS]

PROFESSIONAL SUMMARY
Enthusiastic and dedicated Educator with 6 years of experience teaching Mathematics at the high school level. Proven ability to create engaging lesson plans, foster a positive learning environment, and improve student performance. Skilled in integrating technology into the classroom and collaborating with parents and staff.

TEACHING EXPERIENCE
Mathematics Teacher | Westview High School | Aug 2020 – Present
- Develop and implement curriculum for Algebra I, Geometry, and AP Calculus.
- Utilize interactive whiteboards and online learning platforms (Google Classroom, Canvas) to enhance student engagement.
- Achieved a 15% increase in standardized test scores across all classes through targeted intervention and differentiated instruction.
- Lead the "Mathletes" after-school club, coaching students for regional competitions.
- Organize and lead parent-teacher conferences to discuss student progress and goals.

Mathematics Teacher | Northside Academy | Aug 2018 – June 2020
- Taught diverse groups of students with varying learning needs and styles.
- Created a supportive classroom culture focused on growth mindset and collaborative problem-solving.
- Developed a peer-tutoring program that served over 50 students per semester.
- Participated in school-wide curriculum development committees.

EDUCATION
Master of Arts in Education | State College | 2016 – 2018
Bachelor of Science in Mathematics | University of Arts & Sciences | 2012 – 2016

SKILLS & CERTIFICATIONS
- State Teaching Certification (Mathematics, Grades 7-12)
- Curriculum Development
- Differentiated Instruction
- Classroom Management
- Educational Technology (LMS, Interactive Tools)
- Student Assessment & Data Analysis`,
    coverLetterContent: `Dear [Principal/Hiring Manager Name],

I am writing to express my enthusiastic interest in the High School Mathematics Teacher position at [School Name], as advertised on [Platform]. With 6 years of experience in secondary education and a deep commitment to fostering a love for mathematics in my students, I am excited about the opportunity to join your dedicated faculty.

In my current role at Westview High School, I have successfully developed and implemented engaging curricula for a range of mathematics courses, from Algebra to AP Calculus. I am particularly proud of the 15% increase in standardized test scores my students achieved through the use of differentiated instruction and data-driven interventions. I believe that every student has the potential to succeed in math, and I strive to create a classroom environment where they feel supported and challenged.

I am impressed by [School Name]'s focus on [mention a specific school program or value, e.g., STEM integration or community service]. I am eager to bring my experience in educational technology and my passion for student mentorship to your school community. I am a collaborative educator who values open communication with parents, colleagues, and administrators to ensure the best possible outcomes for all students.

Thank you for considering my application. I look forward to the possibility of discussing how my teaching philosophy and experience align with the goals of [School Name].

Sincerely,

[Your Name]`,
    designTips: [
      "Include your teaching certifications and subject area expertise prominently.",
      "Highlight specific student outcomes or program successes.",
      "Mention your proficiency with educational technology and LMS platforms.",
      "Use a professional yet accessible tone that reflects your teaching style."
    ]
  },
  {
    id: 'fin-1',
    title: 'Financial Analyst',
    industry: 'Finance',
    level: 'Mid',
    resumeContent: `[NAME]
[CITY, STATE] | [PHONE] | [EMAIL]
[LINKEDIN URL]

PROFESSIONAL SUMMARY
Detail-oriented Financial Analyst with 4+ years of experience in financial modeling, forecasting, and data analysis. Proven ability to provide actionable insights that drive strategic decision-making and improve profitability. Expert in Excel and financial software.

SKILLS
- Financial Modeling & Valuation (DCF, LBO, Comparable Analysis)
- Budgeting & Forecasting
- Variance Analysis
- Data Visualization (Tableau, Power BI)
- Advanced Excel (VBA, Macros, Pivot Tables)
- Financial Software (Bloomberg Terminal, SAP, Oracle)

PROFESSIONAL EXPERIENCE
Financial Analyst | Global Capital Partners | Jan 2021 – Present
- Develop and maintain complex financial models to support investment decisions and strategic planning.
- Conduct in-depth market research and competitor analysis to identify growth opportunities.
- Prepare monthly and quarterly financial reports for senior management, highlighting key performance indicators (KPIs).
- Identified $500k in annual cost savings through a comprehensive review of operational expenses.
- Assist in the preparation of annual budgets and long-term financial forecasts.

Junior Financial Analyst | Mid-Market Ventures | June 2019 – Dec 2020
- Supported the senior finance team in data collection and analysis for various projects.
- Maintained financial databases and ensured data accuracy and integrity.
- Assisted in the preparation of financial statements and audit schedules.
- Developed automated reporting templates in Excel, reducing report generation time by 30%.

EDUCATION
Bachelor of Business Administration in Finance | Finance Institute | 2015 – 2019
CFA Level II Candidate

CERTIFICATIONS
- Chartered Financial Analyst (CFA) - Level I Passed
- FMVA® Certification (Financial Modeling & Valuation Analyst)`,
    coverLetterContent: `Dear [Hiring Manager Name],

I am writing to apply for the Financial Analyst position at [Company Name], as listed on [Source]. With over 4 years of experience in financial modeling, strategic analysis, and data-driven decision-making, I am confident that my skills and background make me a strong fit for your finance team.

In my current role at Global Capital Partners, I have developed a deep expertise in building complex financial models to support high-stakes investment decisions. I am particularly proud of my work in identifying $500k in annual cost savings through a rigorous analysis of our operational expenses. My ability to translate complex data into clear, actionable insights has been instrumental in helping our senior management team navigate challenging market conditions.

I have long admired [Company Name]'s [mention a specific company achievement or market position]. I am eager to bring my advanced Excel skills, proficiency in financial software, and analytical mindset to help [Company Name] achieve its financial goals. I am a highly motivated professional who thrives in fast-paced environments and is committed to delivering accurate and impactful financial analysis.

Thank you for your time and consideration. I look forward to the opportunity to discuss how my experience and skills can contribute to the success of [Company Name].

Sincerely,

[Your Name]`,
    designTips: [
      "Use a traditional, conservative layout with a professional font (e.g., Garamond, Times New Roman).",
      "Highlight certifications like CFA, CPA, or FMVA early in the resume.",
      "Quantify your impact with specific dollar amounts and percentages.",
      "Ensure your 'Skills' section emphasizes technical proficiency in Excel and financial software."
    ]
  },
  {
    id: 'mark-1',
    title: 'Marketing Manager',
    industry: 'Marketing',
    level: 'Mid',
    resumeContent: `[NAME]
[CITY, STATE] | [PHONE] | [EMAIL]
[LINKEDIN URL] | [PORTFOLIO URL]

PROFESSIONAL SUMMARY
Results-driven Marketing Manager with 6+ years of experience in developing and executing multi-channel marketing campaigns. Expert in brand strategy, digital marketing, and data analytics. Proven track record of increasing brand awareness and driving lead generation.

CORE COMPETENCIES
- Brand Strategy & Positioning
- Digital Marketing (SEO, SEM, PPC)
- Social Media Management
- Content Marketing & Copywriting
- Email Marketing (Mailchimp, HubSpot)
- Data Analytics (Google Analytics, Meta Business Suite)

PROFESSIONAL EXPERIENCE
Marketing Manager | Creative Pulse Agency | Feb 2020 – Present
- Lead the development and execution of integrated marketing campaigns for a diverse portfolio of clients.
- Managed an annual marketing budget of $500k, consistently achieving a 4x ROI.
- Increased website traffic by 50% and social media engagement by 75% through targeted content strategies.
- Oversee a team of 4 creative professionals, including designers and copywriters.
- Utilize A/B testing and data analysis to optimize campaign performance and improve conversion rates.

Marketing Coordinator | Bright Spark Media | June 2017 – Jan 2020
- Assisted in the planning and execution of social media campaigns and email marketing initiatives.
- Wrote and edited blog posts, newsletters, and website copy.
- Monitored and reported on campaign metrics using Google Analytics.
- Coordinated logistics for industry events and trade shows.

EDUCATION
Bachelor of Arts in Marketing & Communications | State University | 2013 – 2017

PROJECTS & AWARDS
- "Best Digital Campaign" Award, Regional Marketing Association (2022)
- Led the rebranding project for [CLIENT NAME], resulting in a 20% increase in brand recognition.`,
    coverLetterContent: `Dear [Hiring Manager Name],

I am writing to express my strong interest in the Marketing Manager position at [Company Name], as advertised on [Platform]. With over 6 years of experience in crafting compelling brand stories and driving impactful multi-channel campaigns, I am excited about the opportunity to bring my creative and analytical skills to your innovative marketing team.

In my current role at Creative Pulse Agency, I have successfully led integrated marketing strategies that have consistently delivered high ROI for our clients. I am particularly proud of my work in increasing website traffic by 50% through a data-driven content strategy. My experience in managing budgets and leading creative teams has prepared me to take on the challenges of a fast-paced marketing environment like the one at [Company Name].

I have been following [Company Name]'s recent [mention a specific marketing campaign or product launch] and was deeply impressed by your [mention a specific aspect you liked]. I am eager to bring my expertise in SEO, social media, and brand positioning to help [Company Name] continue to grow its market presence and connect with its audience in meaningful ways.

Thank you for considering my application. I am eager to discuss how my background and passion for marketing can help drive [Company Name]'s success.

Sincerely,

[Your Name]`,
    designTips: [
      "Use a modern, visually appealing layout that reflects your creative brand.",
      "Include a link to your portfolio or specific campaign examples.",
      "Quantify your successes with metrics like ROI, traffic growth, and conversion rates.",
      "Highlight your proficiency with marketing tools and analytics platforms."
    ]
  },
  {
    id: 'eng-1',
    title: 'Mechanical Engineer',
    industry: 'Engineering',
    level: 'Mid',
    resumeContent: `[NAME]
[CITY, STATE] | [PHONE] | [EMAIL]
[LINKEDIN URL]

PROFESSIONAL SUMMARY
Innovative Mechanical Engineer with 5+ years of experience in product design, development, and manufacturing. Expert in CAD software and thermal analysis. Proven ability to manage complex engineering projects from concept to production while ensuring quality and cost-efficiency.

TECHNICAL SKILLS
- CAD Software: SolidWorks, AutoCAD, Autodesk Inventor
- Analysis Tools: ANSYS, MATLAB, Finite Element Analysis (FEA)
- Manufacturing: CNC Machining, Injection Molding, 3D Printing
- Standards: ASME, ISO 9001, GD&T
- Project Management: Agile, MS Project

PROFESSIONAL EXPERIENCE
Mechanical Engineer | Precision Engineering Corp | Jan 2021 – Present
- Design and develop mechanical components for industrial automation systems using SolidWorks.
- Conduct FEA and thermal analysis to ensure product reliability and performance.
- Collaborate with manufacturing teams to optimize production processes and reduce material waste by 15%.
- Manage project timelines and budgets, ensuring on-time delivery of high-quality products.
- Lead cross-functional teams in the resolution of complex design and manufacturing issues.

Junior Mechanical Engineer | Apex Manufacturing | June 2018 – Dec 2020
- Assisted in the design and testing of mechanical prototypes.
- Prepared detailed engineering drawings and documentation.
- Conducted quality control inspections and performance testing.
- Contributed to the design of a new product line that increased company revenue by 10%.

EDUCATION
Bachelor of Science in Mechanical Engineering | Engineering University | 2014 – 2018

CERTIFICATIONS
- Professional Engineer (PE) License
- Certified SolidWorks Professional (CSWP)`,
    coverLetterContent: `Dear [Hiring Manager Name],

I am writing to apply for the Mechanical Engineer position at [Company Name], as listed on [Source]. With over 5 years of experience in product design, FEA analysis, and manufacturing optimization, I am confident that my technical skills and problem-solving abilities make me an ideal candidate for your engineering team.

In my current role at Precision Engineering Corp, I have successfully designed complex mechanical components for industrial automation, consistently focusing on reliability and cost-efficiency. I am particularly proud of my collaboration with our manufacturing teams, which resulted in a 15% reduction in material waste. My experience in managing projects from concept to production has given me a comprehensive understanding of the engineering lifecycle.

I have long admired [Company Name]'s commitment to [mention a specific engineering achievement or project]. I am eager to bring my expertise in SolidWorks, ANSYS, and GD&T to help [Company Name] continue to innovate and deliver high-quality engineering solutions. I am a dedicated professional who thrives on technical challenges and is committed to continuous improvement.

Thank you for your time and consideration. I look forward to the opportunity to discuss how my background and skills can contribute to the success of [Company Name].

Sincerely,

[Your Name]`,
    designTips: [
      "Use a clean, structured layout that emphasizes your technical skills and certifications.",
      "List specific CAD and analysis software you are proficient in.",
      "Focus on quantifiable achievements in design optimization and cost reduction.",
      "Include your Professional Engineer (PE) license prominently if applicable."
    ]
  },
  {
    id: 'hosp-1',
    title: 'Hotel Manager',
    industry: 'Hospitality',
    level: 'Executive',
    resumeContent: `[NAME]
[CITY, STATE] | [PHONE] | [EMAIL]
[LINKEDIN URL]

PROFESSIONAL SUMMARY
Dynamic and results-oriented Hotel Manager with 10+ years of experience in luxury hospitality management. Proven track record of improving guest satisfaction, increasing revenue, and leading high-performing teams. Expert in operational excellence and brand standards.

CORE COMPETENCIES
- Operations Management
- Revenue Management & Budgeting
- Guest Experience Optimization
- Team Leadership & Training
- Strategic Planning
- Brand Standard Compliance

PROFESSIONAL EXPERIENCE
General Manager | Grand Plaza Luxury Hotel | March 2018 – Present
- Oversee all aspects of operations for a 300-room luxury hotel, including front office, housekeeping, and F&B.
- Increased annual revenue by 20% through strategic pricing and targeted marketing initiatives.
- Achieved a consistent 95% guest satisfaction rating, the highest in the region.
- Manage a diverse team of 150+ employees, focusing on professional development and engagement.
- Implemented new sustainability initiatives that reduced operational costs by 10%.

Assistant General Manager | Seaside Resort & Spa | June 2014 – Feb 2018
- Supported the General Manager in day-to-day operations and strategic planning.
- Managed the front office and guest services departments, ensuring seamless check-in/out processes.
- Led the implementation of a new property management system (PMS), improving operational efficiency.
- Coordinated large-scale events and conferences, ensuring exceptional service delivery.

EDUCATION
Bachelor of Science in Hospitality Management | Hospitality College | 2010 – 2014

AWARDS & RECOGNITION
- "Hotelier of the Year" - Regional Hospitality Association (2021)
- 5-Star Rating Achievement for Grand Plaza Luxury Hotel`,
    coverLetterContent: `Dear [Hiring Manager Name],

I am writing to express my strong interest in the General Manager position at [Hotel Name], as advertised on [Platform]. With over 10 years of experience in luxury hospitality management and a proven track record of driving operational excellence and guest satisfaction, I am excited about the opportunity to lead your prestigious hotel team.

In my current role as General Manager of the Grand Plaza Luxury Hotel, I have successfully increased annual revenue by 20% while maintaining a 95% guest satisfaction rating. I am a firm believer that exceptional service is built on a foundation of strong team leadership and a commitment to brand standards. My experience in managing large-scale operations and diverse teams has prepared me to take on the challenges of a premier property like [Hotel Name].

I have long admired [Hotel Name]'s reputation for [mention a specific hotel feature or service]. I am eager to bring my strategic mindset, operational expertise, and passion for hospitality to help [Hotel Name] continue to set the standard for luxury in the region.

Thank you for considering my application. I look forward to the possibility of discussing how my leadership and experience can contribute to the continued success of [Hotel Name].

Sincerely,

[Your Name]`,
    designTips: [
      "Use a clean, elegant layout that reflects the standards of the hospitality industry.",
      "Highlight your experience with revenue management and guest satisfaction metrics.",
      "Emphasize your leadership skills and the size of the teams you have managed.",
      "Include any industry awards or specific achievements in operational efficiency."
    ]
  },
  {
    id: 'tech-2',
    title: 'Junior Web Developer',
    industry: 'Technology',
    level: 'Entry',
    resumeContent: `[NAME]
[CITY, STATE] | [PHONE] | [EMAIL]
[GITHUB URL] | [PORTFOLIO URL]

OBJECTIVE
Aspiring Web Developer with a strong foundation in front-end technologies and a passion for creating responsive, user-friendly web applications. Recent graduate of [UNIVERSITY/BOOTCAMP] looking to contribute to a dynamic development team.

TECHNICAL SKILLS
- Languages: HTML5, CSS3, JavaScript (ES6+)
- Frameworks: React, Bootstrap
- Tools: Git, VS Code, NPM
- Design: Figma, Responsive Design

EDUCATION
Full Stack Web Development Certificate | [BOOTCAMP NAME] | [YEAR]
Bachelor of Arts in Graphic Design | [UNIVERSITY NAME] | [YEAR]

PROJECTS
Personal Portfolio Website
- Designed and developed a responsive portfolio site using React and Tailwind CSS.
- Implemented a contact form with validation and integrated a headless CMS for blog posts.

Weather Dashboard App
- Built a weather application that fetches real-time data from the OpenWeatherMap API.
- Features include location search, 5-day forecast, and dynamic background changes based on weather conditions.

E-commerce Product Page
- Created a functional product page with image gallery, cart functionality, and mobile-first design.
- Focused on accessibility and semantic HTML.

EXPERIENCE
Graphic Design Intern | [COMPANY NAME] | [DATES]
- Assisted in the creation of digital marketing assets for social media and email campaigns.
- Collaborated with the marketing team to ensure brand consistency across all platforms.`,
    coverLetterContent: `Dear [Hiring Manager Name],

I am writing to express my enthusiastic interest in the Junior Web Developer position at [Company Name]. As a recent graduate of [Bootcamp/University] with a strong foundation in React and responsive design, I am eager to bring my technical skills and creative problem-solving abilities to your development team.

During my intensive training at [Bootcamp Name], I developed a deep passion for front-end development. My final project, a comprehensive weather dashboard, allowed me to master API integration and state management in React. I am particularly proud of my ability to write clean, maintainable code and my commitment to creating accessible web experiences.

I have been a long-time follower of [Company Name]'s work, especially [mention a specific project or feature]. I am drawn to your commitment to [mention a company value], and I am excited about the possibility of contributing to such an innovative environment. I am a fast learner, a dedicated team player, and I am eager to grow my skills under the mentorship of your experienced developers.

Thank you for considering my application. I have included links to my GitHub and portfolio, and I look forward to the opportunity to discuss how my skills and enthusiasm can benefit [Company Name].

Sincerely,

[Your Name]`,
    designTips: [
      "Focus on your projects and the specific technologies used in each.",
      "Include a clear 'Objective' or 'Summary' that highlights your passion and readiness to learn.",
      "Hyperlink your GitHub and live project demos.",
      "Keep the layout simple and professional, focusing on readability."
    ]
  },
  {
    id: 'mark-2',
    title: 'Marketing Intern',
    industry: 'Marketing',
    level: 'Entry',
    resumeContent: `[NAME]
[CITY, STATE] | [PHONE] | [EMAIL]
[LINKEDIN URL]

OBJECTIVE
Highly motivated Marketing student with strong communication skills and a passion for digital storytelling. Seeking a Marketing Internship at [COMPANY NAME] to apply my knowledge of social media strategy, content creation, and market research.

EDUCATION
Bachelor of Science in Marketing (In Progress) | [UNIVERSITY NAME] | Expected Graduation: [YEAR]
- GPA: 3.8/4.0
- Relevant Coursework: Digital Marketing, Consumer Behavior, Market Research, Brand Management

SKILLS
- Social Media: Instagram, TikTok, LinkedIn, Meta Business Suite
- Content Creation: Canva, Adobe Spark, Basic Video Editing
- Tools: Google Analytics (Beginner), Mailchimp, Microsoft Office
- Soft Skills: Creative Writing, Public Speaking, Team Collaboration

EXPERIENCE
Social Media Coordinator | [UNIVERSITY CLUB NAME] | [DATES]
- Managed the club's Instagram and TikTok accounts, increasing follower count by 20% in one semester.
- Created engaging visual content and captions to promote club events and initiatives.
- Analyzed engagement metrics to optimize posting schedules and content types.

Campus Ambassador | [BRAND NAME] | [DATES]
- Promoted [BRAND NAME] products to the student body through on-campus events and social media promotion.
- Collected feedback from students and reported insights to the regional marketing manager.
- Distributed promotional materials and organized product demonstrations.

VOLUNTEER WORK
Marketing Volunteer | [LOCAL NON-PROFIT] | [DATES]
- Assisted in the development of a monthly newsletter for donors and volunteers.
- Helped manage the organization's Facebook page and promote community events.`,
    coverLetterContent: `Dear [Hiring Manager Name],

I am writing to apply for the Marketing Internship position at [Company Name], as advertised on [Platform]. As a current Marketing student at [University Name] with a passion for digital strategy and content creation, I am eager to contribute to your team while gaining valuable industry experience.

Through my role as Social Media Coordinator for [University Club], I have developed a strong understanding of how to build and engage an online community. I successfully increased our Instagram following by 20% through consistent, high-quality content and strategic engagement. I am particularly interested in [Company Name] because of your innovative approach to [mention a specific marketing campaign or brand value].

I am a creative thinker with a strong work ethic and a desire to learn from the best in the industry. I am confident that my skills in social media management, content creation, and market research, combined with my enthusiasm for the [Company Name] brand, make me an ideal candidate for this internship.

Thank you for your time and consideration. I look forward to the opportunity to discuss how I can support your marketing efforts this summer.

Sincerely,

[Your Name]`,
    designTips: [
      "Highlight your relevant coursework and academic achievements.",
      "Focus on any leadership roles or volunteer work that demonstrate initiative and creativity.",
      "Include specific metrics (e.g., % increase in followers) to show impact.",
      "Use a clean, modern layout with a touch of personality."
    ]
  },
  {
    id: 'tech-3',
    title: 'Chief Technology Officer (CTO)',
    industry: 'Technology',
    level: 'Executive',
    resumeContent: `[NAME]
[CITY, STATE] | [PHONE] | [EMAIL]
[LINKEDIN URL]

EXECUTIVE PROFILE
Visionary Technology Executive with 15+ years of experience in leading high-growth technology organizations. Expert in digital transformation, product innovation, and building world-class engineering teams. Proven ability to align technology strategy with business objectives to drive revenue and market share.

CORE COMPETENCIES
- Strategic Technology Planning
- Product Development & Innovation
- Digital Transformation & Cloud Migration
- Team Leadership & Mentorship (100+ staff)
- Budget Management ($10M+)
- Cybersecurity & Data Privacy
- M&A Due Diligence & Integration

PROFESSIONAL EXPERIENCE
Chief Technology Officer | GlobalTech Solutions | Jan 2019 – Present
- Lead the global technology organization of 150+ engineers, designers, and product managers.
- Spearheaded a company-wide digital transformation initiative, migrating 90% of infrastructure to AWS and reducing operational costs by 30%.
- Launched 5 new product lines that contributed to a 40% increase in annual recurring revenue (ARR).
- Established a robust cybersecurity framework, achieving ISO 27001 certification and ensuring 100% compliance with GDPR.
- Manage an annual technology budget of $15M, consistently delivering projects under budget and on time.

VP of Engineering | Innovate Software Inc. | June 2014 – Dec 2018
- Scaled the engineering team from 20 to 80 developers during a period of rapid growth.
- Implemented Agile methodologies across the organization, improving product delivery speed by 50%.
- Led the development of a flagship SaaS platform that reached 1M+ active users within two years.
- Oversaw the successful integration of technology stacks following three strategic acquisitions.

Director of Software Development | Tech Pioneers | Jan 2010 – May 2014
- Managed multiple software development teams focused on enterprise-level applications.
- Drove technical excellence through the implementation of CI/CD pipelines and automated testing.

EDUCATION
Master of Business Administration (MBA) | [UNIVERSITY NAME]
Bachelor of Science in Computer Science | [UNIVERSITY NAME]

BOARD MEMBERSHIPS & ADVISORY
- Advisory Board Member, [TECH ASSOCIATION NAME]
- Keynote Speaker at [MAJOR TECH CONFERENCE]`,
    coverLetterContent: `Dear [CEO/Board Member Name],

I am writing to express my strong interest in the Chief Technology Officer position at [Company Name]. As a visionary technology leader with over 15 years of experience in driving innovation and scaling high-growth organizations, I am eager to bring my strategic expertise and passion for technical excellence to your executive team.

Throughout my career, I have consistently focused on aligning technology initiatives with core business objectives. In my current role as CTO at GlobalTech Solutions, I led a comprehensive digital transformation that not only modernized our infrastructure but also directly contributed to a 40% increase in ARR. I am a firm believer that technology should be a catalyst for growth, and I have a proven track record of building and mentoring world-class teams that deliver exceptional results.

I have long admired [Company Name]'s [mention a specific company achievement or market position]. I am particularly impressed by your commitment to [mention a specific company value or future goal]. I am confident that my experience in strategic planning, product innovation, and operational excellence makes me an ideal candidate to lead [Company Name]'s technology organization into its next phase of growth.

I look forward to the opportunity to discuss how my leadership and technical vision can help [Company Name] achieve its ambitious goals. Thank you for your time and consideration.

Sincerely,

[Your Name]`,
    designTips: [
      "Use a sophisticated, high-level layout that emphasizes strategic impact and leadership.",
      "Focus on 'Core Competencies' and high-level achievements rather than technical details.",
      "Quantify your impact on revenue, growth, and operational efficiency.",
      "Include board memberships, advisory roles, and public speaking engagements."
    ]
  }
];

const TemplatesPage: React.FC = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('Technology');
  const [viewMode, setViewMode] = useState<'resume' | 'coverLetter'>('resume');
  const [searchQuery, setSearchQuery] = useState('');

  const industries = Array.from(new Set(templates.map(t => t.industry)));
  
  const filteredTemplates = templates.filter(t => 
    t.industry === selectedIndustry && 
    (t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
     t.level.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const [activeTemplateId, setActiveTemplateId] = useState(filteredTemplates[0]?.id);
  const activeTemplate = templates.find(t => t.id === activeTemplateId) || filteredTemplates[0];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  const industryIcons: Record<string, React.ReactNode> = {
    'Technology': <Code2 className="w-5 h-5" />,
    'Healthcare': <Stethoscope className="w-5 h-5" />,
    'Education': <GraduationCap className="w-5 h-5" />,
    'Finance': <TrendingUp className="w-5 h-5" />,
    'Marketing': <Megaphone className="w-5 h-5" />,
    'Engineering': <Settings2 className="w-5 h-5" />,
    'Hospitality': <Coffee className="w-5 h-5" />
  };

  return (
    <AppLayout showSidebar={true}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">
            Resume & Cover Letter <span className="text-blue-600">Templates</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl font-medium">
            Browse our comprehensive collection of industry-standard templates. 
            Tailored for every career stage, from entry-level to executive leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="p-4 bg-slate-50 border-b border-slate-100">
                <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs">Industries</h3>
              </div>
              <div className="p-2">
                {industries.map((industry) => (
                  <button
                    key={industry}
                    onClick={() => {
                      setSelectedIndustry(industry);
                      const first = templates.find(t => t.industry === industry);
                      if (first) setActiveTemplateId(first.id);
                    }}
                    className={cn(
                      "w-full flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all duration-200",
                      selectedIndustry === industry 
                        ? "bg-blue-600 text-white font-bold shadow-lg shadow-blue-100" 
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    {industryIcons[industry]}
                    <span className="text-sm">{industry}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-xl shadow-blue-100">
              <h4 className="font-black text-lg mb-2">Need a Custom Resume?</h4>
              <p className="text-blue-100 text-sm mb-4 font-medium">Use our AI-powered builder to create a personalized resume in minutes.</p>
              <button 
                onClick={() => window.location.href = '/builder'}
                className="w-full py-3 bg-white text-blue-600 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors"
              >
                Go to Builder
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-6">
            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-3xl border border-slate-100 shadow-sm">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input 
                  type="text"
                  placeholder="Search templates (e.g. Manager, Entry)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm font-medium"
                />
              </div>
              <div className="flex bg-slate-100 p-1 rounded-2xl w-full md:w-auto">
                <button
                  onClick={() => setViewMode('resume')}
                  className={cn(
                    "flex-1 md:flex-none px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
                    viewMode === 'resume' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <FileText className="w-4 h-4" />
                    <span>Resume</span>
                  </div>
                </button>
                <button
                  onClick={() => setViewMode('coverLetter')}
                  className={cn(
                    "flex-1 md:flex-none px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
                    viewMode === 'coverLetter' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>Cover Letter</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Template List (Horizontal Scroll on Mobile) */}
            <div className="flex space-x-4 overflow-x-auto pb-2 no-scrollbar">
              {filteredTemplates.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTemplateId(t.id)}
                  className={cn(
                    "flex-shrink-0 px-6 py-3 rounded-2xl border transition-all duration-200",
                    activeTemplateId === t.id 
                      ? "bg-slate-900 border-slate-900 text-white shadow-lg" 
                      : "bg-white border-slate-100 text-slate-600 hover:border-slate-300"
                  )}
                >
                  <div className="flex flex-col items-start">
                    <span className="text-sm font-black tracking-tight">{t.title}</span>
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-widest mt-1",
                      activeTemplateId === t.id ? "text-slate-400" : "text-slate-400"
                    )}>{t.level} Level</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Active Template Content */}
            <AnimatePresence mode="wait">
              {activeTemplate && (
                <motion.div
                  key={activeTemplate.id + viewMode}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 xl:grid-cols-3 gap-8"
                >
                  {/* Content Preview */}
                  <div className="xl:col-span-2 space-y-6">
                    <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
                      <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                            {viewMode === 'resume' ? <FileText className="w-5 h-5 text-blue-600" /> : <Mail className="w-5 h-5 text-purple-600" />}
                          </div>
                          <div>
                            <h3 className="font-black text-slate-900 tracking-tight">{activeTemplate.title}</h3>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{viewMode === 'resume' ? 'Resume Template' : 'Cover Letter Example'}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => copyToClipboard(viewMode === 'resume' ? activeTemplate.resumeContent : activeTemplate.coverLetterContent)}
                            className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm"
                            title="Copy to Clipboard"
                          >
                            <Copy className="w-5 h-5" />
                          </button>
                          <button 
                            className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm"
                            title="Download as Text"
                          >
                            <Download className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                      <div className="p-8 md:p-12 bg-slate-50/30">
                        <pre className="whitespace-pre-wrap font-mono text-sm text-slate-700 leading-relaxed bg-white p-8 rounded-3xl border border-slate-100 shadow-inner min-h-[600px]">
                          {viewMode === 'resume' ? activeTemplate.resumeContent : activeTemplate.coverLetterContent}
                        </pre>
                      </div>
                    </div>
                  </div>

                  {/* Sidebar Info */}
                  <div className="space-y-6">
                    <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-lg">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                          <Info className="w-5 h-5 text-blue-600" />
                        </div>
                        <h4 className="font-black text-slate-900 tracking-tight">Design Tips</h4>
                      </div>
                      <ul className="space-y-4">
                        {activeTemplate.designTips.map((tip, i) => (
                          <li key={i} className="flex items-start space-x-3 group">
                            <div className="mt-1.5 w-1.5 h-1.5 bg-blue-600 rounded-full flex-shrink-0 group-hover:scale-150 transition-transform" />
                            <span className="text-sm text-slate-600 font-medium leading-relaxed">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-slate-900 rounded-3xl p-8 text-white shadow-xl">
                      <h4 className="font-black text-lg mb-4 flex items-center space-x-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                        <span>Industry Standards</span>
                      </h4>
                      <div className="space-y-4">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Experience Level</p>
                          <p className="text-sm font-medium">{activeTemplate.level} Professional</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">ATS Friendly</p>
                          <p className="text-sm font-medium">Optimized for standard parsing systems.</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Formatting</p>
                          <p className="text-sm font-medium">Standard A4/Letter sizing recommended.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {!activeTemplate && (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[3rem] border border-slate-100 shadow-sm">
                <Search className="w-16 h-16 text-slate-200 mb-4" />
                <h3 className="text-xl font-black text-slate-900 mb-2">No templates found</h3>
                <p className="text-slate-500 font-medium">Try adjusting your search or selecting a different industry.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default TemplatesPage;
