
import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  gearXpert,
  mysql,
  express,
  aws,
  mui,
  
  gsap,
  framer,
  figma,
  git,
  html,
  javascript,
  mongodb,
  nodejs,
  reactjs,
  redux,
  tailwind,
  threejs,
  firstTestimonial,
  secondTestimonial,
  thirdTestimonial,
} from '../assets'


// Import ANSUN separately
import ansun from "../assets/company/ansun.png";
import flask from "../assets/tech/flask.png";
import linux from "../assets/tech/linux.png";
import vuejs from "../assets/tech/vuejs.png";
import sqlalchemy from "../assets/tech/sqlalchemy.png";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";

export const navLinks = [


  {
    id: "about",
    title: "About",
    
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full-Stack Developer",
    icon: web,
  },
  {
    title: "Frontend Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Data Analyst",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "gsap",
    icon: gsap,
  },
  {
    name: "framer",
    icon: framer,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Material Ui",
    icon: mui,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Express Js",
    icon: express,
  },
  {
    name: "Vue JS",
    icon: vuejs,
  },
  {
    name: "Flask",
    icon: flask,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "MySql",
    icon: mysql,
  },
  {    
    name: "SQLAlchemy",
    icon: sqlalchemy,
  },
  {
    name: "Linux",
    icon: linux,
  },
  {
    name: "git",
    icon: git,
  },
 

];

const experiences = [
  {
    title: "Full-Stack Developer Intern",
    company_name: "Ansun Multitech Pvt Ltd",
    icon: ansun,
    // iconBg: "#383E56",
    iconBg: "#FFFFFF",
    date: "Aug 2025 - present",
    points: [
      "Developing and maintaining web applications using MERN technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      // "I thought it was impossible to make a website as beautiful as our product, but Huzaif proved me wrong.",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec blandit congue est, ac auctor ex dapibus et. Curabitur id massa id felis pharetra sodales.",
    name: "MD Mustaqeem",
    designation: "Ecommerce",
    company: "QuickMart",
    image: firstTestimonial,
  },
  {
    testimonial:
      // "I've never met a web developer who truly cares about their clients' success like Huzaif does.",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec blandit congue est, ac auctor ex dapibus et. Curabitur id massa id felis pharetra sodales.",
    name: "Abdul Raheman",
    designation: "Ecommerce Business",
    company: "justbuyz",
    image: secondTestimonial,
  },
  {
    testimonial:
      // "After Huzaif optimized our website, our traffic increased by 50%. We can't thank them enough!",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec blandit congue est, ac auctor ex dapibus et. Curabitur id massa id felis pharetra sodales.",
    name: "James Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: thirdTestimonial,
  },
];

const projects = [
  {
    name: "Splitr",
    description:
      // "Tekisky Mart is a web-based platform that allows users to search, explore, and purchase a wide range of products from various providers, offering a seamless and efficient shopping experience.",
      "Splitr is a full-stack expense-sharing platform designed to simplify managing group and individual expenses among friends, families, and colleagues. Built with Next.js, Shadcn UI, Convex, and Clerk, it offers a modern, scalable, and user-friendly experience.",
    tags: [
      {
        name: "NextJS",
        color: "blue-text-gradient",
      },
      {
        name: "Convex",
        color: "white-text-gradient",
      },
      {
        name: "Tailwind",
        color: "pink-text-gradient",
      },
      {
        name: "Inngest",
        color: "green-text-gradient",
      },
      {
        name: "Shadcn UI",
        color: "green-text-gradient",
      },
    ],
    image: project3,
    source_code_link: "https://github.com/",
  },
  {
    name: "ParkEasy",
    description:
      "ParkEasy is a robust, full-stack web application built to efficienty manage 4-wheeler parking lots. It supports both Admin and User roles with role-based access and features such as automatic spot booking, real-time updates, cost calculation, performance visualization, and background tasks.",
    tags: [
      {
        name: "VueJS",
        color: "blue-text-gradient",
      },
      {
        name: "Jinja2",
        color: "blue-text-gradient",
      },
      {
        name: "ChartJS",
        color: "blue-text-gradient",
      },
      {
        name: "Flask",
        color: "green-text-gradient",
      },
      {
        name: "SQLAlchemy",
        color: "green-text-gradient",
      },
      {
        name: "SQLite3",
        color: "green-text-gradient",
      },
      {
        name: "Celery",
        color: "white-text-gradient",
      },
      {
        name: "Redis",
        color: "white-text-gradient",
      },
    ],
    image: project2,
    source_code_link: "https://github.com/",
  },
  {
    name: "React-Jobs",
    description:
      // "Go-Groove is your ultimate destination for premium products across various categories. Whether you're a savvy shopper or a professional, enhance, and simplify your lifestyle—all in one place!",
      "React-Jobs is a job management system built using React and Tailwind CSS. It allows users to perform CRUD (Create, Read, Update, Delete) operations on job listings stored in a JSON server. The system includes pages for adding new jobs, editing existing jobs, and deleting jobs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "white-text-gradient",
      },
      {
        name: "vite",
        color: "green-text-gradient",
      },
      {
        name: "JSON",
        color: "green-text-gradient",
      },
    ],
    image: project1,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
