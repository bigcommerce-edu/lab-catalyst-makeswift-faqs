'use server';

import { getSessionCustomerAccessToken } from '~/auth';

import { getProductFaqMetafields, Variables as ProductFaqVariables } from '../_data/component-data';

export const getNextProductFaqs = async(variables: ProductFaqVariables) => {
  return Promise.resolve({
    endCursor: null,
    faqs: [],
  });
}
