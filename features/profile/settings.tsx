'use client';

import { useLocale } from 'next-intl';
import { useState, type FormEvent } from 'react';
import useSWR from 'swr';
import { NativeSelect } from '~/components/baseui/native-select';
import { Checkbox } from '~/components/baseui/checkbox';
import { Switch } from '~/components/baseui/switch';
import { Surface } from '~/components/baseui/surface';
import { Alert } from '~/components/baseui/alert';
import { Button, ButtonLink } from '~/components/baseui/button';
import { Input } from '~/components/baseui/input';
import { Textarea } from '~/components/baseui/textarea';
import { Link, useRouter } from '~/lib/i18n/navigation';
import { homeSections, request, type Account, type Home, type HomeSection, type Page, type Project } from '~/features/community/api';
import { saveToken, useSession } from '~/features/community/session';
import { ProfileTemplate } from './template';

type Draft = Pick<Home, 'template' | 'links' | 'skills' | 'sections' | 'featuredProjectIds'> & { format: 'markdown' | 'html'; body: string };
type HomepageState = { version: number; mode: 'template' | 'github'; draft: Draft | null };
const templateSections: Record<Draft['template'], HomeSection[]> = {
  developer: ['about', 'skills', 'links', 'featured', 'posts'],
  portfolio: ['featured', 'posts', 'about', 'skills', 'links'],
  blog: ['about', 'featured', 'posts', 'skills', 'links'],
};
const blank: Draft = { template: 'developer', format: 'markdown', body: '', links: [], skills: [] };

function payload(body: unknown, token: string, method = 'PUT') {
  return { token, method, body: JSON.stringify(body) };
}

export function SettingsPanel({ section }: { section: string }) {
  const { token } = useSession();
  const zh = useLocale() === 'zh-CN';
  const { data: account, error, mutate } = useSWR(token ? ['/me', token] : null, ([path, value]) => request<Account>(path, { token: value }));
  if (!token) return <ButtonLink render={<Link href="/login" />}>{zh ? '登录' : 'Sign in'}</ButtonLink>;
  if (!account) return <p role="status">{error ? (error as Error).message : zh ? '正在读取设置…' : 'Loading settings…'}</p>;
  if (section === 'homepage') return <HomepageForm token={token} account={account} />;
  return <AccountForm key={account.userid + section} section={section} token={token} account={account} updated={mutate} />;
}

function AccountForm({ account, section, token, updated }: { account: Account; section: string; token: string; updated: () => unknown }) {
  const zh = useLocale() === 'zh-CN';
  const router = useRouter();
  const [challenge, setChallenge] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  async function action(work: () => Promise<unknown>) {
    setBusy(true);
    setNotice('');
    setFailed(false);
    try {
      await work();
      await updated();
      setNotice(zh ? '已保存' : 'Saved');
    } catch (error) {
      setFailed(true);
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  function profile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    return action(() =>
      request('/me/profile', payload({ displayName: form.get('displayName'), bio: form.get('bio'), directoryVisible: form.has('directoryVisible') }, token, 'PATCH'))
    );
  }
  function rename(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const userid = new FormData(event.currentTarget).get('userid');
    return action(() => request('/me/userid', payload({ userid }, token)));
  }
  function email(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = new FormData(event.currentTarget);
    return action(async () => {
      if (challenge) {
        await request('/me/email', payload({ challengeId: challenge, code: input.get('code') }, token));
        setChallenge('');
      } else {
        const result = await request<{ challengeId: string }>('/me/email/request', payload({ email: input.get('email') }, token, 'POST'));
        setChallenge(result.challengeId);
      }
    });
  }
  async function logout() {
    await action(async () => {
      await request('/auth/session', { token, method: 'DELETE' });
      saveToken(null);
      router.push('/community');
    });
  }
  return (
    <div className="grid gap-7">
      {section === 'profile' ? (
        <form onSubmit={profile} className="grid gap-4">
          <label className="grid gap-2">
            {zh ? '昵称' : 'Display name'}
            <Input name="displayName" defaultValue={account.displayName} required maxLength={80} />
          </label>
          <label className="grid gap-2">
            {zh ? '简介' : 'Bio'}
            <Textarea name="bio" defaultValue={account.bio} maxLength={500} rows={4} />
          </label>
          <label className="flex items-center gap-2">
            <Switch name="directoryVisible" defaultChecked={account.directoryVisible} />
            {zh ? '在开发者目录展示' : 'Show in the developers directory'}
          </label>
          <Button type="submit" disabled={busy} className="justify-self-start">
            {zh ? '保存资料' : 'Save profile'}
          </Button>
        </form>
      ) : (
        <>
          <form onSubmit={rename} className="grid gap-3">
            <label className="grid gap-2">
              {zh ? '公开用户名' : 'Public user ID'}
              <Input name="userid" defaultValue={account.userid} required maxLength={46} />
            </label>
            <Button type="submit" disabled={busy} className="justify-self-start">
              {zh ? '更新用户名' : 'Update user ID'}
            </Button>
          </form>
          <form onSubmit={email} className="border-border grid gap-3 border-t pt-5">
            <h2 className="text-xl font-semibold">{zh ? '邮箱登录' : 'Email sign-in'}</h2>
            {account.email && <p className="text-muted-foreground">{account.email}</p>}
            <label className="grid gap-2">
              {challenge ? (zh ? '验证码' : 'Verification code') : zh ? '绑定邮箱' : 'Link email'}
              {challenge ? (
                <Input key="code" name="code" autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6}" required />
              ) : (
                <Input key="email" name="email" type="email" required />
              )}
            </label>
            <Button type="submit" variant="outline" disabled={busy} className="justify-self-start">
              {challenge ? (zh ? '验证' : 'Verify') : zh ? '发送验证码' : 'Send code'}
            </Button>
          </form>
          <Button onClick={logout} variant="outline" disabled={busy} className="justify-self-start">
            {zh ? '退出登录' : 'Sign out'}
          </Button>
        </>
      )}
      {notice && (
        <Alert role={failed ? 'alert' : 'status'} variant={failed ? 'destructive' : 'default'}>
          {notice}
        </Alert>
      )}
    </div>
  );
}

