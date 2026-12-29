export const DEMO_STORAGE_KEY = "csit-demo-db-v1";

export const DEMO_ACCOUNTS = [
  {
    role: "student",
    label: "Student",
    name: "Aarav Sharma",
    email: "student@ascol.edu",
    password: "demo1234",
  },
  {
    role: "teacher",
    label: "Teacher",
    name: "Er. Rajesh Shrestha",
    email: "teacher@ascol.edu",
    password: "demo1234",
  },
  {
    role: "admin",
    label: "Admin",
    name: "Dr. Sabina Karki",
    email: "admin@ascol.edu",
    password: "demo1234",
  },
];

export const DEMO_SUBJECTS = [
  // Semester 1
  { _id: "sub-csc101", name: "C Programming", code: "CSC101", semester: 1, credits: 3, chapters: 5, type: "core", description: "Problem solving with C: control flow, functions, arrays, pointers, structures, and file handling." },
  { _id: "sub-csc102", name: "Digital Logic", code: "CSC102", semester: 1, credits: 3, chapters: 5, type: "core", description: "Number systems, Boolean algebra, combinational and sequential logic circuits, and design of digital systems." },
  { _id: "sub-mth103", name: "Mathematics I", code: "MTH103", semester: 1, credits: 3, chapters: 6, type: "core", description: "Sets, functions, limits, continuity, derivatives, and their applications to engineering problems." },
  { _id: "sub-phy104", name: "Physics", code: "PHY104", semester: 1, credits: 3, chapters: 6, type: "core", description: "Mechanics, oscillations, waves, optics, electricity, and modern physics for computing students." },
  { _id: "sub-eng105", name: "Communication English", code: "ENG105", semester: 1, credits: 2, chapters: 4, type: "core", description: "Technical communication, grammar, reading comprehension, and report writing skills." },

  // Semester 2
  { _id: "sub-csc151", name: "Object Oriented Programming in C++", code: "CSC151", semester: 2, credits: 3, chapters: 6, type: "core", description: "Classes, objects, inheritance, polymorphism, templates, exception handling, and STL." },
  { _id: "sub-mth152", name: "Discrete Mathematics", code: "MTH152", semester: 2, credits: 3, chapters: 5, type: "core", description: "Logic, proofs, sets, relations, graphs, trees, and combinatorics with computer science applications." },
  { _id: "sub-mth153", name: "Mathematics II", code: "MTH153", semester: 2, credits: 3, chapters: 6, type: "core", description: "Integration, differential equations, matrices, determinants, and vector calculus." },
  { _id: "sub-sta154", name: "Statistics", code: "STA154", semester: 2, credits: 3, chapters: 5, type: "core", description: "Descriptive statistics, probability distributions, sampling, correlation, and hypothesis testing." },
  { _id: "sub-csc155", name: "Microprocessor and Assembly Language", code: "CSC155", semester: 2, credits: 3, chapters: 5, type: "core", description: "Microprocessor architecture, instruction sets, assembly programming, and interfacing." },

  // Semester 3
  { _id: "sub-csc201", name: "Data Structures and Algorithms", code: "CSC201", semester: 3, credits: 3, chapters: 7, type: "core", description: "Arrays, linked lists, stacks, queues, trees, graphs, hashing, sorting, and algorithm analysis." },
  { _id: "sub-mth202", name: "Numerical Methods", code: "MTH202", semester: 3, credits: 3, chapters: 5, type: "core", description: "Root finding, interpolation, numerical integration, and solving systems of linear equations." },
  { _id: "sub-csc203", name: "Computer Architecture", code: "CSC203", semester: 3, credits: 3, chapters: 6, type: "core", description: "CPU organization, instruction cycles, pipelining, memory hierarchy, and I/O architecture." },
  { _id: "sub-csc204", name: "Java Programming", code: "CSC204", semester: 3, credits: 3, chapters: 5, type: "core", description: "Java syntax, object-oriented design, collections, exception handling, and GUI programming." },
  { _id: "sub-csc205", name: "Computer Graphics", code: "CSC205", semester: 3, credits: 3, chapters: 5, type: "core", description: "Raster graphics, transformations, clipping, projection, and rendering algorithms." },

  // Semester 4
  { _id: "sub-csc251", name: "Database Management System", code: "CSC251", semester: 4, credits: 3, chapters: 7, type: "core", description: "Data models, SQL, normalization, transactions, indexing, and query optimization." },
  { _id: "sub-csc252", name: "Operating Systems", code: "CSC252", semester: 4, credits: 3, chapters: 6, type: "core", description: "Processes, threads, scheduling, synchronization, memory management, and file systems." },
  { _id: "sub-csc253", name: "Design and Analysis of Algorithms", code: "CSC253", semester: 4, credits: 3, chapters: 5, type: "core", description: "Divide and conquer, greedy methods, dynamic programming, backtracking, and NP-completeness." },
  { _id: "sub-csc254", name: "Artificial Intelligence", code: "CSC254", semester: 4, credits: 3, chapters: 5, type: "core", description: "Search strategies, knowledge representation, reasoning, and introductory machine learning." },
  { _id: "sub-csc255", name: "Theory of Computation", code: "CSC255", semester: 4, credits: 3, chapters: 5, type: "core", description: "Finite automata, regular languages, context-free grammars, Turing machines, and computability." },

  // Semester 5
  { _id: "sub-csc301", name: "Computer Networks", code: "CSC301", semester: 5, credits: 3, chapters: 6, type: "core", description: "OSI and TCP/IP models, routing, switching, network security, and socket programming." },
  { _id: "sub-csc302", name: "Web Technology", code: "CSC302", semester: 5, credits: 3, chapters: 6, type: "core", description: "HTML, CSS, JavaScript, responsive design, and full-stack web application development." },
  { _id: "sub-csc303", name: "Data Warehousing and Data Mining", code: "CSC303", semester: 5, credits: 3, chapters: 5, type: "core", description: "ETL, OLAP, association rules, classification, clustering, and knowledge discovery." },
  { _id: "sub-csc304", name: "Cryptography", code: "CSC304", semester: 5, credits: 3, chapters: 5, type: "core", description: "Classical and modern ciphers, public-key cryptography, hashing, and digital signatures." },
  { _id: "sub-csc305", name: "Research Methodology", code: "CSC305", semester: 5, credits: 2, chapters: 4, type: "core", description: "Research design, literature review, data collection, ethics, and technical writing." },

  // Semester 6
  { _id: "sub-csc351", name: "Software Engineering", code: "CSC351", semester: 6, credits: 3, chapters: 6, type: "core", description: "Software processes, requirements, design, testing, project management, and agile practices." },
  { _id: "sub-csc352", name: "Compiler Design and Construction", code: "CSC352", semester: 6, credits: 3, chapters: 6, type: "core", description: "Lexical analysis, parsing, syntax-directed translation, optimization, and code generation." },
  { _id: "sub-csc353", name: "Web API and Microservices", code: "CSC353", semester: 6, credits: 3, chapters: 5, type: "core", description: "RESTful API design, authentication, containerization, and microservice architecture." },
  { _id: "sub-csc354", name: "Distributed Systems", code: "CSC354", semester: 6, credits: 3, chapters: 5, type: "core", description: "Communication, synchronization, replication, consistency, and fault tolerance in distributed systems." },
  { _id: "sub-mgt355", name: "Organization and Management", code: "MGT355", semester: 6, credits: 2, chapters: 4, type: "core", description: "Management principles, organizational behavior, leadership, and project teamwork." },

  // Semester 7
  { _id: "sub-csc401", name: "Advanced Java", code: "CSC401", semester: 7, credits: 3, chapters: 5, type: "core", description: "JDBC, servlets, Spring fundamentals, multithreading, and enterprise application patterns." },
  { _id: "sub-csc402", name: "Cloud Computing", code: "CSC402", semester: 7, credits: 3, chapters: 5, type: "core", description: "Virtualization, cloud service models, containers, deployment, and cloud security." },
  { _id: "sub-csc403", name: "Information Security", code: "CSC403", semester: 7, credits: 3, chapters: 5, type: "core", description: "Security policies, access control, network defense, risk assessment, and incident response." },
  { _id: "sub-csc404", name: "Image Processing", code: "CSC404", semester: 7, credits: 3, chapters: 5, type: "core", description: "Image enhancement, filtering, segmentation, compression, and feature extraction." },
  { _id: "sub-csc405", name: "Project I", code: "CSC405", semester: 7, credits: 3, chapters: 4, type: "project", description: "Proposal writing, literature review, system design, and initial implementation of the final year project." },

  // Semester 8
  { _id: "sub-csc451", name: "Final Project and Internship", code: "CSC451", semester: 8, credits: 6, chapters: 6, type: "project", description: "Complete implementation, testing, documentation, and defense of the final year project." },
  { _id: "sub-csc452", name: "Mobile Computing", code: "CSC452", semester: 8, credits: 3, chapters: 5, type: "core", description: "Mobile application architecture, UI patterns, offline storage, and cross-platform development." },
  { _id: "sub-csc453", name: "Machine Learning", code: "CSC453", semester: 8, credits: 3, chapters: 5, type: "core", description: "Supervised and unsupervised learning, model evaluation, and practical ML workflows." },
  { _id: "sub-csc454", name: "Entrepreneurship", code: "CSC454", semester: 8, credits: 2, chapters: 4, type: "core", description: "Idea validation, business models, startup finance, and technology venture planning." },
  { _id: "sub-csc455", name: "Elective II", code: "CSC455", semester: 8, credits: 3, chapters: 4, type: "elective", description: "Departmental elective covering emerging topics in computer science and information technology." },
];

