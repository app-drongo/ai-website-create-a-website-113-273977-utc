import Pageheader from '@/components/Pageheader';
import Pricing from '@/components/Pricing';

export default function MenuPage() {
  return (
    <main className="min-h-screen">
      <section id="section-0" className="scroll-mt-16">
        <Pageheader />
      </section>
      <section id="section-1" className="scroll-mt-16">
        <Pricing />
      </section>
    </main>
  );
}