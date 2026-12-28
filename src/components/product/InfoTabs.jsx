import { useState } from 'react';
import { useSettings } from '@/context/SettingsContext';
import FaqAccordion from '@/components/ui/FaqAccordion';
import { FAQS } from '@/data/faqs';

const TABS = ['Description', 'Care Guide', 'Shipping', 'Returns', 'Reviews', 'FAQs'];

export default function InfoTabs({ product }) {
  const [active, setActive] = useState('Description');
  const { settings } = useSettings();
  const policies = settings.productPolicies;

  const renderPolicyList = (items) => (
    <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-text/70">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto no-scrollbar border-b border-border">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`shrink-0 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${active === tab ? 'border-gold text-brown' : 'border-transparent text-text/50 hover:text-brown'
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="py-8">
        {active === 'Description' && (
          <p className="text-base leading-8 text-text/80">{product.description}</p>
        )}

        {active === 'Care Guide' && (
          renderPolicyList(policies.careGuide)
        )}

        {active === 'Shipping' && (
          renderPolicyList(policies.shipping)
        )}

        {active === 'Returns' && (
          renderPolicyList(policies.returns)
        )}

        {active === 'Reviews' && (
          <div className="text-sm text-text/70">
            <p>
              This product has {product.reviewCount} reviews with an average rating of {product.rating} / 5.
            </p>
            <a href="#reviews" className="mt-2 inline-block font-medium text-gold underline-offset-4 hover:underline">
              Jump to full reviews ↓
            </a>
          </div>
        )}

        {active === 'FAQs' && (
          <FaqAccordion items={FAQS} defaultOpenId={FAQS[0].id} />
        )}
      </div>
    </div>
  );
}
