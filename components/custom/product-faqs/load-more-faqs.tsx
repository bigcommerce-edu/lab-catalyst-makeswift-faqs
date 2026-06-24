'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';

import { Button } from '@/vibes/soul/primitives/button';

import { getNextProductFaqs } from './_actions/get-next-product-faqs';
import { Faq, FaqsList } from './faqs-list';

interface LoadMoreFaqsProps {
  productId: number;
  limit: number;
  initialEndCursor: string | null;
}

export function LoadMoreFaqs({
  productId,
  limit,
  initialEndCursor,
}: LoadMoreFaqsProps) {
  const locale = useLocale();
  const t = useTranslations('Product.FAQ');

  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [endCursor, setEndCursor] = useState<string | null>(initialEndCursor);

  // TODO: Add a `pending` boolean state value to track when the data is loading

  const getNextFaqs = async () => {
    if (!productId) {
      return;
    }

    // TODO: Set `pending` to `true` before we begin the fetch

    try {
      const nextFaqData = await getNextProductFaqs({ productId, locale, limit, after: endCursor });

      setEndCursor(nextFaqData.endCursor);
      setFaqs((prevFaqs) => [...prevFaqs, ...nextFaqData.faqs]);
    } catch (err) {
      // Handle error
    }

    // TODO: Set `pending` to `false` after the fetch is complete
  };

  return (
    <>
      {faqs.length > 0 && (
        <FaqsList faqs={faqs} />
      )}

      {(endCursor !== null) && (
        <div className="mx-auto md:w-2/3 lg:w-1/3 text-center py-4">
          {/* TODO: Use the `pending` state value with the `Button` component's built-in `loading` prop */}
          <Button
            onClick={getNextFaqs}
            variant="secondary"
          >
            {t('loadMore')}
          </Button>
        </div>
      )}
    </>
  );
}
