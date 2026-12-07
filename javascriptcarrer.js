var getstarted = document.getElementById("start");
var loginblock = document.getElementById("login");
if (getstarted != null) {
    getstarted.addEventListener("click", function(){
        loginblock.style.display = "block";
    });
}

var home = document.getElementById("loginbutton");
if (home != null) {
    home.addEventListener("click", function(){
        window.location.href = "carrerhomepage.html";
    });
}

var profile1 = document.getElementById("profile_pop");
var pop = document.getElementById("profile");
if (pop != null) {
    pop.addEventListener("click", function(){
        profile1.style.display = "block";
    });
}

var exit_profile = document.getElementById("exit");
if (exit_profile != null) {
    exit_profile.addEventListener("click", function(){
        profile1.style.display = "none";
    });
}

// Helper function to update the details box and 3 bottom cards
function updateSectionBox(t, s, d, sk, r, n1, l1, n2, l2, n3, l3) {
    var box = document.getElementById("details_box");
    document.getElementById("d_title").innerText = t;
    document.getElementById("d_salary").innerText = s;
    document.getElementById("d_days").innerText = d;
    document.getElementById("d_skills").innerText = sk;
    document.getElementById("d_roles").innerText = r;

    document.getElementById("c_name1").innerText = n1;
    document.getElementById("c_link1").href = l1;

    document.getElementById("c_name2").innerText = n2;
    document.getElementById("c_link2").href = l2;

    document.getElementById("c_name3").innerText = n3;
    document.getElementById("c_link3").href = l3;

    box.style.display = "block";
    box.scrollIntoView();
}

// 1. Career Paths Page (carrerpatggg.html)
function showDomain(domain) {
    if (domain == "fullstack") {
        updateSectionBox(
            "Full Stack Development",
            "6 LPA - 14 LPA",
            "120 Days (4 Months)",
            "HTML, CSS, JavaScript, Java / Node.js, React, SQL",
            "Full Stack Developer, Software Engineer, Frontend/Backend Developer",
            "IBM Full Stack Software Developer Certificate", "https://www.coursera.org/professional-certificates/ibm-full-stack-cloud-developer",
            "Meta Front-End Developer Certificate", "https://www.coursera.org/professional-certificates/meta-front-end-developer",
            "Meta Back-End Developer Certificate", "https://www.coursera.org/professional-certificates/meta-back-end-developer"
        );
    } 
    else if (domain == "cloud") {
        updateSectionBox(
            "Cloud & DevOps",
            "7 LPA - 16 LPA",
            "100 Days (3.5 Months)",
            "Linux, AWS / Azure, Docker, Kubernetes, Git, CI/CD",
            "Cloud Engineer, DevOps Architect, Site Reliability Engineer",
            "IBM DevOps and Software Engineering Certificate", "https://www.coursera.org/professional-certificates/ibm-devops-and-software-engineering",
            "AWS Cloud Solutions Architect Certificate", "https://www.coursera.org/professional-certificates/aws-cloud-solutions-architect",
            "Google Cloud Engineering Certificate", "https://www.coursera.org/professional-certificates/cloud-engineering-gcp"
        );
    } 
    else if (domain == "business") {
        updateSectionBox(
            "Business & Data Analytics",
            "6 LPA - 12 LPA",
            "90 Days (3 Months)",
            "Excel, SQL, Python, Power BI / Tableau, Business Strategy",
            "Business Analyst, Data Analyst, Product Analyst",
            "Google Data Analytics Professional Certificate", "https://www.coursera.org/professional-certificates/google-data-analytics",
            "Microsoft Power BI Data Analyst Certificate", "https://www.coursera.org/professional-certificates/microsoft-power-bi-data-analyst",
            "IBM Business Intelligence (BI) Analyst Certificate", "https://www.coursera.org/professional-certificates/ibm-business-intelligence-analyst"
        );
    } 
    else if (domain == "ai") {
        updateSectionBox(
            "AI & Machine Learning",
            "8 LPA - 18 LPA",
            "150 Days (5 Months)",
            "Python, Mathematics & Statistics, Scikit-Learn, TensorFlow, NLP",
            "ML Engineer, AI Developer, Data Scientist",
            "Stanford & DeepLearning.AI Machine Learning", "https://www.coursera.org/specializations/machine-learning-introduction",
            "Deep Learning Specialization", "https://www.coursera.org/specializations/deep-learning",
            "IBM AI Engineering Professional Certificate", "https://www.coursera.org/professional-certificates/ai-engineer"
        );
    } 
    else if (domain == "cyber") {
        updateSectionBox(
            "Cyber Security",
            "6.5 LPA - 15 LPA",
            "110 Days (3.5 Months)",
            "Computer Networks, Linux, Ethical Hacking, Cryptography, Firewalls",
            "Security Analyst, Penetration Tester, SOC Engineer",
            "Google Cybersecurity Professional Certificate", "https://www.coursera.org/professional-certificates/google-cybersecurity",
            "IBM Cybersecurity Analyst Certificate", "https://www.coursera.org/professional-certificates/ibm-cybersecurity-analyst",
            "Microsoft Cybersecurity Analyst Certificate", "https://www.coursera.org/professional-certificates/microsoft-cybersecurity-analyst"
        );
    } 
    else if (domain == "iot") {
        updateSectionBox(
            "Embedded & IoT Systems",
            "5.5 LPA - 12 LPA",
            "100 Days (3.5 Months)",
            "C / C++, Microcontrollers (ESP32, Arduino), Sensors, MQTT",
            "Embedded Engineer, IoT Developer, Firmware Engineer",
            "Programming the Internet of Things (IoT)", "https://www.coursera.org/specializations/iot",
            "Internet of Things and AI Cloud Specialization", "https://www.coursera.org/specializations/internet-of-things",
            "Embedded Software and Hardware Architecture", "https://www.coursera.org/learn/embedded-software-hardware"
        );
    }
}

