'use client';

import { ImagePlus } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useRef, useState, type FormEvent } from 'react';
import useSWR from 'swr';
import { Alert } from '~/components/baseui/alert';
import { Button, ButtonLink } from '~/components/baseui/button';
import { Input } from '~/components/baseui/input';
import { NativeSelect } from '~/components/baseui/native-select';
import { Textarea } from '~/components/baseui/textarea';
import { Link, useRouter } from '~/lib/i18n/navigation';
import { collections, contentHref, request, type Activity, type Content, type Media, type PostFormat, type Project, type Resource } from './api';
import { useSession } from './session';

const MAX_MEDIA = 9;
const MAX_STATUS = 500;
const MAX_TEXT_BYTES = 50_000;
const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
type EditorProps = { resource: Resource; id?: string; format?: PostFormat; compact?: boolean; onPublished?: () => void };

export function Editor({ resource, id, format, compact, onPublished }: EditorProps) {
  const { token } = useSession();
  const zh = useLocale() === 'zh-CN';
  const { data, error } = useSWR(token && id ? collections[resource].api + '/' + encodeURIComponent(id) : null, (path: string) => request<Content>(path));
  if (!token) return compact ? null : <ButtonLink render={<Link href="/login" />}>{zh ? '登录后发布' : 'Sign in to publish'}</ButtonLink>;
  if (id && !data) return <p role={error ? 'alert' : 'status'}>{error ? (error as Error).message : zh ? '正在读取…' : 'Loading…'}</p>;
  return <EditorForm key={id ?? format ?? resource} token={token} entry={data} resource={resource} format={format} compact={compact} onPublished={onPublished} />;
}