const DS_SUBMISSION_AARAV = `Sorting Algorithms Lab Report

Introduction
Sorting is one of the most fundamental operations in computer science because many algorithms become faster when data is already ordered. In this lab we implemented bubble sort, insertion sort, merge sort, and quick sort to understand how their theoretical complexity behaves on real inputs.

Implementation
Each algorithm receives an array of integers and returns a new sorted array. Bubble sort repeatedly compares adjacent elements and swaps them when they are out of order. Insertion sort builds the sorted portion one element at a time by shifting larger elements to the right. Merge sort divides the array into two halves, recursively sorts each half, and merges the results in linear time. Quick sort chooses the last element as a pivot and partitions the array around it.

Results and Discussion
Bubble sort and insertion sort performed reasonably well on arrays with 100 elements, but they became noticeably slow on random arrays of 10000 elements because both algorithms require quadratic time in the average case. Insertion sort was very fast on already sorted input because it only needed one comparison per element. Merge sort consistently took O(n log n) time regardless of the input order, though it required additional memory for temporary arrays. Quick sort was the fastest overall on random data, but its performance degraded toward O(n squared) when the pivot was chosen poorly on already sorted input.

Conclusion
For small or nearly sorted datasets insertion sort is simple and efficient. For large datasets merge sort provides predictable performance, while quick sort is usually the practical choice when average-case speed matters and a good pivot strategy is used.`;

