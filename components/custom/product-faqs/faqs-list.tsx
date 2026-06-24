import { type CSSProperties, ReactNode } from 'react';

export interface Faq {
  key: string;
  question: string;
  answer: string;
}

interface FaqsListProps {
  faqs: Faq[];
}

export function FaqsList({
  faqs,
}: FaqsListProps) {
  return faqs.length <= 0 ? null : (
    <div className="mx-auto md:w-2/3">
      {/* TODO: Replace the basic output with an Accordion implementation from the core component library 
            - Wrap all FAQs in an `Accordion` with the `multiple` type
            - For each FAQ, render an `AccordionItem`
              - Set the key with `faq.key`
              - Use `faq.question` as the title and `faq.answer` as the value
      */}
      {faqs.map(faq => (
        <div className="my-4" key={faq.key}>
          <div>
            <label className="font-bold">Question:</label>
            <span> {faq.question}</span>
          </div>
          <div>
            <label className="font-bold">Answer:</label>
            <span> {faq.answer}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
