import { removeEdgesAndNodes } from '@bigcommerce/catalyst-client';
import { cache } from 'react';
import { z } from 'zod';

import { client } from '~/client';
import { FragmentOf, graphql, VariablesOf } from '~/client/graphql';
import { revalidate } from '~/client/revalidate-target';

const FaqMetafieldsFragment = graphql(`
  fragment FaqMetafieldsFragment on Product {
    metafields(namespace: $namespace, first: $limit, after: $after) {
      pageInfo {
        hasNextPage
        endCursor
      }
      edges {
        node {
          key
          value
        }
      }
    }
  }
`);

const MetafieldsQuery = graphql(
  `
    query getProductFaqMetafields(
      $productId: Int!, 
      $namespace: String!,
      $limit: Int, 
      $after: String
    ) {
      site {
        product(entityId: $productId) {
          ...FaqMetafieldsFragment
        }
      }
    }
  `,
  [FaqMetafieldsFragment]
);

const FaqMetafield = z.object({
  key: z.string(),
  question: z.string(),
  answer: z.string(),
});

const formatFaqs = (
  product: FragmentOf<typeof FaqMetafieldsFragment>
) => {
  const fields = removeEdgesAndNodes(product.metafields);

  return fields
    .map((field) => {
      try {
        return FaqMetafield.parse({
          ...JSON.parse(field.value),
          key: field.key,
        });
      } catch {
        return { key: '', question: '', answer: '' };
      }
    })
    .filter((field) => field.key.trim().length > 0);
}

const formatFaqsCollection = (
  product: FragmentOf<typeof FaqMetafieldsFragment>
) => {
  return {
    endCursor: product.metafields.pageInfo.hasNextPage 
      ? product.metafields.pageInfo.endCursor 
      : null,
    faqs: formatFaqs(product),
  };
};

type Variables = Omit<VariablesOf<typeof MetafieldsQuery>, 'namespace'> 
  & { locale: string };

const getProductFaqMetafields = cache(
  async (variables: Variables, customerAccessToken?: string) => {
    // TODO: Add in a "fake" delay of 5 seconds
    //  - This is as simple as awaiting a new promise with a `setTimeout` to resolve it

    const { locale, ...queryVariables } = variables;

    const response = await client.fetch({
      document: MetafieldsQuery,
      variables: {
        ...queryVariables,
        namespace: `FAQ|${locale}`,
      },
      customerAccessToken,
      fetchOptions: customerAccessToken ? { cache: 'no-store' } : { next: { revalidate } },
    });

    const product = response.data.site.product;

    if (!product?.metafields) {
      return { endCursor: null, faqs: [] };
    }

    return formatFaqsCollection(product);
  }
);

export { formatFaqs, type Variables, getProductFaqMetafields };