const DS_SUBMISSION_SITA = `Sorting Algorithms Lab Report

Introduction
Sorting is one of the most fundamental operations in computer science because many algorithms become faster when data is already ordered. In this lab we implemented bubble sort, insertion sort, merge sort, and quick sort to understand how their theoretical complexity behaves on real inputs.

Implementation
Each algorithm receives an array of integers and returns a new sorted array. Bubble sort repeatedly compares adjacent elements and swaps them when they are out of order. Insertion sort builds the sorted portion one element at a time by shifting larger elements to the right. Merge sort divides the array into two halves, recursively sorts each half, and merges the results in linear time. Quick sort chooses the last element as a pivot and partitions the array around it.

Results and Discussion
Bubble sort and insertion sort performed reasonably well on arrays with 100 elements, but they became noticeably slow on random arrays of 10000 elements because both algorithms require quadratic time in the average case. Insertion sort was very fast on already sorted input because it only needed one comparison per element. Merge sort consistently took O(n log n) time regardless of the input order, though it required additional memory for temporary arrays. Quick sort was the fastest overall on random data, but its performance degraded toward O(n squared) when the pivot was chosen poorly on already sorted input.

Conclusion
For small or nearly sorted datasets insertion sort is simple and efficient. For large datasets merge sort provides predictable performance, while quick sort is usually the practical choice when average-case speed matters and a good pivot strategy is used.`;

