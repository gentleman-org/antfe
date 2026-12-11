'use client';
import { useState, type ReactNode } from 'react';
import { CheckboxGroup } from '~/components/baseui/checkbox-group';
import { Button, ButtonLink } from '~/components/baseui/button';
import { Checkbox } from '~/components/baseui/checkbox';
import { Input } from '~/components/baseui/input';
import { Textarea } from '~/components/baseui/textarea';
import { Switch } from '~/components/baseui/switch';
import { Toggle } from '~/components/baseui/toggle';
import { ToggleGroup, ToggleGroupItem } from '~/components/baseui/toggle-group';
import { RadioGroup, RadioGroupItem } from '~/components/baseui/radio-group';
import { Slider } from '~/components/baseui/slider';
import { Field, FieldLabel, FieldDescription, FieldError } from '~/components/baseui/field';
import { Fieldset, FieldsetLegend } from '~/components/baseui/fieldset';
import { Form } from '~/components/baseui/form';
import { NumberInput } from '~/components/baseui/number-field';
import { OTPField } from '~/components/baseui/otp-field';
import { Autocomplete } from '~/components/baseui/autocomplete';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '~/components/baseui/select';
import { Combobox } from '~/components/baseui/combobox';
import { PasswordField } from '~/components/patterns/fields';
import { BoldIcon, ItalicIcon, UnderlineIcon, ArrowUpRightIcon, PlusIcon } from 'lucide-react';
import type { ComponentId } from './catalog';
import { ControlSizes } from './control-sizes';

