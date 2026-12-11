// 目录汇集 Base UI 控件与项目已有的组件和组合。
export const BASE_COMPONENTS = [
  {
    id: 'accordion',
    name: 'Accordion',
    category: 'content',
  },
  {
    id: 'alert-dialog',
    name: 'Alert Dialog',
    category: 'overlays',
  },
  {
    id: 'autocomplete',
    name: 'Autocomplete',
    category: 'forms',
  },
  {
    id: 'avatar',
    name: 'Avatar',
    category: 'feedback',
  },
  {
    id: 'badge',
    name: 'Badge',
    category: 'feedback',
    docsUrl: undefined,
  },
  {
    id: 'button',
    name: 'Button',
    category: 'forms',
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'forms',
  },
  {
    id: 'checkbox-group',
    name: 'Checkbox Group',
    category: 'forms',
  },
  {
    id: 'collapsible',
    name: 'Collapsible',
    category: 'content',
  },
  {
    id: 'combobox',
    name: 'Combobox',
    category: 'forms',
  },
  {
    id: 'context-menu',
    name: 'Context Menu',
    category: 'navigation',
  },
  {
    id: 'data-table',
    name: 'Data Table',
    category: 'content',
    docsUrl: undefined,
  },
  {
    id: 'dialog',
    name: 'Dialog',
    category: 'overlays',
  },
  {
    id: 'drawer',
    name: 'Drawer',
    category: 'overlays',
  },
  {
    id: 'empty',
    name: 'Empty',
    category: 'feedback',
    docsUrl: undefined,
  },
  {
    id: 'field',
    name: 'Field',
    category: 'forms',
  },
  {
    id: 'fieldset',
    name: 'Fieldset',
    category: 'forms',
  },
  {
    id: 'form',
    name: 'Form',
    category: 'forms',
  },
  {
    id: 'input',
    name: 'Input',
    category: 'forms',
  },
  {
    id: 'menu',
    name: 'Menu',
    category: 'navigation',
  },
  {
    id: 'menubar',
    name: 'Menubar',
    category: 'navigation',
  },
  {
    id: 'meter',
    name: 'Meter',
    category: 'feedback',
  },
  {
    id: 'navigation-menu',
    name: 'Navigation Menu',
    category: 'navigation',
  },
  {
    id: 'number-field',
    name: 'Number Field',
    category: 'forms',
  },
  {
    id: 'otp-field',
    name: 'OTP Field',
    category: 'forms',
  },
  {
    id: 'popover',
    name: 'Popover',
    category: 'overlays',
  },
  {
    id: 'preview-card',
    name: 'Preview Card',
    category: 'overlays',
  },
  {
    id: 'progress',
    name: 'Progress',
    category: 'feedback',
  },
  {
    id: 'radio-group',
    name: 'Radio Group',
    category: 'forms',
  },
  {
    id: 'scroll-area',
    name: 'Scroll Area',
    category: 'layout',
  },
  {
    id: 'select',
    name: 'Select',
    category: 'forms',
  },
  {
    id: 'separator',
    name: 'Separator',
    category: 'layout',
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    category: 'feedback',
    docsUrl: undefined,
  },
  {
    id: 'slider',
    name: 'Slider',
    category: 'forms',
  },
  {
    id: 'switch',
    name: 'Switch',
    category: 'forms',
  },
  {
    id: 'table',
    name: 'Table',
    category: 'content',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/table',
  },
  {
    id: 'tabs',
    name: 'Tabs',
    category: 'content',
  },
  {
    id: 'toast',
    name: 'Toast',
    category: 'feedback',
  },
  {
    id: 'toggle',
    name: 'Toggle',
    category: 'forms',
  },
  {
    id: 'toggle-group',
    name: 'Toggle Group',
    category: 'forms',
  },
  {
    id: 'toolbar',
    name: 'Toolbar',
    category: 'navigation',
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    category: 'overlays',
  },
] as const;
export type ComponentId = (typeof BASE_COMPONENTS)[number]['id'];
export const BASE_UTILS = ['csp-provider', 'direction-provider', 'merge-props', 'use-render'] as const;
