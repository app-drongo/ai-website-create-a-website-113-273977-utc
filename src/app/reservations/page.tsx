import Pageheader1 from '@/components/Pageheader1';
import Contactreservations from '@/components/Contactreservations';

export default function ReservationsPage() {
  return (
    <main className="min-h-screen">
      <section id="section-0" className="scroll-mt-16">
        <Pageheader1 />
      </section>
      <section id="section-1" className="scroll-mt-16">
        <Contactreservations />
      </section>
    </main>
  );
}