// 每次切换条目重新挂载示例，状态完全局部化，不触发业务写请求。
function useFormExampleState() {
  const [enabled, setEnabled] = useState<boolean>(true);
  const [text, setText] = useState<string>('');
  const [choices, setChoices] = useState<string[]>(['design']);
  const [range, setRange] = useState<number[]>([24, 72]);
  const [submitted, setSubmitted] = useState<string>('');
  const options = [
    { value: 'design', label: '设计' },
    { value: 'engineering', label: '开发' },
    { value: 'research', label: '研究' },
  ];
  return { enabled, setEnabled, text, setText, choices, setChoices, range, setRange, submitted, setSubmitted, options };
}
function FormExampleButton(): ReactNode {
  return (
    <div>
      <section className="design-button-section">
        <div className="design-demo-section-heading">
          <strong>{'主要操作'}</strong>
          <span>{'清晰的操作层级'}</span>
        </div>
        <div className="design-button-grid">
          <Button>
            {'创建项目'}
            <ArrowUpRightIcon />
          </Button>
          <Button variant="outline">{'查看详情'}</Button>
          <Button disabled>{'不可用'}</Button>
          <Button icon aria-label={'添加'}>
            <PlusIcon />
          </Button>
          <ButtonLink variant="link" render={<a href="#input" />}>
            {'打开输入组件'}
          </ButtonLink>
        </div>
      </section>
      <section className="design-button-section">
        <div className="design-demo-section-heading">
          <strong>{'按钮变体'}</strong>
          <span>8 {'种风格'}</span>
        </div>
        <div className="design-button-variants">
          {(['default', 'secondary', 'outline', 'ghost', 'flat', 'bordered', 'destructive', 'mono'] as const).map((variant) => (
            <div key={variant}>
              <Button variant={variant}>{'按钮'}</Button>
              <span>{variant}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="design-button-section">
        <div className="design-demo-section-heading">
          <strong>{'尺寸对照'}</strong>
          <span>28 / 34 / 40px</span>
        </div>
        <ControlSizes />
      </section>
    </div>
  );
}
function FormExampleSwitch(): ReactNode {
  const { enabled, setEnabled } = useFormExampleState();
  return (
    <div className="grid gap-6">
      <label className="design-choice">
        <span>{'智能通知'}</span>
        <Switch checked={enabled} onCheckedChange={setEnabled} />
      </label>
      <label className="design-choice">
        <span>{'自动同步'}</span>
        <Switch defaultChecked size="small" />
      </label>
      <label className="design-choice text-muted-foreground">
        <span>{'已禁用'}</span>
        <Switch disabled />
      </label>
    </div>
  );
}
function FormExampleCheckbox(): ReactNode {
  const { enabled, setEnabled } = useFormExampleState();
  return (
    <div className="grid gap-5">
      <label className="flex items-center gap-3">
        <Checkbox checked={enabled} onCheckedChange={setEnabled} />
        {'接收更新'}
      </label>
      <label className="flex items-center gap-3">
        <Checkbox indeterminate />
        {'部分选择'}
      </label>
      <label className="flex items-center gap-3">
        <Checkbox disabled />
        {'已禁用'}
      </label>
    </div>
  );
}
function FormExampleCheckboxGroup(): ReactNode {
  const { choices, setChoices, options } = useFormExampleState();
  return (
    <CheckboxGroup value={choices} onValueChange={setChoices} className="grid gap-4" aria-label={'工作领域'}>
      {options.map((option) => (
        <label key={option.value} className="flex items-center gap-3">
          <Checkbox value={option.value} />
          {option.label}
        </label>
      ))}
      <output className="text-muted-foreground text-xs">{choices.join(' · ') || '—'}</output>
    </CheckboxGroup>
  );
}
function FormExampleRadioGroup(): ReactNode {
  const { text, setText, options } = useFormExampleState();
  return (
    <RadioGroup value={text || 'design'} onValueChange={setText} aria-label={'主要领域'}>
      {options.map((option) => (
        <label key={option.value} className="flex items-center gap-3">
          <RadioGroupItem value={option.value} />
          {option.label}
        </label>
      ))}
    </RadioGroup>
  );
}
function FormExampleToggle(): ReactNode {
  return (
    <Toggle aria-label={'粗体'}>
      <BoldIcon />
    </Toggle>
  );
}
function FormExampleToggleGroup(): ReactNode {
  const [formats, setFormats] = useState<string[]>([]);
  return (
    <ToggleGroup multiple value={formats} onValueChange={setFormats} aria-label={'文字格式'}>
      <ToggleGroupItem value="bold" aria-label={'粗体'}>
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label={'斜体'}>
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label={'下划线'}>
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
function FormExampleSlider(): ReactNode {
  const { range, setRange } = useFormExampleState();
  return (
    <div className="grid gap-6">
      <Slider aria-label={'范围'} value={range} onValueChange={setRange} min={0} max={100} step={1} />
      <output className="text-muted-foreground text-center text-sm tabular-nums">{range.join(' — ')}</output>
      <Slider aria-label={'已禁用'} value={[40]} disabled />
    </div>
  );
}
function FormExampleNumberField(): ReactNode {
  return <NumberInput label={'数量'} min={0} max={20} defaultValue={3} step={1} />;
}
function FormExampleOtpField(): ReactNode {
  const { text, setText } = useFormExampleState();
  return (
    <div className="grid justify-items-center gap-5">
      <OTPField label={'验证码'} length={6} value={text} onValueChange={setText} validationType="numeric" />
      <output className="text-muted-foreground text-sm">{text.length}/6</output>
    </div>
  );
}
function FormExampleAutocomplete(): ReactNode {
  return <Autocomplete items={['Amsterdam', 'Berlin', 'Copenhagen', 'Hangzhou', 'Shanghai', 'Tokyo']} label="搜索城市" emptyLabel="没有匹配的城市" />;
}
function FormExampleCombobox(): ReactNode {
  const { text, setText, options } = useFormExampleState();
  return (
    <Combobox options={options} value={text} onValueChange={setText} label={'选择领域'} placeholder={'选择领域'} searchLabel={'搜索领域'} emptyLabel={'无结果'} disabled={false} />
  );
}
function FormExampleSelect(): ReactNode {
  const { text, setText, options } = useFormExampleState();
  return (
    <Select
      value={text || 'design'}
      onValueChange={(value) => {
        if (value !== null) setText(value);
      }}
      items={options}>
      <SelectTrigger className="min-w-52" aria-label={'选择领域'}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
function FormExampleInput(): ReactNode {
  return (
    <div className="grid gap-4">
      <Input aria-label={'项目名称'} placeholder={'项目名称'} />
      <PasswordField aria-label={'密码'} showLabel={'显示密码'} hideLabel={'隐藏密码'} defaultValue="antfe-design" />
      <Input disabled placeholder={'已禁用'} />
      <Textarea aria-label={'备注'} placeholder={'备注'} />
    </div>
  );
}
function FormExampleFieldset(): ReactNode {
  return (
    <Fieldset>
      <FieldsetLegend>{'工作空间'}</FieldsetLegend>
      <Field>
        <FieldLabel>{'名称'}</FieldLabel>
        <Input defaultValue="Studio" />
      </Field>
      <Field>
        <FieldLabel>{'网址'}</FieldLabel>
        <Input placeholder="https://" />
      </Field>
    </Fieldset>
  );
}
function FormExampleDefault(): ReactNode {
  const { submitted, setSubmitted } = useFormExampleState();
  return (
    <Form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted('已保存');
      }}
      className="grid gap-5">
      <Field name="email">
        <FieldLabel>{'邮箱'}</FieldLabel>
        <Input name="email" type="email" required placeholder="you@example.com" />
        <FieldDescription>{'接收项目邀请'}</FieldDescription>
        <FieldError>{'请输入有效邮箱'}</FieldError>
      </Field>
      <Button type="submit">{'保存'}</Button>
      <output role="status" className="text-primary text-sm">
        {submitted}
      </output>
    </Form>
  );
}
const FORM_EXAMPLES: Partial<Record<ComponentId, () => ReactNode>> = {
  button: FormExampleButton,
  switch: FormExampleSwitch,
  checkbox: FormExampleCheckbox,
  'checkbox-group': FormExampleCheckboxGroup,
  'radio-group': FormExampleRadioGroup,
  toggle: FormExampleToggle,
  'toggle-group': FormExampleToggleGroup,
  slider: FormExampleSlider,
  'number-field': FormExampleNumberField,
  'otp-field': FormExampleOtpField,
  autocomplete: FormExampleAutocomplete,
  combobox: FormExampleCombobox,
  select: FormExampleSelect,
  input: FormExampleInput,
  fieldset: FormExampleFieldset,
};

export function FormExample({ id }: { id: ComponentId }): ReactNode {
  const Component = FORM_EXAMPLES[id] ?? FormExampleDefault;
  return <Component />;
}
