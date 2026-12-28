import Reveal from '@/components/animations/Reveal';
import FaqAccordion from '@/components/ui/FaqAccordion';
import { FAQS } from '@/data/faqs';

export default function FAQ() {
  return (
    <section className="container-luxury py-12 sm:py-20 lg:py-28">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Good to know</p>
        <h1 className="mt-4 font-heading text-4xl text-brown sm:text-5xl">Frequently Asked Questions</h1>
      </Reveal>
      <div className="mx-auto mt-10 max-w-3xl sm:mt-14">
        <FaqAccordion items={FAQS} defaultOpenId={FAQS[0].id} />
      </div>
    </section>
  );
}
