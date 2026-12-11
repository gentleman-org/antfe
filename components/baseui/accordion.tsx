'use client';

import type { ComponentProps, ReactNode } from 'react';
import { Accordion as Primitive } from '@base-ui/react/accordion';
import { ChevronDownIcon } from 'lucide-react';
import { mergeClassName } from '~/lib/ui/class-name';

export const Accordion = Primitive.Root;
export function AccordionItem({ className, ...props }: ComponentProps<typeof Primitive.Item>): ReactNode {
  return <Primitive.Item data-slot="accordion-item" className={mergeClassName('border-border border-b last:border-0', className)} {...props} />;
}
export function AccordionTrigger({ className, children, ...props }: ComponentProps<typeof Primitive.Trigger>): ReactNode {
  return (
    <Primitive.Header>
      <Primitive.Trigger data-slot="accordion-trigger" className={mergeClassName('ui-accordion-trigger', className)} {...props}>
        {children}
        <ChevronDownIcon className="size-4 transition-transform in-data-open:rotate-180" />
      </Primitive.Trigger>
    </Primitive.Header>
  );
}
export function AccordionContent({ className, children, ...props }: ComponentProps<typeof Primitive.Panel>): ReactNode {
  return (
    <Primitive.Panel data-slot="accordion-content" className={mergeClassName('ui-collapse', className)} {...props}>
      <div className="text-muted-foreground pb-4 text-sm">{children}</div>
    </Primitive.Panel>
  );
}
