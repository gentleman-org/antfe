import { useLocale } from 'next-intl';
import { Link } from '~/lib/i18n/navigation';

export default function Footer() {
  const zh = useLocale() === 'zh-CN';
  return (
    <footer className="ant-footer">
      <div className="ant-shell flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="ant-brand">
          AntFE
        </Link>
        <div className="flex gap-5 text-sm">
          <Link href="/design">{zh ? '组件库' : 'Design'}</Link>
          <a href="https://github.com/gentleman-org/antfe" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
