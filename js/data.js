/* All site content lives here: edit this file to update the portfolio.
   Sources: the original portfolio page, nicholson_cody_resume.pdf, and the public LinkedIn profile.
   Items marked TODO need confirmation. */
window.PORTFOLIO = {
  name: "Cody Nicholson",
  first: "Cody",
  last: "Nicholson",
  role: "Senior Software Engineer",
  location: "Chicago, IL",
  photo: "images/codyHead.jpg",
  resume: "nicholson_cody_resume.pdf",
  tagline: "I build event-driven systems that keep enterprise businesses moving, and I teach the next generation of engineers to do the same.",
  summary: "With 10+ years rooted in enterprise software development, I've modernized legacy order-fulfillment platforms, built streaming data pipelines, and led engineering teams. Along the way I've taught career-changing students at Northwestern, UChicago, UW–Madison, and HackerU, and written about engineering for Towards Data Science.",
  rotating: ["event-driven microservices", "streaming data pipelines", "legacy modernization", "engineering teams", "future engineers"],
  contacts: {
    email: "codynicholson96@gmail.com",
    github: "https://github.com/CodyNicholson",
    linkedin: "https://www.linkedin.com/in/codynicholson/",
    medium: "https://clairvoyantcoding.medium.com/"
  },

  stats: [
    { value: 10, suffix: "+", label: "Years building enterprise software" },
    { value: 4, suffix: "", label: "University and bootcamp programs taught" },
    { value: 6, suffix: "", label: "Published engineering articles" },
    { value: 2, suffix: "K+", label: "LinkedIn followers" }
  ],

  accomplishments: [
    { icon: "flow", title: "Modernized legacy fulfillment", text: "Took a procedural Informix 4GL order-fulfillment backend at Ahold Delhaize and helped re-architect it as event-driven services on Kafka and Spring Boot.", tag: "Architecture" },
    { icon: "bolt", title: "Batch → real-time streaming", text: "Replaced nightly batch jobs with Apache Flink streaming at Arity, scoring telematics driving data for insurers as it arrived.", tag: "Data Engineering" },
    { icon: "team", title: "Led & hired an engineering team", text: "As Engineering Lead for Chicago Artist Guide, designed the database and microservice architecture and interviewed and hired developers.", tag: "Leadership" },
    { icon: "cap", title: "Taught at four programs", text: "Lead Full Stack Instructor at HackerU and instructor for Northwestern, UChicago and UW–Madison data science and coding bootcamps.", tag: "Education" },
    { icon: "pen", title: "Published in Towards Data Science", text: "Six articles on Git, shared codebases, Postgres deployment, complexity theory, and turning data models into websites.", tag: "Writing" },
    { icon: "badge", title: "Certified across the stack", text: "Microsoft Certified: Azure Fundamentals, Splunk Certified Developer, and LUMA Institute Certified Practitioner.", tag: "Certifications" }
  ],

  experience: [
    { company: "Grainger", title: "Senior Software Engineer" /* TODO confirm title & start date */, dates: "Present", location: "Chicago, IL", current: true,
      points: ["Building enterprise software for one of North America's largest industrial distributors."],
      stack: ["Java", "Kotlin", "Spring Boot", "Azure"] },
    { company: "Ahold Delhaize · Peapod Digital Labs", title: "Senior Software Engineer", dates: "2020 – 2023" /* TODO confirm */, location: "Chicago, IL",
      points: ["Designed and built new features for the legacy 4GL order-fulfillment backend of the eCommerce Fulfillment Technologies team.",
               "Partnered with engineering leadership to modernize procedural apps into event-driven services with Kafka, Spring Boot and Postgres.",
               "Recognized by leadership for ownership, documentation, and knowledge transfer."],
      stack: ["Kafka", "Java", "Spring Boot", "Postgres", "Informix 4GL"] },
    { company: "HackerU · Northwestern · UChicago · UW–Madison", title: "Lead Full Stack & Data Science Instructor", dates: "2018 – 2023" /* TODO confirm */, location: "Chicago, IL",
      points: ["Led full-stack, data science and AI curricula for career-changing students.",
               "Wrote interview prep material and a job-hunting guide; published supplemental articles."],
      stack: ["JavaScript", "Python", "SQL", "Machine Learning"] },
    { company: "Arity (Allstate)", title: "Software Engineer · Data Engineer", dates: "2019 – 2020", location: "Chicago, IL",
      points: ["Built microservices that enroll users across Arity products with Kotlin, Kafka, Spring Boot, Postgres and Cassandra.",
               "Replaced nightly batch jobs with Flink streaming for telematics driving scores.",
               "Led the Training Committee and the Young Professionals Organization."],
      stack: ["Kotlin", "Kafka", "Flink", "Spark", "Cassandra"] },
    { company: "Perficient", title: "Technical Consultant", dates: "2018", location: "Chicago, IL",
      points: ["Delivered client-facing, end-to-end solutions in C#, ASP.NET Core, Angular and MySQL, and presented progress to clients."],
      stack: ["C#", "ASP.NET Core", "Angular"] },
    { company: "CNA · CDK Global · Textura", title: "Software Engineer in Test → SWE Intern", dates: "2015 – 2017", location: "Chicagoland",
      points: ["Built a Selenium functional-testing framework with Excel reporting the business could read; trained new hires on automation.",
               "Led a CDK hackathon team that used data mining to map color names to RGB values."],
      stack: ["Selenium", "Java", "TestNG", "Jenkins"] }
  ],

  skills: {
    "Languages": ["Kotlin", "Java", "Python", "TypeScript", "JavaScript", "C#", "SQL", "Scala"],
    "Backend & Streaming": ["Spring Boot", "Kafka", "Flink", "Spark", "Microservices", "REST APIs"],
    "Data": ["Postgres", "Cassandra", "MongoDB", "MySQL", "Informix 4GL", "ETL", "Pandas"],
    "Cloud & DevOps": ["AWS", "Azure", "Docker", "Jenkins", "Heroku", "Linux", "Git"],
    "Observability": ["Grafana", "Prometheus", "Splunk"],
    "Frontend & ML": ["React", "Redux", "Angular", "D3.js", "TensorFlow", "Computer Vision"]
  },
  topSkills: [
    { name: "Kotlin", level: 95 }, { name: "Java", level: 92 }, { name: "Spring Boot", level: 94 },
    { name: "Kafka", level: 88 }, { name: "Postgres", level: 90 }, { name: "Python", level: 90 },
    { name: "Docker", level: 85 }, { name: "React", level: 75 }
  ],

  projects: [
    { title: "Chicago Artist Guide", year: "2021", img: "images/cag1.PNG", cat: "Leadership",
      text: "Led the team building the backend API behind a React app that connects Chicago theatre companies, artists and communities and simplifies casting.",
      stack: ["Kotlin", "Spring Boot", "Postgres", "AWS", "Docker"], link: "https://github.com/Chicago-Artist-Guide" },
    { title: "ISS Tracker", year: "2020", img: "images/iss-map.PNG", cat: "Data",
      text: "An ETL pipeline calling four APIs every minute, plus a Flask + Leaflet app plotting the International Space Station's live position.",
      stack: ["Python", "Flask", "Postgres", "Leaflet", "Heroku"], link: "https://github.com/CodyNicholson/ISS_Tracking_Project" },
    { title: "Self-Driving Car Nanodegree", year: "2017", img: "images/bcloning_Drive_Test.jpg", cat: "AI",
      text: "A Keras CNN that learned to steer a car around a simulated track, plus lane-line detection and vehicle tracking with computer vision.",
      stack: ["Python", "Keras", "OpenCV", "C++"], link: "https://codynicholson.github.io/Self-Driving_Car_Projects_Website/" },
    { title: "Selenium Testing Framework", year: "2017", img: "images/seleniumTesting.jpg", cat: "Quality",
      text: "A functional test automation framework that captures failure screenshots and exports results to business-friendly Excel reports.",
      stack: ["Java", "Selenium", "TestNG", "Apache POI"], link: "https://github.com/CodyNicholson/Selenium_Automated_Testing_Project/" },
    { title: "Enodo Research Surveys", year: "2017", img: "images/enodoHomepage.jpg", cat: "Leadership",
      text: "DePaul capstone I proposed and managed: a survey platform for researchers with drag-and-drop questions and D3 sunburst results.",
      stack: ["C#", "ASP.NET MVC", "D3.js", "SQL"], link: "https://github.com/CodyNicholson/Enodo_Project/" },
    { title: "Project Task Board", year: "2019", img: "images/projectboard_1.jpg", cat: "Full Stack",
      text: "A React + Redux task board on a Spring Boot REST API, with instant CRUD updates and no extra database round trips.",
      stack: ["React", "Redux", "Spring Boot", "Java"], link: "https://github.com/CodyNicholson/Project_Board_Java_Spring_Boot_Project" }
  ],

  publications: [
    { title: "How To Deploy A Postgres Database For Free", url: "https://clairvoyantcoding.medium.com/how-to-deploy-a-postgres-database-for-free-95cf1d8387bf", outlet: "Towards Data Science", date: "May 2020" },
    { title: "Complexity Theory for Algorithms", url: "https://clairvoyantcoding.medium.com/complexity-theory-for-algorithms-fabd5691260d", outlet: "Better Programming", date: "Apr 2020" },
    { title: "Master Arguing By Avoiding Fallacies", url: "https://clairvoyantcoding.medium.com/master-arguing-by-avoiding-fallacies-c2acfe633ae6", outlet: "The Startup", date: "Feb 2020" },
    { title: "How To Manage A Shared Codebase", url: "https://clairvoyantcoding.medium.com/how-the-best-development-teams-manage-shared-codebases-2613b5b87185", outlet: "Towards Data Science", date: "Jan 2020" },
    { title: "Make Your Data Models Into Websites", url: "https://clairvoyantcoding.medium.com/make-your-data-models-into-websites-d7260956c6d7", outlet: "Towards Data Science", date: "Jan 2020" },
    { title: "Master The Basics Of Git & GitHub", url: "https://clairvoyantcoding.medium.com/getting-started-with-git-github-6235f5ae3a0b", outlet: "Towards Data Science", date: "Dec 2019" }
  ],

  certifications: [
    { name: "Microsoft Certified: Azure Fundamentals", org: "Microsoft", date: "2023" },
    { name: "Splunk Certified Developer", org: "Splunk", date: "2019" },
    { name: "LUMA Institute Certified Practitioner", org: "LUMA Institute", date: "2020" }
  ],

  education: { school: "DePaul University", degree: "B.S. Computer Science", dates: "2014 – 2018", gpa: "3.5 GPA" },

  /* Add real recommendation quotes here (with the author's permission) and the site shows them:
     { quote: "…", who: "Name, Title", where: "Company" } */
  testimonials: [],

  community: [
    { title: "Eagle Scout", text: "Led 30+ volunteers to rebuild a church sidewalk with a wheelchair ramp, and raised funds that cut the cost by 85%." },
    { title: "Lane Tech Mentor", text: "Mentored high-school students on a Raspberry Pi project and on starting a software career." },
    { title: "Toastmasters", text: "Member since 2020, sharpening public speaking and leadership." }
  ]
};
