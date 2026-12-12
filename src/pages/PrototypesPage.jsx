import PageHeader from '../components/PageHeader.jsx';
import Prototypes from '../components/Prototypes.jsx';
import NextPage from '../components/NextPage.jsx';

export default function PrototypesPage() {
  return (
    <>
      <PageHeader eyebrow="Prototypes" title="Open a twin and try it." lead="Eight live digital twins. Each one runs in your browser on simulated data." />
      <Prototypes />
      <NextPage to="/universities-and-industry" label="Universities & industry" />
    </>
  );
}
