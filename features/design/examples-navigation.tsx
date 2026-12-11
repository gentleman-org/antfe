'use client';

import { useState, type ReactNode } from 'react';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from '~/components/baseui/dropdown-menu';
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuSeparator } from '~/components/baseui/context-menu';
import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem, MenubarSeparator } from '~/components/baseui/menubar';
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from '~/components/baseui/navigation-menu';
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from '~/components/baseui/toolbar';
import { Button } from '~/components/baseui/button';
import { BoldIcon, ItalicIcon, AlignLeftIcon, AlignCenterIcon, ChevronDownIcon } from 'lucide-react';
import { notify } from '~/lib/ui/notifications';
import type { ComponentId } from './catalog';

function useNavigationExampleState() {
  const [bookmarked, setBookmarked] = useState<boolean>(true);
  const action = (): void => {
    notify.success('已完成');
  };

  return { bookmarked, setBookmarked, action };
}
function NavigationExampleMenu(): ReactNode {
  const { bookmarked, setBookmarked, action } = useNavigationExampleState();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        {'操作'}
        <ChevronDownIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={action}>{'新建项目'}</DropdownMenuItem>
        <DropdownMenuItem onClick={action}>{'复制链接'}</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>{'移动到'}</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem onClick={action}>Studio</DropdownMenuItem>
            <DropdownMenuItem onClick={action}>Personal</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={bookmarked} onCheckedChange={setBookmarked}>
          {'收藏'}
        </DropdownMenuCheckboxItem>
        <DropdownMenuItem disabled>{'暂不可用'}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
function NavigationExampleContextMenu(): ReactNode {
  const { action } = useNavigationExampleState();
  return (
    <div className="grid gap-3">
      <ContextMenu>
        <ContextMenuTrigger className="text-muted-foreground grid h-40 w-full place-items-center rounded-xl border border-dashed text-sm">{'右键或长按此处'}</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onClick={action}>{'打开'}</ContextMenuItem>
          <ContextMenuItem onClick={action}>{'复制'}</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem variant="destructive" onClick={action}>
            {'删除'}
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      {/* Context Menu 是额外入口；键盘与读屏用户可使用同等的可见操作菜单。 */}
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" className="justify-self-start" />}>{'操作'}</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={action}>{'打开'}</DropdownMenuItem>
          <DropdownMenuItem onClick={action}>{'复制'}</DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onClick={action}>
            {'删除'}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
function NavigationExampleMenubar(): ReactNode {
  const { action } = useNavigationExampleState();
  return (
    <Menubar>
      {['文件', '编辑', '视图'].map((label) => (
        <MenubarMenu key={label}>
          <MenubarTrigger>{label}</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={action}>{'新建'}</MenubarItem>
            <MenubarItem onClick={action}>{'打开'}</MenubarItem>
            <MenubarSeparator />
            <MenubarItem onClick={action}>{'设置'}</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      ))}
    </Menubar>
  );
}
function NavigationExampleNavigationMenu(): ReactNode {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>{'产品'}</NavigationMenuTrigger>
          <NavigationMenuContent className="grid gap-1">
            <NavigationMenuLink href="#button" className="ui-menu-item">
              {'基础组件'}
            </NavigationMenuLink>
            <NavigationMenuLink href="#effects" className="ui-menu-item">
              {'交互动效'}
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>{'资源'}</NavigationMenuTrigger>
          <NavigationMenuContent className="grid gap-1">
            <NavigationMenuLink href="#form" className="ui-menu-item">
              {'表单'}
            </NavigationMenuLink>
            <NavigationMenuLink href="#utils" className="ui-menu-item">
              {'组合工具'}
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
function NavigationExampleDefault(): ReactNode {
  const [bold, setBold] = useState<boolean>(false);
  const [italic, setItalic] = useState<boolean>(false);
  const [alignment, setAlignment] = useState<'start' | 'center'>('start');
  return (
    <Toolbar aria-label={'编辑工具栏'}>
      <ToolbarGroup>
        <ToolbarButton aria-label={'粗体'} aria-pressed={bold} onClick={() => setBold(!bold)}>
          <BoldIcon className="size-4" />
        </ToolbarButton>
        <ToolbarButton aria-label={'斜体'} aria-pressed={italic} onClick={() => setItalic(!italic)}>
          <ItalicIcon className="size-4" />
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarButton aria-label={'左对齐'} aria-pressed={alignment === 'start'} onClick={() => setAlignment('start')}>
          <AlignLeftIcon className="size-4" />
        </ToolbarButton>
        <ToolbarButton aria-label={'居中'} aria-pressed={alignment === 'center'} onClick={() => setAlignment('center')}>
          <AlignCenterIcon className="size-4" />
        </ToolbarButton>
      </ToolbarGroup>
    </Toolbar>
  );
}
export function NavigationExample({ id }: { id: ComponentId }): ReactNode {
  switch (id) {
    case 'menu':
      return <NavigationExampleMenu />;
    case 'context-menu':
      return <NavigationExampleContextMenu />;
    case 'menubar':
      return <NavigationExampleMenubar />;
    case 'navigation-menu':
      return <NavigationExampleNavigationMenu />;
    default:
      return <NavigationExampleDefault />;
  }
}