// 2. Colleges Page (colleges.html)
function showCollege(college) {
    if (college == "iitm") {
        updateSectionBox(
            "IIT Madras - Chennai",
            "18 LPA - 24 LPA (Median)",
            "4 Years (B.Tech) / 5 Years (Dual Degree)",
            "JEE Main + JEE Advanced (Top All-India Rank) & 75% in Class 12",
            "Computer Science, Electrical, Mechanical, Aerospace, BS in Data Science",
            "IIT Madras Official Website", "https://www.iitm.ac.in/",
            "IITM BS in Data Science Portal", "https://study.iitm.ac.in/ds/",
            "JoSAA Counseling Portal", "https://josaa.nic.in/"
        );
    }
    else if (college == "nitt") {
        updateSectionBox(
            "NIT Tiruchirappalli (NIT Trichy)",
            "12 LPA - 16 LPA",
            "4 Years (B.Tech)",
            "JEE Main Score + JoSAA / CSAB Counseling (Home State & Other State Quotas)",
            "CSE, ECE, EEE, Mechanical, Instrumentation & Control",
            "NIT Trichy Official Portal", "https://www.nitt.edu/",
            "JoSAA Seat Allocation", "https://josaa.nic.in/",
            "JEE Main Official Portal", "https://jeemain.nta.nic.in/"
        );
    }
    else if (college == "ceg") {
        updateSectionBox(
            "Anna University (CEG Campus) - Chennai",
            "8 LPA - 12 LPA",
            "4 Years (B.E. / B.Tech)",
            "Tamil Nadu Engineering Admissions (TNEA) Class 12 PCM Cutoff",
            "CSE, IT, ECE, EEE, Mechanical, Civil Engineering",
            "Anna University Official Site", "https://www.annauniv.edu/",
            "TNEA Online Counseling", "https://www.tneaonline.org/",
            "CEG Campus Admissions", "https://ceg.annauniv.edu/"
        );
    }
    else if (college == "sece") {
        updateSectionBox(
            "Sri Eshwar College of Engineering - Coimbatore",
            "6 LPA - 12 LPA (Top Product Offers 15+ LPA)",
            "4 Years (B.E. / B.Tech)",
            "TNEA Counseling Cutoff or Management Quota (Class 12 PCM)",
            "CSBS, CSE, AI & DS, ECE, EEE, Mechanical Engineering",
            "Sri Eshwar Official Website", "https://sece.ac.in/",
            "TNEA Counseling Portal", "https://www.tneaonline.org/",
            "Full Stack & Coding Prep Track", "https://www.coursera.org/professional-certificates/ibm-full-stack-cloud-developer"
        );
    }
    else if (college == "aiims") {
        updateSectionBox(
            "AIIMS - New Delhi",
            "12 LPA - 18 LPA (Junior Resident / Clinical)",
            "5.5 Years (MBBS including 1-Year Internship)",
            "NEET UG National Entrance Exam (Top 50 All-India Rank)",
            "MBBS, B.Sc Nursing, Medical Research & Clinical Specializations",
            "AIIMS Exams Official Portal", "https://www.aiimsexams.ac.in/",
            "MCC Medical Counseling", "https://mcc.nic.in/",
            "Anatomy & Medical Foundations", "https://www.coursera.org/specializations/anatomy"
        );
    }
    else if (college == "srcc") {
        updateSectionBox(
            "Shri Ram College of Commerce (SRCC) - New Delhi",
            "10 LPA - 14 LPA",
            "3 Years / 4 Years (B.Com Hons / B.A. Economics Hons)",
            "CUET UG Score (Mathematics / Accountancy + Domain Subjects)",
            "B.Com (Hons), B.A. (Hons) Economics, Finance & Consulting Roles",
            "SRCC Official Website", "https://www.srcc.edu/",
            "CUET UG Official Portal", "https://exams.nta.ac.in/CUET-UG/",
            "Financial Markets Course", "https://www.coursera.org/learn/financial-markets-global"
        );
    }
}

