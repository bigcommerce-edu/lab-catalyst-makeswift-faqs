'use server';

import { getSessionCustomerAccessToken } from '~/auth';

import { getProductFaqMetafields, Variables as ProductFaqVariables } from '../_data/component-data';

export const getNextProductFaqs = async(variables: ProductFaqVariables) => {
  // TODO: Replace the empty return with a call-through to `getProductFaqMetafields`
  //  - This utilizes the same GraphQL query used by the page server component to fetch initial FAQs
  //  - Use `getSessionCustomerAccessToken` to get the customer access token and pass it as the second argument
  return Promise.resolve({
    endCursor: null,
    faqs: [],
  });
}