const DS_SUBMISSION_BIBEK = `Comparing Sorting Techniques in C

Overview
The purpose of this experiment was to measure how several classic sorting methods behave when the number of input values grows. I wrote separate functions for selection sort, heap sort, and radix sort and timed them with a hardware timer on my laptop.

Method
Each test generated three kinds of input: ascending values, descending values, and uniformly random values. The program repeated every measurement five times and recorded the median running time so that background processes would not distort the outcome. Memory usage was tracked by counting the extra array allocations inside each routine.

Observations
Selection sort always scanned the remaining unsorted section, so its cost stayed quadratic even when the input was already ordered. Heap sort built a binary heap in linear time and then extracted the maximum repeatedly, giving reliable n log n behavior with no extra array. Radix sort processed digits from least significant to most significant and was clearly the quickest method for large integer collections, although it cannot be applied directly to arbitrary objects without defining a stable key.

Final Remarks
The experiment confirmed that algorithm choice should depend on the data type, available memory, and whether stable ordering is required. Radix sort suits dense integer keys, heap sort offers dependable in-place performance, and simple quadratic methods remain useful only for tiny arrays.`;

const DBMS_SUBMISSION_SITA = `Normalization Case Study: College Result Management Database

The original spreadsheet is not in First Normal Form because repeating groups of subjects appear for each student and several values are stored in one column. To reach 1NF I created one row per student per subject and assigned a composite key of roll number and subject code. Student name, program, semester, subject title, credits, and teacher name still depend on parts of the key, which violates Second Normal Form. I split the data into a Student table keyed by roll number and a Subject table keyed by subject code, with a separate Result table storing internal marks and final marks for each student and subject combination.

Third Normal Form requires removing transitive dependencies. In the Subject table, teacher name depends on teacher id rather than directly on subject code, so I created a Teacher table and referenced it from Subject. Credits depend on the subject code and therefore belong in the Subject table. The final schema contains Student, Teacher, Subject, Enrollment, and Result relations. This design prevents update anomalies because a teacher name is stored once, prevents insertion anomalies because a new subject can be added before any result exists, and prevents deletion anomalies because deleting a result does not remove the student or subject record.`;

const DBMS_SUBMISSION_BIBEK = `Result Management Database Redesign

In my analysis the spreadsheet repeats subject information for every student and also repeats student information for every subject. These repetitions lead to inconsistent values when a teacher changes a subject title or when a student changes their semester. The first step is to eliminate repeating columns and give every row a unique identifier, which satisfies the atomicity requirement of the first normal form.

Next, partial dependencies are removed by separating entities that describe students, subjects, and academic results. The enrollment relationship connects a student with the subjects registered in a given semester. Finally, transitive dependencies are removed by pulling teacher details into their own relation and linking subjects to teachers by identifier. The resulting tables use foreign keys with referential integrity constraints and cascade rules. I also added a unique constraint on roll number and a check constraint that internal marks stay between zero and forty. The redesigned schema removes redundancy and makes reporting queries simpler and more reliable.`;