// 3. Departments Page (departments.html)
function showDepartment(dept) {
    if (dept == "csbs") {
        updateSectionBox(
            "CSBS - Computer Science & Business Systems",
            "6 LPA - 14 LPA",
            "4 Years (8 Semesters)",
            "Data Structures, OOP (C++/Java), DBMS, Business Strategy, Financial Management, Analytics",
            "Software Developer, Business Analyst, Product Manager, Techno-Functional Consultant",
            "Google Business Intelligence Certificate", "https://www.coursera.org/professional-certificates/google-business-intelligence",
            "IBM Full Stack Developer Certificate", "https://www.coursera.org/professional-certificates/ibm-full-stack-cloud-developer",
            "Business Foundations Specialization", "https://www.coursera.org/specializations/wharton-business-foundations"
        );
    }
    else if (dept == "cse") {
        updateSectionBox(
            "CSE - Computer Science & Engineering",
            "6.5 LPA - 16 LPA",
            "4 Years (8 Semesters)",
            "Algorithms, Operating Systems, Computer Networks, Compilers, Cloud & Web Tech",
            "Software Development Engineer (SDE), Systems Architect, Cloud Engineer",
            "Algorithms Specialization (Stanford)", "https://www.coursera.org/specializations/algorithms",
            "Meta Back-End Developer Certificate", "https://www.coursera.org/professional-certificates/meta-back-end-developer",
            "Google IT Automation with Python", "https://www.coursera.org/professional-certificates/google-it-automation"
        );
    }
    else if (dept == "aids") {
        updateSectionBox(
            "AI & DS - Artificial Intelligence & Data Science",
            "7 LPA - 16 LPA",
            "4 Years (8 Semesters)",
            "Linear Algebra, Probability, Python, Machine Learning, Deep Learning, Big Data",
            "Data Scientist, Machine Learning Engineer, AI Research Analyst",
            "Machine Learning Specialization", "https://www.coursera.org/specializations/machine-learning-introduction",
            "IBM Data Science Professional Certificate", "https://www.coursera.org/professional-certificates/ibm-data-science",
            "Deep Learning Specialization", "https://www.coursera.org/specializations/deep-learning"
        );
    }
    else if (dept == "ece") {
        updateSectionBox(
            "ECE - Electronics & Communication Engineering",
            "5.5 LPA - 13 LPA",
            "4 Years (8 Semesters)",
            "Digital Electronics, Microcontrollers, Embedded C, VLSI, Signal Processing, IoT",
            "Embedded Systems Engineer, VLSI Design Engineer, Telecom & IoT Engineer",
            "Programming the Internet of Things", "https://www.coursera.org/specializations/iot",
            "Embedded Software & Hardware", "https://www.coursera.org/learn/embedded-software-hardware",
            "Introduction to Electronics", "https://www.coursera.org/learn/electronics"
        );
    }
    else if (dept == "eee") {
        updateSectionBox(
            "EEE - Electrical & Electronics Engineering",
            "5 LPA - 11 LPA",
            "4 Years (8 Semesters)",
            "Circuit Theory, Power Electronics, Electrical Machines, Control Systems, EV Tech",
            "Electrical Design Engineer, Power Systems Engineer, EV Powertrain Engineer",
            "Electric Vehicles and Mobility", "https://www.coursera.org/learn/electric-vehicles-mobility",
            "Solar Energy Basics", "https://www.coursera.org/learn/solar-energy-basics",
            "Industrial IoT on Google Cloud", "https://www.coursera.org/learn/iiot-google-cloud-platform"
        );
    }
    else if (dept == "mech") {
        updateSectionBox(
            "MECH - Mechanical Engineering",
            "4.5 LPA - 10 LPA",
            "4 Years (8 Semesters)",
            "Thermodynamics, Fluid Mechanics, CAD/CAM, Robotics, Manufacturing & Materials",
            "Design Engineer, Robotics & Automation Engineer, Supply Chain & Production Lead",
            "Autodesk CAD/CAM Specialization", "https://www.coursera.org/specializations/autodesk-cad-cam-manufacturing",
            "Modern Robotics Specialization", "https://www.coursera.org/specializations/modernrobotics",
            "Supply Chain Management", "https://www.coursera.org/specializations/supply-chain-management"
        );
    }
}

