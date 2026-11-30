import React from "react";
import { motion } from "framer-motion";

const SKILLS = [
  { name: "HTML", x: "-18vw", y: "2vw" },
  { name: "CSS", x: "-18vw", y: "-5vw" },
  { name: "Javascript", x: "15vw", y: "8vw" },
  { name: "React.js", x: "0vw", y: "10vw" },
  { name: "Next.js", x: "-20vw", y: "-12vw" },
  { name: "Tailwind CSS", x: "12vw", y: "-14vw" },
  { name: "TypeScript", x: "25vw", y: "0vw" },
  { name: "React Native", x: "0vw", y: "-14vw" },
  { name: "Node.js", x: "-12vw", y: "14vw" },
  { name: "FastAPI", x: "18vw", y: "18vw" },
  { name: "Python", x: "0vw", y: "18vw" },
  { name: "SQL", x: "-10vw", y: "-14vw" },
  { name: "Firebase", x: "-6vw", y: "-6vw" },
  { name: "AWS", x: "9vw", y: "-4vw" },
  { name: "Docker", x: "20vw", y: "-10vw" },
  { name: "Git", x: "0vw", y: "-5vw" },
  { name: "GitHub", x: "9vw", y: "-10vw" },
  { name: "Postman", x: "-14vw", y: "-10vw" },
  { name: "Redux", x: "-26vw", y: "0vw" },
  { name: "GSAP", x: "12vw", y: "0vw" },
  { name: "Framer Motion", x: "24vw", y: "6vw" },
  { name: "Angular", x: "-12vw", y: "8vw" },
  { name: "Bootstrap", x: "-24vw", y: "6vw" },
  { name: "Vite", x: "8vw", y: "8vw" },
  { name: "Wordpress", x: "0vw", y: "-10vw" },
  { name: "cPanel", x: "-14vw", y: "4vw" },
  { name: "FlutterFlow", x: "20vw", y: "2vw" },
  { name: "Jira", x: "0vw", y: "14vw" },
  { name: "Chart.js", x: "-8vw", y: "12vw" },
  { name: "D3.js", x: "10vw", y: "18vw" },
  { name: "Tableau", x: "25vw", y: "-8vw" },
  { name: "PHP", x: "-18vw", y: "-18vw" },
  { name: "RESTful APIs", x: "18vw", y: "-18vw" },
  { name: "Power Automate", x: "-26vw", y: "18vw" },
  { name: "SCRUM", x: "26vw", y: "18vw" },
];

const Skill = ({ name, x, y }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }} // Onhover, enlarge the thing by a scale of 1.05
      initial={{ x: 0, y: 0 }} // Initial positions for each icon before the aniamtions
      whileInView={{ x: x, y: y, transition: { duration: 1.5 } }} // When the user scrolls and reaches that div, the icons will disperse to the location specified for each icon. (The position for x and y are passed as props )
      viewport={{ once: false }} // Describe how many time you whant the animations to occur. If you want the animations to occur infinite times set once as false or else true.
      className="cursor-pointer py-3 px-6 shadow-dark absolute flex items-center justify-center rounded-full font-semibold bg-dark text-light dark:bg-light dark:text-dark"
    >
      {name}
    </motion.div>
  );
};

const Skills = () => {
  return (
    <>
      <h2 className="font-bold text-8xl mt-64 w-full text-center lg:text-6xl lg:mt-32 md:text-5xl sm:text-4xl sm:mt-16">
        Skills
      </h2>
      {/* Desktop (> 1023px): original radial orbital layout preserved */}
      <div className="w-full h-screen relative flex items-center justify-center rounded-full bg-circularLight dark:bg-circularDark lg:hidden">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="cursor-pointer p-8 shadow-dark flex items-center justify-center rounded-full font-semibold bg-dark text-light dark:bg-light dark:text-dark"
        >
          Technical Skills
        </motion.div>
        {SKILLS.map((skill) => (
          <Skill key={skill.name} name={skill.name} x={skill.x} y={skill.y} />
        ))}
      </div>

      {/* Tablet & Mobile (<= 1023px): responsive pill grid for portrait & landscape */}
      <div className="hidden lg:flex flex-col items-center justify-center mt-8 sm:mt-6 w-full">
        <div className="mb-6 sm:mb-4 px-5 py-2.5 rounded-full font-semibold text-sm sm:text-xs bg-primary text-light dark:bg-primaryDark dark:text-dark shadow-md">
          Technical Skills
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-2 w-full">
          {SKILLS.map((skill) => (
            <motion.div
              key={skill.name}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="py-2 px-4 sm:py-1.5 sm:px-3 text-sm sm:text-xs rounded-full font-semibold bg-dark text-light dark:bg-light dark:text-dark shadow-sm"
            >
              {skill.name}
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Skills;
