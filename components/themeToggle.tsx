'use client';

import { Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { Button } from '~/components/baseui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from '~/components/baseui/dropdown-menu';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const t = useTranslations('theme');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" icon aria-label={t('toggleTheme')} />}>
        <Moon className="hidden size-4 dark:block" />
        <Sun className="size-4 dark:hidden" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={theme ?? 'system'} onValueChange={setTheme}>
          {(['light', 'dark', 'system'] as const).map((option) => (
            <DropdownMenuRadioItem key={option} value={option} closeOnClick>
              {t(option)}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
