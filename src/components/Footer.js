import React from "react";
import Layout from "./Layout";
import Link from "next/link";

const Footer = () => {
  return (
    <>
      <footer className="w-full border-t-2 border-solid border-dark font-medium dark:text-light dark:border-light">
        <Layout className="py-8 flex items-center justify-between md:flex-col md:gap-3 md:text-center sm:py-6">
          <span className="sm:text-sm xs:text-xs">
            {new Date().getFullYear()}&copy; All rights Reserved.
          </span>
          <div className="flex items-center sm:text-sm xs:text-xs">
            Build with{" "}
            <span className="text-primary dark:text-primaryDark px-1">
              &#9825;
            </span>
            by&nbsp;
            <Link
              href="/"
              className="underline underline-offset-2"
              target={"_blank"}
            >
              Yash
            </Link>
          </div>
          <Link
            href="/"
            className="underline underline-offset-2 sm:text-sm xs:text-xs"
            target={"_blank"}
          >
            Know Me
          </Link>
        </Layout>
      </footer>
    </>
  );
};

export default Footer;
