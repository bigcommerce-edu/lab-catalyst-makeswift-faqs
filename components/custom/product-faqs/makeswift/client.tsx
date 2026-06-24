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

// TODO: Add `ProductFaq` interface to define what each FAQ item from the Makeswift control should look like
//  - `question` and `answer` should be strings

interface ProductFaqsProps {
  // TODO: Add the `faqs` prop, which should be an array of `ProductFaq` items
}

/**
 * This client component is registered with the Makeswift editor.
 * It doesn't include UI of its own, but instead is responsible for combining server-side context values
 * with the Makeswift-controlled props to render `ProductFaqs`.
 */
export const MakeswiftProductFaqs = forwardRef(
  (
    {
      // TODO: Add the `faqs` prop to the destructuring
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

    // TODO: Reformat the faqs that were passed in as a prop (controlled by Makeswift)
    //  - Each item already has a `question` and `answer` property
    //  - The main component also expects a `key` on each, so use each item's index to add this key
    //  - Store the result in a new variable called `formattedFaqs`

    return (
      <Stream fallback={<ProductFaqsSkeleton />} value={streamableFaqsCollection}>
      {(passedFaqsCollection) => {

        // TODO: Combine the faqs provided by the Makeswift control with those loaded based on metafields
        //  - Create an `allFaqs` array that concatenates `formattedFaqs` with `passedFaqsCollection.faqs`
        //  - Create our new `allFaqsCollection` simply by pairing the new array with `passedFaqsCollection.endCursor`

        // TODO: Update the `faqsCollection` prop to use the new `allFaqsCollection` with the combined FAQs
        return (
          <div ref={ref}>
            <ProductFaqs 
              faqsCollection={passedFaqsCollection} 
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