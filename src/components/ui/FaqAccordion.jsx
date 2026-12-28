import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HiChevronDown } from 'react-icons/hi2';

// Accessible single-open accordion (WAI-ARIA disclosure pattern): every header
// is a real <button> with aria-expanded/aria-controls, the answer is a labelled
// region, and Enter/Space/focus work natively. Motion is skipped when the user
// prefers reduced motion. `items` are { id, q, a }.
export default function FaqAccordion({ items, defaultOpenId = null, className = '' }) {
  const baseId = useId();
  const reduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState(defaultOpenId);

  return (
    <div className={`divide-y divide-border border-y border-border ${className}`}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `${baseId}-${item.id}-button`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:py-6"
              >
                <span className="font-heading text-base text-brown sm:text-lg">{item.q}</span>
                <HiChevronDown
                  aria-hidden="true"
                  className={`shrink-0 text-xl text-brown/50 transition-transform duration-300 motion-reduce:transition-none ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 pr-8 text-sm leading-7 text-text/70 sm:pb-6 sm:text-[15px]">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
