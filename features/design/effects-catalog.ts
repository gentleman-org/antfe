// 名称与实现一一对应，示例不承担可复用效果的实现职责。
export const EFFECT_CATALOG = [
  { id: 'gradient-button', name: 'Gradient Button' },
  { id: 'elastic-slider', name: 'Elastic Slider' },
  { id: 'action-morph', name: 'Action Morph' },
  { id: 'confirm-morph', name: 'Confirm Morph' },
  { id: 'rolling-number', name: 'Rolling Number' },
  { id: 'reorder', name: 'Reorder' },
  { id: 'magnetic-metallic', name: 'Magnetic / Metallic' },
  { id: 'icon-swap', name: 'Icon Swap' },
  { id: 'animated-button-group', name: 'Animated Button Group' },
  { id: 'hold-to-confirm', name: 'Hold to Confirm' },
  { id: 'swipe-actions', name: 'Swipe Actions' },
] as const;
export type EffectId = (typeof EFFECT_CATALOG)[number]['id'];
