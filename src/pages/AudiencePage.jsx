import PageHeader from '../components/PageHeader.jsx';
import Audience from '../components/Audience.jsx';

export default function AudiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Universities & industry"
        title="Start with one pilot."
        lead="A virtual lab for one course, or a read-only twin of one part of your system."
      />
      <Audience />
    </>
  );
}