function HomepageForm({ token, account }: { token: string; account: Account }) {
  const zh = useLocale() === 'zh-CN';
  const { data, error, mutate } = useSWR(['/me/homepage', token], ([path, value]) => request<HomepageState>(path, { token: value }));
  if (!data) return <p role="status">{error ? (error as Error).message : zh ? '正在读取主页设置…' : 'Loading homepage settings…'}</p>;
  return <TemplateEditor token={token} account={account} state={data} reload={mutate} />;
}

function TemplateEditor({ token, account, state, reload }: { token: string; account: Account; state: HomepageState; reload: () => unknown }) {
  const zh = useLocale() === 'zh-CN';
  const [draft, setDraft] = useState(state.draft ?? blank);
  const [version, setVersion] = useState(state.version);
  const [preview, setPreview] = useState<Home | null>(null);
  const [notice, setNotice] = useState('');
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sections, setSections] = useState<HomeSection[]>(draft.sections ?? templateSections[draft.template]);
  const [featured, setFeatured] = useState(draft.featuredProjectIds ?? []);
  const userProjects = '/projects?limit=50&author=' + encodeURIComponent(account.userid);
  const { data: entries } = useSWR(userProjects, (path: string) => request<Page<Project>>(path));
  const sectionNames: Record<HomeSection, string> = zh
    ? { about: '关于我', skills: '技能', links: '链接', featured: '精选', posts: '最近发帖' }
    : { about: 'About', skills: 'Skills', links: 'Links', featured: 'Featured', posts: 'Recent posts' };
  const [links, setLinks] = useState(draft.links.map((link) => link.label + ' | ' + link.url).join('\n'));

  function current() {
    const parsed = links
      .split('\n')
      .filter((line) => line.trim())
      .map((line) => {
        const [label, url = ''] = line.split('|');
        return { label: label.trim(), url: url.trim() };
      });
    return { ...draft, links: parsed, sections, featuredProjectIds: featured };
  }

  async function action(mode: 'preview' | 'draft' | 'publish' | 'switch') {
    setBusy(true);
    setNotice('');
    setFailed(false);
    try {
      if (mode === 'preview') {
        setPreview(await request<Home>('/me/homepage/preview', payload(current(), token, 'POST')));
      } else if (mode === 'switch') {
        await request('/me/homepage/mode', payload({ mode: state.mode === 'github' ? 'template' : 'github' }, token));
        await reload();
      } else {
        const saved = await request<{ version: number }>('/me/homepage/draft', payload({ version, homepage: current() }, token));
        setVersion(saved.version);
        if (mode === 'publish') await request('/me/homepage/published', payload({ version: saved.version }, token));
      }
      setNotice(mode === 'preview' ? '' : zh ? '已保存' : 'Saved');
    } catch (error) {
      setFailed(true);
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-5">
      <Surface className="grid gap-3 p-4 sm:p-5">
        <h2 className="text-xl font-semibold">{zh ? 'GitHub 自定义' : 'GitHub custom profile'}</h2>
        <code className="text-sm break-all">profiles/{account.githubUserId}/page.mdx</code>
        <div className="flex flex-wrap gap-2">
          <ButtonLink variant="outline" href="https://github.com/gentleman-org/antfe/tree/main/profiles">
            GitHub
          </ButtonLink>
          <Button onClick={() => action('switch')} disabled={busy} variant="secondary">
            {state.mode === 'github' ? (zh ? '切回模板' : 'Use template') : zh ? '启用 GitHub 主页' : 'Use GitHub profile'}
          </Button>
        </div>
      </Surface>
      <label className="grid gap-2">
        {zh ? '主页模板' : 'Profile template'}
        <NativeSelect
          value={draft.template}
          onChange={(event) => {
            const template = event.currentTarget.value as Draft['template'];
            setDraft({ ...draft, template });
            setSections(templateSections[template]);
          }}>
          <option value="developer">{zh ? '简洁开发者' : 'Developer'}</option>
          <option value="portfolio">{zh ? '作品集' : 'Portfolio'}</option>
          <option value="blog">{zh ? '技术博客' : 'Blog'}</option>
        </NativeSelect>
      </label>
      <Surface render={<fieldset />} className="grid gap-2 px-4 pb-4">
        <legend>{zh ? '显示区块与顺序' : 'Visible sections and order'}</legend>
        {[...sections, ...homeSections.filter((item) => !sections.includes(item))].map((item) => {
          const index = sections.indexOf(item);
          return (
            <div key={item} className="flex items-center justify-between gap-3">
              <label className="flex items-center gap-2">
                <Checkbox checked={index >= 0} onCheckedChange={(checked) => setSections(checked ? [...sections, item] : sections.filter((section) => section !== item))} />
                {sectionNames[item]}
              </label>
              {index > 0 && (
                <Button
                  size="small"
                  variant="ghost"
                  aria-label={zh ? '上移 ' + sectionNames[item] : 'Move up ' + sectionNames[item]}
                  onClick={() => setSections([...sections.slice(0, index - 1), item, sections[index - 1], ...sections.slice(index + 1)])}>
                  ↑
                </Button>
              )}
            </div>
          );
        })}
      </Surface>
      {!!entries?.items.length && (
        <Surface render={<fieldset />} className="grid gap-2 px-4 pb-4">
          <legend>{zh ? '选择精选项目' : 'Choose featured projects'}</legend>
          {entries.items.map((project) => (
            <label key={project.contentId} className="flex items-center gap-2">
              <Checkbox
                checked={featured.includes(project.contentId)}
                disabled={featured.length >= 8 && !featured.includes(project.contentId)}
                onCheckedChange={(checked) => setFeatured(checked ? [...featured, project.contentId] : featured.filter((id) => id !== project.contentId))}
              />
              {project.name}
            </label>
          ))}
        </Surface>
      )}
      <label className="grid gap-2">
        {zh ? '技能（逗号分隔）' : 'Skills (comma-separated)'}
        <Input value={draft.skills.join(',')} onChange={(event) => setDraft({ ...draft, skills: event.currentTarget.value.split(',') })} />
      </label>
      <label className="grid gap-2">
        {zh ? '链接（每行：名称 | 网址）' : 'Links (one per line: label | URL)'}
        <Textarea rows={3} value={links} onChange={(event) => setLinks(event.currentTarget.value)} />
      </label>
      <label className="grid gap-2">
        {zh ? '关于我格式' : 'About format'}
        <NativeSelect value={draft.format} onChange={(event) => setDraft({ ...draft, format: event.currentTarget.value as Draft['format'] })}>
          <option>markdown</option>
          <option>html</option>
        </NativeSelect>
      </label>
      <label className="grid gap-2">
        {zh ? '关于我' : 'About'}
        <Textarea value={draft.body} rows={7} onChange={(event) => setDraft({ ...draft, body: event.currentTarget.value })} />
      </label>
      <div className="flex flex-wrap gap-2">
        <Button disabled={busy} variant="outline" onClick={() => action('preview')}>
          {zh ? '预览' : 'Preview'}
        </Button>
        <Button disabled={busy} variant="outline" onClick={() => action('draft')}>
          {zh ? '保存草稿' : 'Save draft'}
        </Button>
        <Button disabled={busy} onClick={() => action('publish')}>
          {zh ? '发布模板' : 'Publish template'}
        </Button>
      </div>
      {notice && (
        <Alert role={failed ? 'alert' : 'status'} variant={failed ? 'destructive' : 'default'}>
          {notice}
        </Alert>
      )}
      {preview && (
        <Surface className="p-4 sm:p-5">
          <ProfileTemplate home={preview} projects={entries?.items ?? []} zh={zh} />
        </Surface>
      )}
    </div>
  );
}
