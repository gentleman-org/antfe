'use client';

import { useLocale } from 'next-intl';
import { useState, type FormEvent } from 'react';
import useSWRInfinite from 'swr/infinite';
import { Button } from '~/components/baseui/button';
import { Textarea } from '~/components/baseui/textarea';
import { Link } from '~/lib/i18n/navigation';
import { useAccount } from './actions';
import { PlainText } from './plain-text';
import { request, type Comment, type Page, type Account } from './api';
import { useSession } from './session';

export function Thread({ post }: { post: string }) {
  const { token } = useSession();
  const zh = useLocale() === 'zh-CN';
  const me = useAccount();
  const { comments, error, mutate, loadMore, loadingMore } = useComments('/content/' + post + '/comments');
  return (
    <section id="comments" aria-label={zh ? '评论' : 'Comments'} className="mt-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">{zh ? '评论' : 'Comments'}</h2>
      </div>
      {token && <CommentForm post={post} token={token} refresh={mutate} />}
      {error && <p className="text-destructive">{(error as Error).message}</p>}
      {comments.map((comment) => (
        <RootComment key={comment.commentId} post={post} comment={comment} token={token} me={me} refresh={mutate} />
      ))}
      {loadMore && <MoreComments action={loadMore} busy={loadingMore} zh={zh} />}
    </section>
  );
}

function CommentForm({ post, token, refresh, parent, existing }: { post: string; token: string; refresh: () => unknown; parent?: string; existing?: Comment }) {
  const zh = useLocale() === 'zh-CN';
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setBusy(true);
    const form = event.currentTarget;
    const bodyText = new FormData(form).get('bodyText');
    try {
      await request('/content/' + post + '/comments' + (existing ? '/' + existing.commentId : ''), {
        token,
        method: existing ? 'PATCH' : 'POST',
        body: JSON.stringify(existing ? { bodyText } : { bodyText, parentCommentId: parent }),
      });
      if (!existing) form.reset();
      await refresh();
    } catch (problem) {
      setError((problem as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="my-4 grid gap-2" onSubmit={submit}>
      <Textarea
        name="bodyText"
        rows={3}
        required
        defaultValue={existing?.bodyText ?? ''}
        aria-label={zh ? '评论正文' : 'Comment'}
        placeholder={zh ? '写下你的想法' : 'Write a comment'}
      />
      <Button type="submit" size="small" className="justify-self-end" disabled={busy}>
        {existing ? (zh ? '保存' : 'Save') : zh ? '发布评论' : 'Comment'}
      </Button>
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}

function RootComment({ post, comment, token, me, refresh }: { post: string; comment: Comment; token: string | null; me?: Account; refresh: () => unknown }) {
  const zh = useLocale() === 'zh-CN';
  const [open, setOpen] = useState(false);
  const path = '/content/' + post + '/comments/' + comment.commentId + '/replies';
  const { comments, error, mutate, loadMore, loadingMore } = useComments(open ? path : null);
  return (
    <div className="ant-row">
      <CommentContent post={post} comment={comment} token={token} own={me?.userid === comment.author.userid} refresh={refresh} />
      <Button variant="link" size="small" className="mt-2 px-0" aria-expanded={open} onClick={() => setOpen(!open)}>
        {zh ? '回复' : 'Replies'} ({comment.replyCount})
      </Button>
      {open && (
        <div className="border-border mt-3 border-l pl-4">
          {comments.map((reply) => (
            <div key={reply.commentId} className="py-3">
              <CommentContent
                post={post}
                comment={reply}
                token={token}
                own={me?.userid === reply.author.userid}
                refresh={async () => {
                  await mutate();
                  await refresh();
                }}
              />
            </div>
          ))}
          {error && (
            <p role="alert" className="text-destructive text-sm">
              {(error as Error).message}
            </p>
          )}
          {loadMore && <MoreComments action={loadMore} busy={loadingMore} zh={zh} />}
          {token && !comment.deleted && (
            <CommentForm
              post={post}
              parent={comment.commentId}
              token={token}
              refresh={async () => {
                await mutate();
                await refresh();
              }}
            />
          )}
        </div>
      )}
    </div>
  );
}

function CommentContent({ post, comment, token, own, refresh }: { post: string; comment: Comment; token: string | null; own: boolean; refresh: () => unknown }) {
  const [edit, setEdit] = useState(false);
  const [error, setError] = useState('');
  const zh = useLocale() === 'zh-CN';
  async function remove() {
    if (!token || !window.confirm(zh ? '删除这条评论？' : 'Delete this comment?')) return;
    try {
      await request('/content/' + post + '/comments/' + comment.commentId, { token, method: 'DELETE' });
      await refresh();
    } catch (problem) {
      setError((problem as Error).message);
    }
  }
  return (
    <>
      <Link className="text-sm font-semibold" href={'/u/' + encodeURIComponent(comment.author.userid)}>
        {comment.author.displayName}
      </Link>
      {comment.deleted ? (
        <p className="text-muted-foreground mt-2 text-sm">{zh ? '这条评论已删除' : 'This comment was deleted.'}</p>
      ) : (
        <>
          <PlainText className="mt-2 text-sm" text={comment.bodyText ?? ''} />
          {token && own && (
            <div className="text-primary mt-2 flex gap-4 text-sm">
              <Button variant="link" size="small" onClick={() => setEdit(!edit)}>
                {zh ? '编辑' : 'Edit'}
              </Button>
              <Button variant="link" size="small" onClick={remove}>
                {zh ? '删除' : 'Delete'}
              </Button>
            </div>
          )}
          {token && edit && (
            <CommentForm
              post={post}
              token={token}
              existing={comment}
              refresh={async () => {
                setEdit(false);
                await refresh();
              }}
            />
          )}
        </>
      )}
      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}
    </>
  );
}

function useComments(path: string | null) {
  const { data, error, mutate, size, setSize, isValidating } = useSWRInfinite<Page<Comment>>(
    (index, previous: Page<Comment> | null) => {
      if (!path) return null;
      if (index === 0) return path;
      return previous?.nextCursor ? path + '?cursor=' + encodeURIComponent(previous.nextCursor) : null;
    },
    request<Page<Comment>>
  );
  return {
    comments: data?.flatMap((page) => page.items) ?? [],
    error,
    mutate,
    loadMore: data?.at(-1)?.nextCursor ? () => void setSize(size + 1) : null,
    loadingMore: isValidating,
  };
}

function MoreComments({ action, busy, zh }: { action: () => void; busy: boolean; zh: boolean }) {
  return (
    <Button className="mt-3" size="small" variant="outline" disabled={busy} onClick={action}>
      {zh ? '加载更多' : 'Load more'}
    </Button>
  );
}
