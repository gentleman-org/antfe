'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BookOpenIcon, MenuIcon, SlidersHorizontalIcon } from 'lucide-react';
import dynamic from 'next/dynamic';
import { Button } from '~/components/baseui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '~/components/baseui/sheet';
import { NativeSelect } from '~/components/baseui/native-select';
import { ControlSizeProvider, type ControlSize } from '~/lib/ui/control-size';
import { MotionPolicy, type MotionPreference } from '~/lib/ui/motion-policy';
import { UIPortalContext } from '~/lib/ui/portal';
import { BASE_COMPONENTS } from './catalog';
import { Catalog, sections, type SectionId } from './catalog-navigation';
import { COMPONENT_DETAILS } from './details';
import { Preview } from './preview';
import { ProfileExamples } from './profile-examples';
import { UtilsExample } from './examples-utils';
import { DesignTokens } from './tokens';
import { HeroArt } from '~/components/home/heroArt';

const Effects = dynamic(() => import('./effects'));
const Extensions = dynamic(() => import('./extensions'));

function resolveSection(hash: string): SectionId {
  const id: string = hash.slice(1);
  return BASE_COMPONENTS.find((item) => item.id === id)?.id ?? sections.find((item) => item.id === id)?.id ?? 'button';
}

export function DesignShowcase({ zh }: { zh: boolean }): ReactNode {
  const [active, setActive] = useState<SectionId>('button');
  const [query, setQuery] = useState<string>('');
  const [catalogOpen, setCatalogOpen] = useState<boolean>(false);
  const [size, setSize] = useState<ControlSize>('default');
  const [motion, setMotion] = useState<MotionPreference>('system');
  const portal = useRef<HTMLDivElement>(null);
  const workspace = useRef<HTMLElement>(null);
  const selected = BASE_COMPONENTS.find((item) => item.id === active);
  const docsUrl: string | undefined = selected && ('docsUrl' in selected ? selected.docsUrl : `https://base-ui.com/react/components/${selected.id}`);
  const page = sections.find((section) => section.id === active);
  const title = selected?.name ?? (zh ? page?.zh : page?.en) ?? '';

  useEffect(() => {
    function sync(): void {
      setActive(resolveSection(window.location.hash));
    }
    sync();
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  function choose(id: SectionId): void {
    setCatalogOpen(false);
    if (id === active) return;
    setActive(id);
    window.history.pushState(null, '', `#${id}`);
    if (workspace.current && workspace.current.getBoundingClientRect().top < 64) {
      workspace.current.scrollIntoView({ block: 'start' });
    }
  }

  const catalogProps = { zh, active, query, onSearch: setQuery, onChoose: choose };

  return (
    <div className="design-system" data-motion={motion}>
      <MotionPolicy preference={motion}>
        <UIPortalContext value={portal}>
          <div className="design-shell">
            <header className="design-masthead">
              <HeroArt />
              <h1>{zh ? '组件库' : 'Component library'}</h1>
              <p>{zh ? 'AntFE 设计系统' : 'AntFE design system'}</p>
            </header>
            <div className="design-grid">
              <aside className="design-aside">
                <Catalog {...catalogProps} />
              </aside>
              <section ref={workspace} className="design-workspace" aria-labelledby="design-workspace-title">
                <div className="design-workspace-header">
                  <div className="design-workspace-title">
                    <div className="design-mobile-catalog">
                      <Sheet open={catalogOpen} onOpenChange={setCatalogOpen}>
                        <SheetTrigger render={<Button variant="outline" size="small" icon aria-label={zh ? '打开组件目录' : 'Open component catalog'} />}>
                          <MenuIcon />
                        </SheetTrigger>
                        <SheetContent side="left" className="design-catalog-sheet">
                          <SheetTitle className="design-sheet-title">{zh ? '组件目录' : 'Component catalog'}</SheetTitle>
                          <Catalog {...catalogProps} />
                        </SheetContent>
                      </Sheet>
                    </div>
                    <div>
                      <h2 id="design-workspace-title">{title}</h2>
                      {selected && <p>{COMPONENT_DETAILS[selected.id][zh ? 1 : 2]}</p>}
                    </div>
                  </div>
                  {docsUrl && (
                    <a className="design-doc-link" href={docsUrl} target="_blank" rel="noreferrer">
                      <BookOpenIcon aria-hidden="true" /> {zh ? '文档' : 'Docs'}
                    </a>
                  )}
                </div>
                <div className="design-settings">
                  <SlidersHorizontalIcon aria-hidden="true" />
                  <div>
                    <label htmlFor="design-control-size">{zh ? '尺寸' : 'Size'}</label>
                    <NativeSelect id="design-control-size" size="small" value={size} onChange={(event) => setSize(event.target.value as ControlSize)}>
                      <option value="small">{zh ? '小' : 'Small'}</option>
                      <option value="default">{zh ? '默认' : 'Default'}</option>
                      <option value="large">{zh ? '大' : 'Large'}</option>
                    </NativeSelect>
                  </div>
                  <div>
                    <label htmlFor="design-motion">{zh ? '动效' : 'Motion'}</label>
                    <NativeSelect id="design-motion" size="small" value={motion} onChange={(event) => setMotion(event.target.value as MotionPreference)}>
                      <option value="system">{zh ? '跟随系统' : 'System'}</option>
                      <option value="reduced">{zh ? '减少' : 'Reduced'}</option>
                      <option value="none">{zh ? '关闭' : 'Off'}</option>
                    </NativeSelect>
                  </div>
                </div>
                <ControlSizeProvider value={size}>
                  {selected && <Preview key={selected.id} selected={selected} size={size} zh={zh} />}
                  {active === 'tokens' && <DesignTokens zh={zh} />}
                  {active === 'effects' && <Effects />}
                  {active === 'extensions' && <Extensions zh={zh} />}
                  {active === 'utils' && <UtilsExample />}
                  {active === 'profiles' && <ProfileExamples zh={zh} />}
                </ControlSizeProvider>
              </section>
            </div>
          </div>
          <div ref={portal} data-design-portal="" />
        </UIPortalContext>
      </MotionPolicy>
    </div>
  );
}
