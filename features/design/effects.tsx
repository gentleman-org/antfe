'use client';

import type { ReactNode } from 'react';
import { EFFECT_CATALOG } from './effects-catalog';
import { EFFECT_EXAMPLES } from './effects-examples';

// 页面只负责示例编排，可复用交互和视觉实现全部位于components/effects。
export default function EffectsShowcase(): ReactNode {
  return (
    <div className="design-lab-grid" data-design-section="effects">
      {EFFECT_CATALOG.map((effect) => {
        const Example = EFFECT_EXAMPLES[effect.id];
        return (
          <section key={effect.id} data-motion-example={effect.id}>
            <h2>{effect.name}</h2>
            <div className="design-lab-stage">
              <Example />
            </div>
          </section>
        );
      })}
    </div>
  );
}
