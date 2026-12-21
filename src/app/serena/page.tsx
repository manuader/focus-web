import type { Metadata } from 'next';
import { Portfolio } from './Portfolio';

const title = 'Serena Capella · Portfolio';
const description = 'Selección de proyectos de edición audiovisual y gestión de redes de Serena Capella.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { type: 'website', title, description, url: '/serena' },
  twitter: { card: 'summary', title, description },
  alternates: { canonical: '/serena' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Portfolio />;
}