const WEB_SUBMISSION_AARAV = `Personal Portfolio Project

I built my portfolio with semantic HTML sections for the header, hero, projects, and contact area. The navigation stays fixed at the top and becomes a simple wrap on small screens through a media query. Three project cards describe my sorting visualizer, attendance tracker, and library management application. Each card contains a title, short summary, and technology tags.

The contact form validates the name, email pattern, and minimum message length before showing a confirmation message. I used CSS grid for the projects section and flexbox for the navigation bar. All colors are defined once using custom properties so the theme can be changed easily. The site was tested in Chrome and Firefox at desktop and mobile viewport widths.`;

const toIsoDate = (date) => {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
};
const addDays = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};
const addDaysIso = (days) => addDays(days).toISOString();

const buildAttendance = () => {
  const records = [];
  const students = ["u-student", "u-student-2", "u-student-3"];
  const subjects = [
    { subject: "Data Structures & Algorithms", teacherId: "u-teacher" },
    { subject: "Web Technology", teacherId: "u-teacher" },
    { subject: "Database Management System", teacherId: "u-teacher" },
  ];

  let dayOffset = 0;
  let includedDays = 0;
  while (includedDays < 6) {
    const date = addDays(-dayOffset);
    const day = date.getDay();
    dayOffset += 1;
    if (day === 5) continue; // skip Saturdays

    const dateKey = toIsoDate(date);
    const dailySubjects = includedDays % 2 === 0 ? [subjects[0], subjects[1]] : [subjects[2], subjects[0]];
    dailySubjects.forEach((entry, subjectIndex) => {
      students.forEach((studentId, studentIndex) => {
        const absent =
          (includedDays + subjectIndex + studentIndex) % 5 === 0 &&
          !(includedDays === 0 && studentIndex === 0);
        records.push({
          _id: `att-${dateKey}-${studentId}-${subjectIndex}`,
          studentId,
          teacherId: entry.teacherId,
          subject: entry.subject,
          date: dateKey,
          status: absent ? "Absent" : "Present",
        });
      });
    });
    includedDays += 1;
  }
  return records;
};

