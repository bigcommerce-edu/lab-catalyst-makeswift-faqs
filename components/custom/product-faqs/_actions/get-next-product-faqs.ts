'use server';

import { getSessionCustomerAccessToken } from '~/auth';

import { getProductFaqMetafields, Variables as ProductFaqVariables } from '../_data/component-data';

export const getNextProductFaqs = async(variables: ProductFaqVariables) => {
  const customerAccessToken = await getSessionCustomerAccessToken();

  return await getProductFaqMetafields(variables, customerAccessToken);
}
