import PageHeader from '../components/PageHeader.jsx';
import Solution from '../components/Solution.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import NextPage from '../components/NextPage.jsx';

export default function WhatWeBuildPage() {
  return (
    <>
      <PageHeader
        eyebrow="What we build"
        title="One simulation engine. Two products."
        lead="Each twin copies the real structure and components of a real system, runs on simulated data, and opens in any browser."
      />
      <Solution />
      <HowItWorks />
      <NextPage to="/prototypes" label="See the prototypes" />
    </>
  );
}