export const createDemoSeed = () => {
  const now = new Date();
  const users = [
    {
      _id: "u-admin",
      name: "Dr. Sabina Karki",
      email: "admin@ascol.edu",
      password: "demo1234",
      role: "admin",
      isApproved: true,
      subjects: [],
      createdAt: addDaysIso(-400),
    },
    {
      _id: "u-teacher",
      name: "Er. Rajesh Shrestha",
      email: "teacher@ascol.edu",
      password: "demo1234",
      role: "teacher",
      isApproved: true,
      subjects: ["Data Structures & Algorithms", "Web Technology", "Database Management System"],
      createdAt: addDaysIso(-300),
    },
    {
      _id: "u-teacher-2",
      name: "Er. Puja Adhikari",
      email: "puja@ascol.edu",
      password: "demo1234",
      role: "teacher",
      isApproved: true,
      subjects: ["Computer Networks", "Operating Systems"],
      createdAt: addDaysIso(-250),
    },
    {
      _id: "u-teacher-pending",
      name: "Er. Anil Gurung",
      email: "anil@ascol.edu",
      password: "demo1234",
      role: "teacher",
      isApproved: false,
      subjects: [],
      createdAt: addDaysIso(-2),
    },
    {
      _id: "u-student",
      name: "Aarav Sharma",
      email: "student@ascol.edu",
      password: "demo1234",
      role: "student",
      isApproved: true,
      subjects: [],
      createdAt: addDaysIso(-200),
    },
    {
      _id: "u-student-2",
      name: "Sita Rai",
      email: "sita@ascol.edu",
      password: "demo1234",
      role: "student",
      isApproved: true,
      subjects: [],
      createdAt: addDaysIso(-190),
    },
    {
      _id: "u-student-3",
      name: "Bibek Tamang",
      email: "bibek@ascol.edu",
      password: "demo1234",
      role: "student",
      isApproved: true,
      subjects: [],
      createdAt: addDaysIso(-180),
    },
    {
      _id: "u-student-pending",
      name: "Nisha K.C.",
      email: "nisha@ascol.edu",
      password: "demo1234",
      role: "student",
      isApproved: false,
      subjects: [],
      createdAt: addDaysIso(-1),
    },
  ];

  const notices = [
    {
      _id: "notice-1",
      title: "B.Sc. CSIT Even Semester Classes Resume from January 5",
      description:
        "All B.Sc. CSIT students are informed that regular classes for the even semester (II, IV, VI and VIII) will resume from January 5, 2027. Students must complete their semester registration at the department office before the first day of class.",
      category: "Academic",
      type: "Important",
      date: addDaysIso(-1),
      pinned: true,
      views: 241,
      createdAt: addDaysIso(-1),
      updatedAt: addDaysIso(-1),
    },
    {
      _id: "notice-2",
      title: "Fourth Semester Internal Assessment Schedule",
      description:
        "The internal assessment for fourth semester subjects will be conducted from January 12 to January 16, 2027. The detailed routine is available at the department notice board. Attendance of at least 80 percent is required to appear in the assessment.",
      category: "Examinations",
      type: "Notice",
      date: addDaysIso(-3),
      pinned: true,
      views: 186,
      createdAt: addDaysIso(-3),
      updatedAt: addDaysIso(-3),
    },
    {
      _id: "notice-3",
      title: "Final Year Project Proposal Defense",
      description:
        "Seventh semester students must submit their final year project proposal and present a defense before the evaluation committee. Proposal submission deadline is January 9, 2027. Project groups should register with their supervisor before submitting the document.",
      category: "Academic",
      type: "Important",
      date: addDaysIso(-5),
      pinned: false,
      views: 132,
      createdAt: addDaysIso(-5),
      updatedAt: addDaysIso(-5),
    },
    {
      _id: "notice-4",
      title: "Workshop on Modern Web Development and AI Tools",
      description:
        "The CSIT Department is organizing a two-day hands-on workshop on modern web development workflows and practical AI tools for students. The workshop is open to all semesters and will be held in the computer lab from 10 AM to 3 PM. Register at the department office.",
      category: "Events",
      type: "Event",
      date: addDaysIso(-9),
      pinned: false,
      views: 97,
      createdAt: addDaysIso(-9),
      updatedAt: addDaysIso(-9),
    },
    {
      _id: "notice-5",
      title: "Merit Scholarship Application Notice",
      description:
        "Applications are invited for the CSIT Department merit scholarship for the academic year 2027. Eligible students should submit the application form along with transcripts and a recommendation letter from their class teacher to the department office by January 15, 2027.",
      category: "General",
      type: "Notice",
      date: addDaysIso(-14),
      pinned: false,
      views: 74,
      createdAt: addDaysIso(-14),
      updatedAt: addDaysIso(-14),
    },
    {
      _id: "notice-6",
      title: "Department Research Seminar: Applications of Machine Learning",
      description:
        "A research seminar on practical applications of machine learning in healthcare and education will be conducted by the department research committee. Faculty members, researchers, and interested students are encouraged to attend.",
      category: "Research",
      type: "Event",
      date: addDaysIso(-21),
      pinned: false,
      views: 61,
      createdAt: addDaysIso(-21),
      updatedAt: addDaysIso(-21),
    },
  ];

  const assignments = [
    {
      _id: "a-ds",
      title: "Data Structures Lab Report – Sorting Algorithms",
      description:
        "Implement bubble sort, insertion sort, merge sort, and quick sort. Compare their running time and number of comparisons on sorted, reverse-sorted, and random input sizes. Submit a report with a results table and a short conclusion about time complexity.",
      fileUrl: "demo-files/data-structures-lab-report.txt",
      fileName: "data-structures-lab-report.txt",
      fileType: "text/plain",
      fileSize: 620,
      dueDate: addDaysIso(5),
      semester: 3,
      subject: "Data Structures & Algorithms",
      teacher: "u-teacher",
      createdAt: addDaysIso(-6),
      submissions: [
        {
          _id: "s-ds-aarav",
          student: "u-student",
          fileUrl: "demo-files/submission-aarav.txt",
          fileName: "sorting-lab-aarav.txt",
          fileType: "text/plain",
          fileSize: 1850,
          submittedAt: addDaysIso(-3),
          grade: "A",
          text: DS_SUBMISSION_AARAV,
        },
        {
          _id: "s-ds-sita",
          student: "u-student-2",
          fileUrl: "demo-files/submission-sita.txt",
          fileName: "sorting-lab-sita.txt",
          fileType: "text/plain",
          fileSize: 1850,
          submittedAt: addDaysIso(-2),
          grade: null,
          text: DS_SUBMISSION_SITA,
        },
        {
          _id: "s-ds-bibek",
          student: "u-student-3",
          fileUrl: "demo-files/submission-bibek.txt",
          fileName: "sorting-techniques-bibek.txt",
          fileType: "text/plain",
          fileSize: 1640,
          submittedAt: addDaysIso(-1),
          grade: null,
          text: DS_SUBMISSION_BIBEK,
        },
      ],
    },
    {
      _id: "a-dbms",
      title: "DBMS Normalization Case Study",
      description:
        "Read the college result management scenario, identify functional dependencies, and normalize the relation up to Third Normal Form. Include an ER diagram, sample tables, and an explanation of how the design prevents update, insertion, and deletion anomalies.",
      fileUrl: "demo-files/dbms-case-study.txt",
      fileName: "dbms-case-study.txt",
      fileType: "text/plain",
      fileSize: 720,
      dueDate: addDaysIso(2),
      semester: 4,
      subject: "Database Management System",
      teacher: "u-teacher",
      createdAt: addDaysIso(-8),
      submissions: [
        {
          _id: "s-dbms-sita",
          student: "u-student-2",
          fileUrl: "demo-files/submission-dbms-sita.txt",
          fileName: "normalization-sita.txt",
          fileType: "text/plain",
          fileSize: 1720,
          submittedAt: addDaysIso(-2),
          grade: "A+",
          text: DBMS_SUBMISSION_SITA,
        },
        {
          _id: "s-dbms-bibek",
          student: "u-student-3",
          fileUrl: "demo-files/submission-dbms-bibek.txt",
          fileName: "dbms-redesign-bibek.txt",
          fileType: "text/plain",
          fileSize: 1590,
          submittedAt: addDaysIso(-1),
          grade: null,
          text: DBMS_SUBMISSION_BIBEK,
        },
      ],
    },
    {
      _id: "a-web",
      title: "Responsive Personal Portfolio Website",
      description:
        "Build a responsive personal portfolio website using semantic HTML, CSS, and JavaScript. Include a fixed navigation bar, hero section, at least three project cards, and a contact form with client-side validation. Submit the source files as a zip archive.",
      fileUrl: "demo-files/web-portfolio-brief.txt",
      fileName: "web-portfolio-brief.txt",
      fileType: "text/plain",
      fileSize: 780,
      dueDate: addDaysIso(9),
      semester: 5,
      subject: "Web Technology",
      teacher: "u-teacher",
      createdAt: addDaysIso(-4),
      submissions: [
        {
          _id: "s-web-aarav",
          student: "u-student",
          fileUrl: "demo-files/submission-web-aarav.txt",
          fileName: "portfolio-aarav.txt",
          fileType: "text/plain",
          fileSize: 980,
          submittedAt: addDaysIso(-1),
          grade: null,
          text: WEB_SUBMISSION_AARAV,
        },
      ],
    },
  ];

  return {
    version: 1,
    seededAt: now.toISOString(),
    users,
    notices,
    assignments,
    attendance: buildAttendance(),
  };
};
