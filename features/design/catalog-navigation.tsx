'use client';

import { ArrowUpRightIcon, ComponentIcon, Layers3Icon, SearchIcon, UserRoundIcon, SparklesIcon, SwatchBookIcon, WrenchIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Input } from '~/components/baseui/input';
import { BASE_COMPONENTS, type ComponentId } from './catalog';
import { CATALOG_ICONS } from './catalog-icons';
import { COMPONENT_DETAILS } from './details';

export const sections = [
  { id: 'tokens', zh: '主题色板', en: 'Theme tokens', Icon: SwatchBookIcon },
  { id: 'extensions', zh: '组合组件', en: 'Patterns', Icon: Layers3Icon },
  { id: 'effects', zh: '交互动效', en: 'Effects', Icon: SparklesIcon },
  { id: 'utils', zh: '组合工具', en: 'Utilities', Icon: WrenchIcon },
  { id: 'profiles', zh: '主页模板', en: 'Profile templates', Icon: UserRoundIcon },
] as const;
const groups = {
  forms: ['输入与选择', 'Forms'],
  content: ['内容与切换', 'Content'],
  overlays: ['浮层', 'Overlays'],
  navigation: ['导航与命令', 'Navigation'],
  feedback: ['反馈', 'Feedback'],
  layout: ['布局', 'Layout'],
} as const;

export type SectionId = ComponentId | (typeof sections)[number]['id'];
type CatalogProps = { zh: boolean; active: SectionId; query: string; onSearch: (query: string) => void; onChoose: (id: SectionId) => void };

export function Catalog({ zh, active, query, onSearch, onChoose }: CatalogProps): ReactNode {
  const keyword: string = query.trim().toLowerCase();
  const components = BASE_COMPONENTS.filter(({ id, name }) => `${id} ${name} ${COMPONENT_DETAILS[id][0]}`.toLowerCase().includes(keyword));
  const extras = sections.map((section) => ({ ...section, name: zh ? section.zh : section.en })).filter(({ id, name }) => `${id} ${name}`.toLowerCase().includes(keyword));

  return (
    <nav aria-label={zh ? '组件目录' : 'Component catalog'} className="design-catalog">
      <label className="design-search">
        <SearchIcon aria-hidden="true" />
        <Input
          type="search"
          className="design-search-input"
          placeholder={zh ? '搜索组件' : 'Search components'}
          aria-label={zh ? '搜索组件' : 'Search components'}
          value={query}
          onChange={(event) => onSearch(event.target.value)}
        />
      </label>
      <div className="design-catalog-scroll">
        {extras.length > 0 && (
          <ul className="design-catalog-featured">
            {extras.map(({ id, name, Icon }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    onChoose(id);
                  }}>
                  <Icon aria-hidden="true" />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        )}
        {Object.entries(groups).map(([group, name]) => {
          const items = components.filter((item) => item.category === group);
          if (items.length === 0) return null;
          return (
            <div className="design-catalog-group" key={group}>
              <h2>{name[zh ? 0 : 1]}</h2>
              <ul>
                {items.map(({ id, name: componentName }) => {
                  const Icon = CATALOG_ICONS[id] ?? ComponentIcon;
                  return (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        aria-current={active === id ? 'page' : undefined}
                        onClick={(event) => {
                          event.preventDefault();
                          onChoose(id);
                        }}>
                        <Icon aria-hidden="true" />
                        <span>{componentName}</span>
                        {active === id && <ArrowUpRightIcon className="design-current-icon" aria-hidden="true" />}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
        {components.length === 0 && extras.length === 0 && (
          <p className="design-search-empty" role="status">
            {zh ? '没有匹配的组件' : 'No components found'}
          </p>
        )}
      </div>
    </nav>
  );
}
