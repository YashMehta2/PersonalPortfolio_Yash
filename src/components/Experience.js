import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import Lilcon from "./Lilcon";

const Details = ({ position, company, companyLink, time, address, work }) => {
  const ref = useRef(null);
  return (
    <li
      ref={ref}
      className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-start justify-between md:w-[calc(100%-64px)] md:ml-auto md:mr-0 md:pl-2 xs:w-[calc(100%-44px)] xs:pl-1"
    >
      <Lilcon reference={ref} />
      <motion.div whileInView={{ y: 0 }}>
        <h3 className="font-bold text-2xl sm:text-xl xs:text-lg">
          {position}&nbsp;{" "}
          <a
            href={companyLink}
            target="_blank"
            className="text-primary dark:text-blue-600"
          >
            @{company}
          </a>{" "}
        </h3>
        <span className="capitalize font-medium text-dark/75 dark:text-light/75 xs:text-sm">
          {time} | {address}
        </span>
        <p className="font-medium w-full md:text-sm">{work}</p>
      </motion.div>
    </li>
  );
};

const Experience = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });
  return (
    <>
      <div className="mt-30 mb-64 lg:mt-20 lg:mb-28 sm:mt-16 sm:mb-16">
        <h2 className="font-bold text-6xl mb-32 w-full text-center dark:text-light md:text-4xl sm:text-3xl md:mb-16 sm:mb-10">
          Experience
        </h2>
        <div
          ref={ref}
          className="w-[75%] mx-auto relative dark:text-primaryDark lg:w-[90%] md:w-full"
        >
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute left-9 top-0 w-[4px] h-full bg-dark origin-top dark:bg-light md:w-[2px] md:left-[29px] xs:left-[19px]"
          />
          <ul className="w-full flex flex-col justify-between items-start ml-4 xs:ml-2">
            <Details
              position="Software Engineer"
              companyLink="https://orangehousing.com/"
              company="OrangeHousing.com, LLC"
              time="June 2026 – Present"
              address="Syracuse, New York"
              work=""
            />
            <Details
              position="Software Engineer"
              companyLink="https://professionalstudies.syracuse.edu/academics/iconsult-collaborative-at-syracuse-university/"
              company="iConsult Collaborative at Syracuse University"
              time="March 2025 – May 2026"
              address="Syracuse, New York"
              work="Building Clique — an exclusive community connecting student-athletes with pro-athletes to foster mentorship, deal flow, and entrepreneurial growth."
            />
            <Details
              position="Software Engineer Intern"
              companyLink="https://www.medlaunchconcepts.com/"
              company="Medlaunch Concepts, LLC."
              time="January 2026 – May 2026"
              address="Clearwater, Florida"
              work="Building software solutions for Accreditors and Hospital Systems."
            />

            <Details
              position="Software Engineer Intern"
              companyLink="https://www.faishion.ai/"
              company="fAIshion Inc."
              time="September 2025 – December 2025"
              address="San Francisco, California"
              work="Build Embeddable AI shopping agent that delivers product recommendations and styling advice through conversational chat."
            />
            <Details
              position="Frontend Developer Intern, Lead Role"
              companyLink="https://playtoon.it.com/"
              company="Playtoon it, inc."
              time="May 2025 – August 2025"
              address="Queens, New York"
              work="Frontend Development Intern delivering responsive UIs, robust RESTful APIs, and scalable server-side logic with React.js, Node.js, and Express."
            />
            {/* <Details
              position="Software Developer Intern"
              companyLink="https://www.openspaceservices.com/"
              company="Openspace services PVT. LTD"
              time="May 2023 – November 2023"
              address="Mumbai, India"
              work="Led the development of responsive and user-friendly web applications, collaborating closely with designers and back-end developers to deliver high-quality products."
            />
            <Details
              position="Web Developer Intern (Wordpress)"
              companyLink="https://i-solarlite.com/"
              company="Sonne Energies PVT. LTD"
              time="January 2022 – June 2022"
              address="Mumbai, India"
              work="Designed user interfaces and user experiences for various web and mobile applications. Conducted user testing and iterated on designs for improved usability."
            /> */}
            <Details
              position="Software Engineer"
              companyLink="https://investmenthouse.co.in/"
              company="Investment House"
              time="Feb 2022 – April 2024"
              address="Mumbai, Maharashtra"
              work="Full-Stack Software Engineer building data-driven web portals, investment scheme dashboards, and automated document workflows with React.js, TypeScript, and Python."
            />
          </ul>
        </div>
      </div>
    </>
  );
};

export default Experience;