// 4. Exams Page (exams.html)
function showExam(exam) {
    if (exam == "jee") {
        updateSectionBox(
            "JEE Main & JEE Advanced",
            "Admission to IITs, NITs, IIITs & GFTIs",
            "12 to 24 Months Focused Preparation",
            "Physics, Chemistry, and Mathematics (Class 11 & 12 NCERT + Advanced Problem Solving)",
            "Class 12 Science (PCM) Students (Max 3 consecutive years for JEE Main)",
            "JEE Main Official Portal (NTA)", "https://jeemain.nta.nic.in/",
            "Calculus & Mathematics Foundations", "https://www.coursera.org/specializations/mathematics-for-engineers",
            "Understanding Einstein & Physics", "https://www.coursera.org/learn/einstein-relativity"
        );
    }
    else if (exam == "tnea") {
        updateSectionBox(
            "TNEA Counseling (Tamil Nadu)",
            "Admission to 440+ Engineering Colleges in Tamil Nadu",
            "Class 12 Board Exam Cycle (Counseling in July-August)",
            "Class 12 Marks Normalized to 200 (Maths: 100, Physics: 50, Chemistry: 50)",
            "Tamil Nadu Class 12 Pass Students (or Nativity Certificate holders)",
            "TNEA Official Counseling Portal", "https://www.tneaonline.org/",
            "DoTE Tamil Nadu Portal", "https://dte.tn.gov.in/",
            "Programming Fundamentals Prep", "https://www.coursera.org/specializations/c-programming"
        );
    }
    else if (exam == "neet") {
        updateSectionBox(
            "NEET UG (National Eligibility cum Entrance Test)",
            "Admission to MBBS, BDS, BAMS, BHMS & Nursing Colleges",
            "12 to 24 Months Focused Preparation",
            "Biology (Botany & Zoology - 50% weightage), Physics, and Chemistry",
            "Class 12 Science (PCB) Students (Minimum age 17 years)",
            "NEET UG Official Portal (NTA)", "https://neet.nta.nic.in/",
            "Introductory Human Physiology", "https://www.coursera.org/learn/physiology",
            "Genetics and Evolution Course", "https://www.coursera.org/learn/genetics-evolution"
        );
    }
    else if (exam == "cuet") {
        updateSectionBox(
            "CUET UG (Common University Entrance Test)",
            "Admission to Delhi University, BHU, JNU & Central Universities",
            "6 to 12 Months Preparation",
            "Language Test, Class 12 Domain Subjects, and General Aptitude Test",
            "Class 12 Pass Students across Science, Commerce, or Arts streams",
            "CUET UG Official Portal", "https://exams.nta.ac.in/CUET-UG/",
            "Academic English & Writing Prep", "https://www.coursera.org/specializations/academic-english",
            "Quantitative Reasoning & Data", "https://www.coursera.org/learn/data-literacy"
        );
    }
    else if (exam == "clat") {
        updateSectionBox(
            "CLAT (Common Law Admission Test)",
            "Admission to 5-Year Integrated LLB at National Law Universities",
            "6 to 12 Months Preparation",
            "English Language, Current Affairs & GK, Legal Reasoning, Logical Reasoning, Quantitative Techniques",
            "Class 12 Pass Students with minimum 45% marks",
            "Consortium of NLUs Official Site", "https://consortiumofnlus.ac.in/",
            "Introduction to International Law", "https://www.coursera.org/learn/international-law",
            "Critical Thinking & Logic", "https://www.coursera.org/learn/understanding-arguments"
        );
    }
    else if (exam == "gate") {
        updateSectionBox(
            "GATE (Graduate Aptitude Test in Engineering)",
            "M.Tech / Ph.D. at IITs & IISc + PSU Recruitment (ONGC, NTPC, IOCL)",
            "8 to 14 Months Preparation (During 3rd / 4th Year B.Tech)",
            "Engineering Mathematics, General Aptitude, and Core Branch Subjects",
            "3rd Year or Final Year Undergraduate Engineering / Science Students",
            "GATE Official Portal", "https://gate2026.iitg.ac.in/",
            "Data Structures & Algorithms", "https://www.coursera.org/specializations/data-structures-algorithms",
            "Discrete Mathematics for CS", "https://www.coursera.org/specializations/discrete-mathematics"
        );
    }
}

