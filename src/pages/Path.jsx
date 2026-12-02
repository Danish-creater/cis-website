import PageBanner from '../components/PageBanner';
import { PathAlfaSection, ComparisonTable } from './Home';

export default function Path() {
  return (
    <>
      <PageBanner title="PATH x ALfA" />
      <PathAlfaSection />
      <ComparisonTable />
    </>
  );
}
