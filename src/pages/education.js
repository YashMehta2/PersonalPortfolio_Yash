import React from "react";

import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Layout from "@/components/Layout";
import TransitionEffect from "@/components/TransitionEffect";
import Head from "next/head";

function education() {
  return (
    <>
      <Head>
        <title>Education</title>
      </Head>
      <TransitionEffect />
      <Layout className="pt-16 md:pt-12 sm:pt-8">
        <Education />
        <Experience />
      </Layout>
    </>
  );
}

export default education;