function EditorForm({ token, entry, resource, format, compact, onPublished }: EditorProps & { token: string; entry?: Content }) {
  const zh = useLocale() === 'zh-CN';
  const router = useRouter();
  const post = entry?.resourceType === 'post' ? entry : undefined;
  const [draftFormat, setDraftFormat] = useState(format ?? 'status');
  const postFormat = post?.format ?? draftFormat;
  const short = resource === 'post' && postFormat === 'status';
  const [title, setTitle] = useState(post?.title ?? '');
  const [body, setBody] = useState(entry?.resourceType === 'post' ? (entry.bodyText ?? '') : (entry?.descriptionText ?? ''));
  const [images, setImages] = useState(entry?.media ?? []);
  const [cover, setCover] = useState(entry?.coverMediaId ?? '');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const retry = useRef<{ body: string; key: string } | null>(null);
  const count = short ? Array.from(segmenter.segment(body)).length : 0;
  const overLimit = count > MAX_STATUS || new TextEncoder().encode(body).length > MAX_TEXT_BYTES;
  const missingBody = resource === 'post' && !body.trim() && (!short || !images.length);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || overLimit || missingBody) return;
    const fields = new FormData(event.currentTarget);
    const text = (name: string) => String(fields.get(name) ?? '').trim();
    const details = publicationFields({ resource, postFormat, body }, text, fields.has('canceled'));
    const content = { ...details, media: images.map(({ mediaId, alt }) => ({ mediaId, alt })), coverMediaId: short ? null : cover || null };
    const payload = JSON.stringify(entry ? { baseVersion: entry.version, content } : content);
    if (retry.current?.body !== payload) retry.current = { body: payload, key: crypto.randomUUID() };
    setBusy(true);
    setError('');
    try {
      const base = collections[resource].api;
      const result = await request<{ contentId: string }>(entry ? base + '/' + entry.contentId + '/revisions' : base, {
        token,
        method: 'POST',
        body: payload,
        headers: { 'Idempotency-Key': retry.current.key },
      });
      retry.current = null;
      if (compact) {
        setBody('');
        setImages([]);
        setCover('');
        onPublished?.();
      } else {
        router.push(contentHref({ resourceType: resource, contentId: result.contentId }));
      }
      router.refresh();
    } catch (problem) {
      setError((problem as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function upload(files: File[]) {
    if (!files.length || busy) return;
    setBusy(true);
    setError('');
    try {
      for (const file of files.slice(0, MAX_MEDIA - images.length)) {
        const image = await uploadImage(file, token, zh);
        setImages((previous) => [...previous, image]);
      }
    } catch (problem) {
      setError((problem as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={compact ? 'border-border grid gap-3 border-b px-4 py-4 sm:px-5' : 'grid gap-5'} onSubmit={submit}>
      {!compact && !entry && resource === 'post' && (
        <div className="flex gap-2" role="group" aria-label={zh ? '发布格式' : 'Post format'}>
          <Button size="small" variant={short ? 'secondary' : 'ghost'} aria-pressed={short} onClick={() => setDraftFormat('status')}>
            {zh ? '动态' : 'Post'}
          </Button>
          <Button size="small" variant={short ? 'ghost' : 'secondary'} aria-pressed={!short} onClick={() => setDraftFormat('article')}>
            {zh ? '长文' : 'Article'}
          </Button>
        </div>
      )}
      {!short && (
        <Field label={resource === 'post' ? (zh ? '标题' : 'Title') : zh ? '名称' : 'Name'}>
          {resource === 'post' ? (
            <Input name="name" required maxLength={120} value={title} onChange={(event) => setTitle(event.currentTarget.value)} />
          ) : (
            <Input name="name" required maxLength={120} defaultValue={entry && entry.resourceType !== 'post' ? entry.name : undefined} />
          )}
        </Field>
      )}
      {resource === 'project' && <ProjectFields project={entry?.resourceType === 'project' ? entry : undefined} zh={zh} />}
      {resource === 'activity' && <ActivityFields activity={entry?.resourceType === 'activity' ? entry : undefined} zh={zh} />}
      <Textarea
        aria-label={zh ? (resource === 'post' ? '正文' : '说明') : resource === 'post' ? 'Body' : 'Description'}
        name="body"
        rows={short ? 3 : 10}
        value={body}
        onChange={(event) => setBody(event.currentTarget.value)}
        placeholder={short ? (zh ? '分享一个想法…' : 'Share an update…') : undefined}
      />
      {images.length > 0 && (
        <MediaFields
          images={images}
          cover={cover}
          short={short}
          zh={zh}
          onCover={setCover}
          onChange={(next) => {
            setImages(next);
            if (!next.some((item) => item.mediaId === cover)) setCover('');
          }}
        />
      )}
      {error && (
        <Alert role="alert" variant="destructive">
          {error}
        </Alert>
      )}
      {overLimit && (
        <p role="alert" className="text-destructive text-sm">
          {zh ? '正文超过长度限制。' : 'Text exceeds the length limit.'}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="text-primary focus-within:ring-ring flex cursor-pointer items-center gap-2 rounded-sm text-sm focus-within:ring-2">
          <ImagePlus size={18} aria-hidden />
          {zh ? '添加图片' : 'Add photos'}
          <Input
            type="file"
            className="sr-only"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            disabled={busy || images.length >= MAX_MEDIA}
            onChange={(event) => {
              void upload(Array.from(event.currentTarget.files ?? []));
              event.currentTarget.value = '';
            }}
          />
        </label>
        <div className="flex items-center gap-3">
          {short && (
            <span className="text-muted-foreground font-mono text-xs">
              {count}/{MAX_STATUS}
            </span>
          )}
          <Button type="submit" disabled={busy || overLimit || missingBody}>
            {zh ? '发布' : 'Publish'}
          </Button>
        </div>
      </div>
    </form>
  );
}

function publicationFields({ resource, postFormat, body }: { resource: Resource; postFormat: PostFormat; body: string }, text: (name: string) => string, canceled: boolean) {
  if (resource === 'post') return { format: postFormat, title: postFormat === 'article' ? text('name') : null, bodyText: body };
  const description = { name: text('name'), descriptionText: body };
  if (resource === 'project')
    return {
      ...description,
      projectUrl: text('projectUrl'),
      repositoryUrl: text('repositoryUrl') || null,
      demoUrl: text('demoUrl') || null,
      tags: Array.from(
        new Set(
          text('tags')
            .split(/[,，]/)
            .map((tag) => tag.trim())
            .filter(Boolean)
        )
      ),
    };
  const local = (name: string) => {
    const value = text(name);
    return value.length === 16 ? value + ':00' : value || null;
  };
  return {
    ...description,
    startsAtLocal: local('startsAt'),
    endsAtLocal: local('endsAt'),
    timeZone: text('timeZone'),
    venueType: text('venueType'),
    location: text('location') || null,
    organizer: text('organizer') || null,
    registrationUrl: text('registrationUrl') || null,
    canceled,
  };
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid min-w-0 gap-2 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}

function ProjectFields({ project, zh }: { project?: Project; zh: boolean }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label={zh ? '项目地址' : 'Project URL'}>
        <Input required name="projectUrl" type="url" defaultValue={project?.projectUrl} />
      </Field>
      <Field label={zh ? '代码仓库（可选）' : 'Repository (optional)'}>
        <Input name="repositoryUrl" type="url" defaultValue={project?.repositoryUrl ?? ''} />
      </Field>
      <Field label={zh ? '演示地址（可选）' : 'Demo URL (optional)'}>
        <Input name="demoUrl" type="url" defaultValue={project?.demoUrl ?? ''} />
      </Field>
      <Field label={zh ? '标签（逗号分隔）' : 'Tags (comma separated)'}>
        <Input name="tags" defaultValue={project?.tags.join(', ')} />
      </Field>
    </div>
  );
}

function ActivityFields({ activity, zh }: { activity?: Activity; zh: boolean }) {
  const [venue, setVenue] = useState(activity?.venueType ?? 'online');
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label={zh ? '开始时间' : 'Starts at'}>
        <Input required name="startsAt" type="datetime-local" step="any" defaultValue={activity?.startsAtLocal?.slice(0, 23)} />
      </Field>
      <Field label={zh ? '结束时间（可选）' : 'Ends at (optional)'}>
        <Input name="endsAt" type="datetime-local" step="any" defaultValue={activity?.endsAtLocal?.slice(0, 23)} />
      </Field>
      <Field label={zh ? '活动时区' : 'Event time zone'}>
        <Input name="timeZone" required defaultValue={activity?.timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone} placeholder="Asia/Shanghai" />
      </Field>
      <Field label={zh ? '举办方式' : 'Venue'}>
        <NativeSelect name="venueType" value={venue} onChange={(event) => setVenue(event.currentTarget.value as Activity['venueType'])}>
          <option value="online">{zh ? '线上' : 'Online'}</option>
          <option value="inPerson">{zh ? '线下' : 'In person'}</option>
          <option value="hybrid">{zh ? '线上与线下' : 'Hybrid'}</option>
        </NativeSelect>
      </Field>
      <Field label={zh ? '地点' : 'Location'}>
        <Input name="location" required={venue !== 'online'} maxLength={200} defaultValue={activity?.location ?? ''} />
      </Field>
      <Field label={zh ? '主办方（可选）' : 'Organizer (optional)'}>
        <Input name="organizer" maxLength={200} defaultValue={activity?.organizer ?? ''} />
      </Field>
      <Field label={zh ? '报名链接（可选）' : 'Registration URL (optional)'}>
        <Input name="registrationUrl" type="url" defaultValue={activity?.registrationUrl ?? ''} />
      </Field>
      {activity && (
        <label className="flex items-center gap-2 text-sm">
          <input name="canceled" type="checkbox" defaultChecked={activity.canceled} />
          {zh ? '活动已取消' : 'Event canceled'}
        </label>
      )}
    </div>
  );
}

function MediaFields({
  images,
  cover,
  short,
  zh,
  onChange,
  onCover,
}: {
  images: Media[];
  cover: string;
  short: boolean;
  zh: boolean;
  onChange: (items: Media[]) => void;
  onCover: (id: string) => void;
}) {
  return (
    <ul className="grid gap-2">
      {images.map((image, index) => (
        <li key={image.mediaId} className="border-border flex flex-wrap items-center gap-2 rounded-lg border p-2">
          <span className="text-muted-foreground text-sm">
            {zh ? '图片' : 'Photo'} {index + 1}
          </span>
          <Input
            className="min-w-40 flex-1"
            maxLength={200}
            aria-label={zh ? '替代文字' : 'Alt text'}
            placeholder={zh ? '图片说明（可选）' : 'Alt text (optional)'}
            value={image.alt ?? ''}
            onChange={(event) => {
              const alt = event.currentTarget.value;
              onChange(images.map((item) => (item === image ? { ...item, alt } : item)));
            }}
          />
          {!short && (
            <label className="flex gap-1 text-sm">
              <input type="radio" name="cover" checked={cover === image.mediaId} onChange={() => onCover(image.mediaId)} />
              {zh ? '封面' : 'Cover'}
            </label>
          )}
          <Button
            variant="ghost"
            size="small"
            disabled={index === 0}
            aria-label={zh ? '上移' : 'Move up'}
            onClick={() => onChange([...images.slice(0, index - 1), image, images[index - 1], ...images.slice(index + 1)])}>
            ↑
          </Button>
          <Button variant="ghost" size="small" onClick={() => onChange(images.filter((item) => item !== image))}>
            {zh ? '移除' : 'Remove'}
          </Button>
        </li>
      ))}
    </ul>
  );
}

async function uploadImage(file: File, token: string, zh: boolean): Promise<Media> {
  const started = await request<{ mediaId: string; uploadUrl: string }>('/media/uploads', {
    token,
    method: 'POST',
    body: JSON.stringify({ mimeType: file.type, bytes: file.size }),
  });
  const uploaded = await fetch(started.uploadUrl, { method: 'PUT', headers: { 'content-type': file.type, authorization: 'Bearer ' + token }, body: file });
  if (!uploaded.ok) throw new Error(zh ? '图片上传失败' : 'Image upload failed');
  return request<Media>('/media/' + started.mediaId + '/complete', { token, method: 'POST' });
}
