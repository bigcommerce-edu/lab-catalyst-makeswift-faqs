import { Component } from '~/lib/makeswift/component';

import { type ContextProps, ProductFaqsContextProvider } from './client';
import { COMPONENT_TYPE } from './register';

/**
 * This component is used in the page server component, where `ProductFaqs` was directly rendered previously.
 * The component doesn't define UI of its own. Its job is to accept the same props as `ProductFaqs`,
 * set those on a React context, and then "embed" the Makeswift-controlled component that will ultimately
 * render the content.
 *
 * @returns {JSX.Element} The Makeswift-controlled Product FAQs component, wrapped in a provider for the passed props.
 */
export function ProductFaqs({ 
  productId,
  limit,
  faqsCollection,
  heading,
}: ContextProps) {
  return (
    <ProductFaqsContextProvider value={{
      productId,
      limit,
      faqsCollection,
      heading,
    }}>
      <Component
        label="Product FAQs"
        snapshotId={`product-faqs-${productId}`}
        type={COMPONENT_TYPE}
      />
    </ProductFaqsContextProvider>
  );
}
