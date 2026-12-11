'use client';

import type { ReactNode } from 'react';
import { Field, FieldDescription, FieldLabel } from '~/components/baseui/field';

type FormFieldProps = {
  id: string;
  label: ReactNode;
  children: ReactNode;
  description?: ReactNode;
  className?: string;
};

// 只组合既有 Field 体系，不接管受控值、验证规则或提交行为。
export function FormField({ id, label, children, description, className }: FormFieldProps): ReactNode {
  return (
    <Field className={className}>
      <FieldLabel htmlFor={id} className="leading-5">
        {label}
      </FieldLabel>
      {children}
      {description && <FieldDescription>{description}</FieldDescription>}
    </Field>
  );
}
