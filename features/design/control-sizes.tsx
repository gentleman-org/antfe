'use client';

import type { ReactNode } from 'react';
import { PlusIcon } from 'lucide-react';
import { Button } from '~/components/baseui/button';
import { Input } from '~/components/baseui/input';
import { NativeSelect } from '~/components/baseui/native-select';
import { ControlSizeProvider } from '~/lib/ui/control-size';

// 实际组件并排展示同档尺寸，避免仅显示规格文字而无法比较。
export function ControlSizes(): ReactNode {
  return (
    <div className="design-control-sizes" aria-label={'控件尺寸对照'}>
      {(['small', 'default', 'large'] as const).map((size) => (
        <ControlSizeProvider key={size} value={size}>
          <div className="design-control-size-row" data-size-row={size}>
            <div className="flex items-center justify-center gap-2">
              <Button>{'创建'}</Button>
              <Button icon variant="outline" aria-label={`${size} ${'添加'}`}>
                <PlusIcon />
              </Button>
            </div>
            <Input aria-label={`${size} ${'项目名称'}`} placeholder={'项目名称'} />
            <NativeSelect aria-label={`${size} ${'领域'}`}>
              <option>{'设计'}</option>
              <option>{'开发'}</option>
            </NativeSelect>
            <span>
              {size}
              <strong>{size === 'small' ? '28px' : size === 'large' ? '40px' : '34px'}</strong>
            </span>
          </div>
        </ControlSizeProvider>
      ))}
    </div>
  );
}
