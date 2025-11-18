const courses = [
  {
    id: 1,
    title: "Full-Stack Web Development (MERN)",
    description: "Learn MongoDB, Express.js, React, Node.js with real projects, deployment, and scalable architecture.",
    instructor: "Anil Sharma",
    duration: "6 Months",
    price: "₹18,999",
    thumbnail: "https://img-c.udemycdn.com/course/750x422/1565838_e54e_18.jpg",
    lessons: [
      { id: 1, title: "Introduction to Web Development", videoUrl: "/videos/intro.mp4", courseId: 1 },
      { id: 2, title: "React Basics", videoUrl: "/videos/react.mp4", courseId: 1 },
      { id: 3, title: "Node.js and Express", videoUrl: "/videos/node.mp4", courseId: 1 }
    ],
    quiz: [
      { question: "What is React?", options: ["Library", "Framework", "Language"], answer: "Library" },
      { question: "Which database is used in MERN?", options: ["MySQL", "MongoDB", "PostgreSQL"], answer: "MongoDB" }
    ]
  },
  {
    id: 2,
    title: "Java & Spring Boot Development",
    description: "Master Core Java, OOP, JDBC, Hibernate, Spring Boot, REST APIs, and Microservices.",
    instructor: "Priya Menon",
    duration: "5 Months",
    price: "₹15,499",
    thumbnail: "https://img-c.udemycdn.com/course/750x422/1430746_2f43_10.jpg",
    lessons: [
      { id: 4, title: "Java Fundamentals", videoUrl: "/videos/java.mp4", courseId: 2 },
      { id: 5, title: "Spring Boot Basics", videoUrl: "/videos/spring.mp4", courseId: 2 }
    ],
    quiz: [
      { question: "What is JVM?", options: ["Java Virtual Machine", "Java Variable Method", "Just Verify Method"], answer: "Java Virtual Machine" }
    ]
  },
  {
    id: 3,
    title: "Python for Data Science & Machine Learning",
    description: "Python, NumPy, Pandas, ML Models, Data Visualization, and Real-World AI Projects.",
    instructor: "Rohit Kumar",
    duration: "4 Months",
    price: "₹17,999",
    thumbnail: "https://img-c.udemycdn.com/course/750x422/482754_7146_6.jpg",
    lessons: [
      { id: 6, title: "Python Basics", videoUrl: "/videos/python.mp4", courseId: 3 },
      { id: 7, title: "Data Science Libraries", videoUrl: "/videos/datascience.mp4", courseId: 3 }
    ],
    quiz: [
      { question: "Which library is used for data analysis?", options: ["Pandas", "React", "Spring"], answer: "Pandas" }
    ]
  }
];

export default courses;
