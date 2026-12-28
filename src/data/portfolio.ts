export type Project = {
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  liveUrl: string;
  sourceUrl: string;
  highlights: string[];
};

export const skills = [
  { name: "React", category: "Front end" },
  { name: "Redux", category: "Front end" },
  { name: "AngularJS", category: "Front end" },
  { name: "HTML / CSS", category: "Front end" },
  { name: "ES6", category: "Front end" },
  { name: "Node.js", category: "Back end" },
  { name: "Git", category: "Workflow" },
  { name: "Jira", category: "Workflow" },
] as const;

type ResumeExperience = {
  title: string;
  organization: string;
  employmentType?: string;
  period: string;
  duration: string;
  location?: string;
  details: string[];
};

const resumeExperience: ResumeExperience[] = [
  {
    title: "Full Stack Software Engineer",
    organization: "Paramount Global.",
    employmentType: "Full-time",
    period: "Mar 2016 – Present",
    duration: "10 yrs 10 mos",
    location: "New York, NY",
    details: [
      "Implemented front-end design tasks for the Showtime Ops team’s CMS.",
      "Used JIRA and Git to implement changes.",
      "Became familiar with a large front-end application.",
      "Worked with XML and metadata for video-on-demand assets.",
      "Maintained the accuracy of metadata categories.",
      "Tracked assets through the distribution process to meet deadlines.",
      "Troubleshot needs from multiple departments as they arose.",
    ],
  },
  {
    title: "Full Stack Engineer",
    organization: "Brooklyn Brew",
    employmentType: "Freelance",
    period: "Feb 2020 – Jul 2020",
    duration: "6 mos",
    details: [
      "Created a mobile-first responsive web design.",
      "Embedded a React app in the menu section.",
      "Used modern ES6 syntax.",
      "Followed HTML5 and CSS3 design standards.",
      "Built a Firebase backend.",
    ],
  },
  {
    title: "Web Developer",
    organization: "Portfolio Site",
    employmentType: "Freelance",
    period: "Feb 2019 – Jun 2019",
    duration: "5 mos",
    location: "New York, NY",
    details: [
      "Added parallax scrolling, a fading navbar and title, and scrollspy for an interactive front end.",
      "Followed HTML5 and CSS3 design standards and used Sass to refactor CSS.",
      "Refactored code to use modern ES6 syntax.",
      "Built a Node.js and Express backend.",
      "Implemented Gmail contact functionality with a simple server.",
    ],
  },
  {
    title: "Web Developer",
    organization: "Producer Display App",
    employmentType: "Freelance",
    period: "Oct 2018 – Feb 2019",
    duration: "5 mos",
    location: "New York, NY",
    details: [
      "Built the front end with AngularJS as part of an MVC architecture.",
      "Implemented deep linking and routing.",
      "Refactored code to use modern ES6 syntax.",
      "Added pagination to improve usability.",
      "Followed HTML5 and CSS3 design standards.",
    ],
  },
  {
    title: "VOD Distribution Supervisor",
    organization: "iN DEMAND",
    period: "Mar 2014 – 2016",
    duration: "1 yr 11 mos",
    location: "New York, NY",
    details: [
      "Supervised the distribution team to ensure effective asset delivery.",
      "Worked with XML and metadata for video-on-demand assets.",
      "Maintained the accuracy of metadata categories.",
      "Tracked assets through the distribution process to meet deadlines.",
      "Troubleshot needs from multiple departments as they arose.",
      "Trained team members and assisted with hiring candidates.",
    ],
  },
];

