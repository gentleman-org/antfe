// 通用选择项保持纯数据，避免仅为类型依赖加载一个视觉组件。
export type ChoiceOption = { value: string; label: string; disabled?: boolean };
