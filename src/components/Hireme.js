import React from "react";
import { CircularText } from "./Icons";
import Link from "next/link";

const Hireme = () => {
  return (
    <div className="fixed left-4 bottom-4 flex items-center justify-center overflow-hidden lg:right-4 lg:left-auto lg:top-1 lg:bottom-auto lg:absolute sm:right-2 sm:top-1 lg:z-20">
      <div className="w-48 lg:w-24 md:w-20 sm:w-[72px] flex items-center justify-center relative">
        {/* Call Circular text, if you want to display the text ina circular path which will keep moving clockwise */}
        {/* See tailwind.config.js for "animate-spin-slow" in classname */}
        <CircularText
          className={"fill-dark animate-spin-slow dark:fill-light"}
        />
        <Link
          href="mailto:myash299@gmail.com"
          className="flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-dark text-light shadow-md border border-solid border-dark h-20 p-2 lg:text-center lg:leading-tight lg:w-12 lg:h-12 lg:text-[10px] md:w-11 md:h-11 md:text-[9px] sm:w-10 sm:h-10 sm:text-[8px] sm:p-0.5 rounded-full hover:bg-light hover:text-dark dark:bg-light dark:text-dark hover:dark:bg-dark hover:dark:text-light hover:dark:border-light"
          target={"_blank"}
        >
          Hire Me
        </Link>
      </div>
    </div>
  );
};

export default Hireme;
