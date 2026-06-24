'use client';

import React, {
  type ComponentPropsWithoutRef,
  createContext,
  forwardRef,
  type PropsWithChildren,
  type ReactNode,
  type Ref,
  useContext,
} from 'react';

import { Stream } from '@/vibes/soul/lib/streamable';

import { ProductFaqs, ProductFaqsSkeleton } from '../index';

export type ContextProps = ComponentPropsWithoutRef<typeof ProductFaqs>;

const ProductFaqsContext = createContext<ContextProps | null>(null);

export const ProductFaqsContextProvider = (
  { value, children }: PropsWithChildren<{ value: ContextProps }>
) => (
  <ProductFaqsContext.Provider value={value}>{children}</ProductFaqsContext.Provider>
);

interface ProductFaq {
  question: string;
  answer: string;
  // TODO: Add the `richContent` and `content` props for each item
  //  - `richContent` should be a boolean, controlling whether to show a dynamic slot or an answer string
  //  - `content` should be a `ReactNode`, as standard for the contents of a Makeswift slot
}

interface ProductFaqsProps {
  faqs: ProductFaq[];
}

/**
 * This client component is registered with the Makeswift editor.
 * It doesn't include UI of its own, but instead is responsible for combining server-side context values
 * with the Makeswift-controlled props to render `ProductFaqs`.
 */
export const MakeswiftProductFaqs = forwardRef(
  (
    {
      faqs,
    }: ProductFaqsProps,
    ref: Ref<HTMLDivElement>,
  ) => {
    const passedProps = useContext(ProductFaqsContext);

    if (passedProps == null) {
      // eslint-disable-next-line no-console
      console.error('No context provided for MakeswiftProductFaqs');

      return <p ref={ref}>There was an error rendering the product FAQs.</p>;
    }

    const { productId, limit, faqsCollection: streamableFaqsCollection, heading } = passedProps;

    const formattedFaqs = faqs.map(
      (faq, index) => {
        return {
          key: index.toString(),
          question: faq.question,
          // TODO: While reformatting the Makeswift-provided FAQ items, set `answer` conditionally
          //  - If `richContent` is true, use the `content` slot as the answer
          //  - If `richContent` is false, use the `answer` string as the answer
          answer: faq.answer,
        };
      }
    );

    return (
      <Stream fallback={<ProductFaqsSkeleton />} value={streamableFaqsCollection}>
      {(passedFaqsCollection) => {

        const allFaqs = formattedFaqs.concat(
          passedFaqsCollection.faqs
        );

        const allFaqsCollection = {
          endCursor: passedFaqsCollection.endCursor,
          faqs: allFaqs,
        };

        return (
          <div ref={ref}>
            <ProductFaqs 
              faqsCollection={allFaqsCollection} 
              heading={heading}
              limit={limit} 
              productId={productId} 
              showLoadMore={true}
            />
          </div>
        );

      }}
      </Stream>
    );
  },
);