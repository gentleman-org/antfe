// 金额解析只返回整数最小货币单位；空值/非法值不会被悄悄转成0。
export function parseMinorUnits(text: string, locale: string, fractionDigits: number): number | null {
  if (!Number.isInteger(fractionDigits) || fractionDigits < 0 || fractionDigits > 6) throw new RangeError('fractionDigits必须为0到6的整数');
  const trimmed: string = text.trim();
  if (!trimmed) return null;
  const parts: Intl.NumberFormatPart[] = new Intl.NumberFormat(locale, { maximumFractionDigits: 6 }).formatToParts(12345.6);
  const group: string = parts.find((part) => part.type === 'group')?.value ?? ',';
  const decimal: string = parts.find((part) => part.type === 'decimal')?.value ?? '.';
  const escapedGroup: string = group.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const escapedDecimal: string = decimal.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const syntax: RegExp = new RegExp(`^-?(?:\\d+|\\d{1,3}(?:${escapedGroup}\\d{3})+)(?:${escapedDecimal}\\d{0,${fractionDigits}})?$`);
  if (!syntax.test(trimmed)) return null;
  const normalized: string = trimmed.split(group).join('').replace(decimal, '.');
  const [integer, fraction] = normalized.replace('-', '').split('.');
  const digits: string = `${integer}${(fraction ?? '').padEnd(fractionDigits, '0')}`;
  const value: number = Number(digits) * (normalized.startsWith('-') ? -1 : 1);
  return Number.isSafeInteger(value) ? value : null;
}