export const resumeProfile = {
  name: "Amaka Anikwe",
  role: "Software Engineer",
  location: "New York, New York, United States",
  summary:
    "Software engineer with project experience building CMS systems and responsive web applications using Angular, React, TypeScript, JavaScript, HTML, CSS, and Node.js. Selected work includes an interactive coffee-shop experience, a producer catalog, and a personal portfolio.",
  linkedinUrl: "https://www.linkedin.com/in/amaka-anikwe-63828333/",
  experience: resumeExperience,
  certifications: [
    {
      name: "Machine Learning Specialization",
      issuer: "DeepLearning.AI, Stanford University",
      issued: "Jan 2026",
      url: "https://www.coursera.org/account/accomplishments/specialization/6DLNHEZJ7DLK",
    },
    {
      name: "Unsupervised Learning, Recommenders, Reinforcement Learning",
      issuer: "Stanford Online",
      issued: "Jan 2026",
      url: "https://www.coursera.org/account/accomplishments/verify/WY4JUTTUVGFK?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
    },
    {
      name: "Advanced Learning Algorithms",
      issuer: "Stanford Online",
      issued: "Aug 2025",
      url: "https://www.coursera.org/account/accomplishments/verify/PSNB9OWJ5VBT?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
    },
    {
      name: "Supervised Machine Learning: Regression and Classification ",
      issuer: "Stanford Online",
      issued: "Apr 2018",
      url: "https://www.coursera.org/account/accomplishments/verify/A4X50NOCQIVW",
    },
    {
      name: "Google Advanced Data Analytics Specialization",
      issuer: "Google",
      issued: "Jan 2024",
      url: "https://www.coursera.org/account/accomplishments/specialization/3URN7AFD72CK",
    },
    {
      name: "Learning Python",
      issuer: "Lynda.com",
      issued: "Sep 2020",
      url: "https://www.linkedin.com/learning/certificates/037956206d3d895ccfe6162319e9c9c6f29da033e5fa3e460ab468629588308b?trk=backfilled_certificate&contentTrackingId=3YdbaQBAQCuWxMMep61L1w%3D%3D&viewName=premium-nav-upsell-text&upsellOrderOrigin=Tracking%3Av1%3Apremium_nav_upsell_text%3ANav%3AIn-Product",
    },
    {
      name: "Programming Foundations: Object-Oriented Design",
      issuer: "Lynda.com",
      issued: "Nov 2017",
      url: "https://www.lynda.com/Java-tutorials/Foundations-Programming-Object-Oriented-Design/96949-2.html",
    },
    {
      name: "Learning Responsive Design",
      issuer: "Lynda.com",
      issued: "Nov 2016",
      url: "https://www.lynda.com/Web-Responsive-Design-tutorials/Responsive-Design-Fundamentals/104969-2.html",
    },
    {
      name: "Programming Foundations: Fundamentals",
      issuer: "Lynda.com",
      issued: "Nov 2016",
      url: "https://www.lynda.com/Programming-Foundations-tutorials/Foundations-Programming-Fundamentals/83603-2.html",
    },
    {
      name: "JavaScript Essential Training",
      issuer: "Lynda.com",
      issued: "Dec 2017",
      url: "https://www.lynda.com/JavaScript-tutorials/JavaScript-Essential-Training/574716-2.html",
    },
    {
      name: "Web Development Foundations: Full-Stack vs Front-End",
      issuer: "Lynda.com",
      issued: "Aug 2016",
      url: "https://www.lynda.com/Web-Development-tutorials/Becoming-Web-Developer-Full-Stack-vs-Front-End/483022-2.html",
    },
  ],
} as const;

export const projects: Project[] = [
  {
    name: "Brooklyn Brew",
    description:
      "A responsive coffee-shop experience with an interactive menu and ordering flow.",
    image:
      "https://www.dropbox.com/s/506stqyynhnzscq/coffeeappicon.jpg?raw=1",
    imageAlt: "Brooklyn Brew coffee shop project preview",
    liveUrl: "https://master.d2oqk1scuumzni.amplifyapp.com/",
    sourceUrl: "https://github.com/amakaanikwe/coffee-shop",
    highlights: [
      "Mobile-first responsive design",
      "Reusable React menu components",
      "Order-now flow and AWS backend",
    ],
  },
  {
    name: "Producer Display",
    description:
      "A searchable, paginated catalog that helps users browse and discover producers.",
    image:
      "https://www.dropbox.com/s/s9uysiwwk0f2xw7/ProducerSite_Icon.png?raw=1",
    imageAlt: "Producer Display project preview",
    liveUrl: "https://master.d3l4gvldg7aa9z.amplifyapp.com/",
    sourceUrl: "https://github.com/amakaanikwe/Bric-Sheets",
    highlights: [
      "AngularJS application",
      "Deep linking and routed views",
      "Pagination for easier browsing",
    ],
  },
  {
    name: "Portfolio Site",
    description:
      "A personal portfolio presenting selected projects, technical skills, and a contact form.",
    image:
      "https://www.dropbox.com/s/6no8o6uslo65grl/landingImageappicon.jpg?raw=1",
    imageAlt: "Original portfolio website preview",
    liveUrl: "https://amakaanikwe.github.io/",
    sourceUrl: "https://github.com/amakaanikwe/Portfolio-Site",
    highlights: [
      "Next.js/typescript responsive application",
      "Parallax and scroll-aware navigation",
      "Express and Gmail contact integration",
    ],
  },
];
