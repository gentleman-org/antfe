'use client';

import { useState, type ReactNode } from 'react';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { CSPProvider } from '@base-ui/react/csp-provider';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { Button } from '~/components/baseui/button';
import { Input } from '~/components/baseui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '~/components/baseui/tabs';
import { Field, FieldLabel } from '~/components/baseui/field';

function RenderExample(props: useRender.ComponentProps<'button'>): ReactNode {
  const { render, ref, ...external } = props;
  return useRender({
    defaultTagName: 'button',
    render,
    ref,
    props: mergeProps<'button'>({ className: 'ui-button h-10 border-border bg-card px-4 text-sm' }, external),
  });
}

export function UtilsExample(): ReactNode {
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('ltr');
  const [events, setEvents] = useState<number>(0);
  return (
    <div className="design-utility-list">
      <section data-utility="direction-provider">
        <h2>Direction Provider</h2>
        <Button variant="outline" size="small" onClick={() => setDirection(direction === 'ltr' ? 'rtl' : 'ltr')}>
          {direction.toUpperCase()}
        </Button>
        <DirectionProvider direction={direction}>
          <div dir={direction}>
            <Tabs defaultValue="one">
              <TabsList>
                <TabsTrigger value="one">One</TabsTrigger>
                <TabsTrigger value="two">Two</TabsTrigger>
                <TabsTrigger value="three">Three</TabsTrigger>
              </TabsList>
              <TabsContent value="one">01</TabsContent>
              <TabsContent value="two">02</TabsContent>
              <TabsContent value="three">03</TabsContent>
            </Tabs>
          </div>
        </DirectionProvider>
      </section>
      <section data-utility="merge-props">
        <h2>mergeProps</h2>
        <Button {...mergeProps<'button'>({ onClick: () => setEvents((value) => value + 1) }, { onClick: () => setEvents((value) => value + 1) })}>{'合并事件'}</Button>
        <output aria-live="polite">{events}</output>
      </section>
      <section data-utility="use-render">
        <h2>useRender</h2>
        <RenderExample render={<a href="#button" />}>{'以链接呈现'}</RenderExample>
      </section>
      <section data-utility="csp-provider">
        <h2>CSP Provider</h2>
        <CSPProvider disableStyleElements>
          <Field>
            <FieldLabel>项目名称</FieldLabel>
            <Input placeholder="AntFE" />
          </Field>
        </CSPProvider>
      </section>
    </div>
  );
}