// 5. Scholarships Page (scholarships.html)
function showScholarship(sch) {
    if (sch == "firstgrad") {
        updateSectionBox(
            "Tamil Nadu First Graduate Tuition Fee Concession",
            "Rs. 25,000 to Rs. 27,500 Annual Tuition Fee Waiver",
            "Applied During TNEA Counseling & College Admission",
            "No other member in the applicant's family (parents/siblings) should hold a degree",
            "First Graduate Certificate from Tahsildar, Ration Card, Aadhaar, TNEA Allotment Order",
            "TNEA Counseling Portal", "https://www.tneaonline.org/",
            "TN e-Sevai Certificate Portal", "https://www.tnesevai.tn.gov.in/",
            "Free Coding Skills Track", "https://www.coursera.org/professional-certificates/google-it-support"
        );
    }
    else if (sch == "nsp") {
        updateSectionBox(
            "National Scholarship Portal (NSP - Central Schemes)",
            "Rs. 12,000 to Rs. 50,000 per Year (Direct Benefit Transfer)",
            "August to November Every Academic Year",
            "Minimum 80% in Class 12 & Annual Family Income below Rs. 4.5 Lakhs",
            "Income Certificate, Class 12 Marksheet, Bonafide Certificate, Bank Passbook",
            "National Scholarship Portal", "https://scholarships.gov.in/",
            "AICTE Student Schemes", "https://www.aicte-india.org/schemes/students-development-schemes",
            "Career Readiness Foundations", "https://www.coursera.org/specializations/career-success"
        );
    }
    else if (sch == "aicte") {
        updateSectionBox(
            "AICTE Pragati (For Girls) & Saksham (Differently-Abled)",
            "Rs. 50,000 per Year for up to 4 Years of Technical Degree",
            "September to November via National Scholarship Portal",
            "Admitted to 1st Year AICTE-approved Degree/Diploma; Family income under Rs. 8 Lakhs",
            "Admission Letter, Income Certificate, Aadhaar, Bank Details, Disability Cert (for Saksham)",
            "AICTE Pragati & Saksham Info", "https://www.aicte-india.org/schemes/students-development-schemes",
            "Apply via NSP Portal", "https://scholarships.gov.in/",
            "Women in Tech Leadership", "https://www.coursera.org/learn/women-in-leadership"
        );
    }
    else if (sch == "reliance") {
        updateSectionBox(
            "Reliance Foundation Undergraduate Scholarships",
            "Up to Rs. 2,00,000 over the Duration of the Degree",
            "August to October Every Year",
            "1st Year Regular UG Student in any stream; Aptitude Test + Family Income criteria",
            "Class 10 & 12 Marksheets, Income Proof, College ID / Bonafide, Online Aptitude Test",
            "Reliance Foundation Scholarships", "https://www.scholarships.reliancefoundation.org/",
            "Python for Everybody Course", "https://www.coursera.org/specializations/python",
            "Data Analytics Starter Track", "https://www.coursera.org/professional-certificates/google-data-analytics"
        );
    }
    else if (sch == "tata") {
        updateSectionBox(
            "Tata Trusts Means Grant for College",
            "Partial to Full Tuition Fee Reimbursement",
            "September to December Academic Cycle",
            "Students enrolled in Engineering, Medical, or Science degrees in India with strong academics",
            "Fee Receipt, Marksheets, Family Income Proof, Bank Statement",
            "Tata Trusts Education Grants", "https://www.tatatrusts.org/our-work/individual-grants-programme/education-grants",
            "Buddy4Study Scholarship Finder", "https://www.buddy4study.com/",
            "Project Management Foundations", "https://www.coursera.org/professional-certificates/google-project-management"
        );
    }
    else if (sch == "vidyalakshmi") {
        updateSectionBox(
            "PM-Vidyalaxmi & Vidya Lakshmi Education Loan Portal",
            "Collateral-Free Education Loans up to Rs. 7.5 Lakhs (PM-Vidyalaxmi up to 10 Lakhs)",
            "Open Year-Round for Confirmed College Admissions",
            "Indian National with confirmed admission to recognized higher education institutions",
            "Admission Letter, Fee Structure, KYC (Aadhaar/PAN), Co-applicant Income Proof",
            "Vidya Lakshmi Official Portal", "https://www.vidyalakshmi.co.in/",
            "JanSamarth Education Loan Portal", "https://www.jansamarth.in/",
            "Personal Finance & Budgeting", "https://www.coursera.org/learn/personal-finance"
        );
    }
}
