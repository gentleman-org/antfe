'use client';

import { useParams } from 'next/navigation';
import { NativeSelect } from '~/components/baseui/native-select';
import { useTransition } from 'react';
import { usePathname, useRouter } from '~/lib/i18n/navigation';
import type { Locale } from '~/lib/i18n/routing';

type Props = { defaultValue: string; label: string; options: Array<{ value: string; label: string }> };

export default function LocaleSwitcherSelect({ defaultValue, label, options }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const pathname = usePathname();
  const params = useParams();
  return (
    <NativeSelect
      aria-label={label}
      value={defaultValue}
      disabled={pending}
      className="ant-locale"
      size="default"
      onChange={(event) => {
        const locale = event.currentTarget.value as Locale;
        startTransition(() => {
          // @ts-expect-error -- pathname and params describe the same current route.
          router.replace({ pathname, params }, { locale });
        });
      }}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </NativeSelect>
  );
}
