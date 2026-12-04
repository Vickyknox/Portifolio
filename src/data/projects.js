import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";

const projects = [
  {
    id: 1,
    title: "Travel Platform",

    subtitle: "Smart Travel Planning",

    description:
      "A full-stack travel platform where users can discover destinations, customize trips, compare transport options and manage bookings"+ 
      "in a seamless experience.It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. in a seamless experience.It is a long established fact that a reader in a seamless experience.It is a long established fact that a reader ",
      

    tech: [
      "React",
      "Spring Boot",
      "Java",
      "MySQL"
    ],

    image: project1,

    github: "#",

    demo: "#",
  },

  {
    id: 2,

    title: "Insurance Pricing",

    subtitle: "Machine Learning",

    description:
      "Regression-based insurance pricing system trained on Kaggle datasets using multiple ML algorithms. ",
      

    tech: [
      "Python",
      "XGBoost",
      "Random Forest",
      "Pandas"
    ],

    image: project2,

    github: "#",

    demo: "#",
  },

  {
    id: 3,

    title: "LeafMed",

    subtitle: "YOLOv8 Detection",

    description:
      "Deep Learning project for identifying medicinal and poisonous plants using YOLOv8.",

    tech: [
      "YOLOv8",
      "OpenCV",
      "Python"
    ],

    image: project3,

    github: "#",

    demo: "#",
  },
];

export default projects;   