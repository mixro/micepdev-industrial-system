import PageHeader from '../components/PageHeader.jsx';
import Problem from '../components/Problem.jsx';
import NextPage from '../components/NextPage.jsx';

export default function ProblemPage() {
  return (
    <>
      <PageHeader eyebrow="The problem" title="Engineers learn and decide on systems they are never allowed to touch." />
      <Problem />
      <NextPage to="/what-we-build" label="What we build" />
    </>
  );
}
