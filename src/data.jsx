import { Code, Database, Brain, Server, Layout, Terminal } from 'lucide-react';

export const personalDetails = {
  name: "Asiri Tennakoon",
  title: "Information Technology Undergraduate ",
  email: "asirib.tennakoon@gmail.com",
  // Updated Links
  github: "https://github.com/AsiriTenne", 
  linkedin: "https://www.linkedin.com/in/asiri-tennakoon-673118357?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
  phone: "94766232751",
  about: "Hi, I’m Asiri.\nAn undergraduate with a builder’s mindset and an entrepreneur’s appetite for growth.",
};

export const skills = [
  {
    category: "Data Analytics & Business Analytics:",
    icon: <Brain className="w-6 h-6" />,
    items: ["Python (pandas, NumPy, matplotlib, seaborn)", "SQL", "Excel",  "Power BI", "Data Visualization"]
  },
  {
    category: "Databases & Tools",
    icon: <Layout className="w-6 h-6" />,
    items: ["MySQL", "MongoDB", "Git & GitHub", "VS Code", "Android Studio", "Eclipse", "Jupyter Notebook", "RStudio"]
  },
  {
    category: "Ui/ux Designing",
    icon: <Server className="w-6 h-6" />,
    items: ["Figma"]
  },
  {
    category: "Programing",
    icon: <Server className="w-6 h-6" />,
    items: ["Java script"]
  },
 
];

export const projects = [
  
  {
    id: 1,
    title: "Supermarket Aisle Navigation System",
    description: "MERN stack inventory management dashboard allowing managers to track product data efficiently.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/AsiriTenne/Aisle-Navigation-Final",
  }
    
];

export const certifications = [
  {
    title: "Assured diploma in Acedemic English",
    issuer: "Esoft kandy campus",
    type: "Certification"
  },
  {
    title: "Diploma in web development",
    issuer: "Esoft kandy campus",
    type: "Certification"
  },
  

  
];