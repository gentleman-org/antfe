'use client';

import { Github } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button } from '~/components/baseui/button';
import { Input } from '~/components/baseui/input';
import { OTPField } from '~/components/baseui/otp-field';
import { Alert } from '~/components/baseui/alert';
import { request } from './api';
import { saveToken, type Session } from './session';
import { HeroArt } from '~/components/home/heroArt';

const VERIFIER = 'antfe.oauth.verifier';

function base64(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '');
}

function returnTo(locale: string): string {
  const path = new URLSearchParams(window.location.search).get('returnTo');
  return path?.startsWith('/' + locale + '/') && !path.includes('\\') ? path : '/' + locale + '/community';
}

export function SignIn() {
  const locale = useLocale();
  const zh = locale === 'zh-CN';
  const [error, setError] = useState('');
  const [challenge, setChallenge] = useState('');
  const [busy, setBusy] = useState(false);
  async function github() {
    setBusy(true);
    try {
      const verifier = base64(crypto.getRandomValues(new Uint8Array(32)));
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
      sessionStorage.setItem(VERIFIER, verifier);
      const result = await request<{ authorizationUrl: string }>('/auth/github/start', {
        method: 'POST',
        body: JSON.stringify({ browserChallenge: base64(new Uint8Array(digest)), returnTo: returnTo(locale) }),
      });
      window.location.assign(result.authorizationUrl);
    } catch (problem) {
      setError((problem as Error).message);
      setBusy(false);
    }
  }
  async function email(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    const data = new FormData(event.currentTarget);
    try {
      if (!challenge) {
        const result = await request<{ challengeId: string }>('/auth/email/request', { method: 'POST', body: JSON.stringify({ email: data.get('email') }) });
        setChallenge(result.challengeId);
      } else {
        const result = await request<Session>('/auth/email/verify', { method: 'POST', body: JSON.stringify({ challengeId: challenge, code: data.get('code') }) });
        saveToken(result.accessToken);
        window.location.assign(returnTo(locale));
      }
    } catch (problem) {
      setError((problem as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="ant-auth">
      <div className="ant-auth-hero">
        <HeroArt />
        <h1>{zh ? '登录 AntFE' : 'Sign in to AntFE'}</h1>
      </div>
      <div className="ant-auth-form">
        <Button size="large" disabled={busy} onClick={github}>
          <Github size={17} />
          {zh ? '使用 GitHub 登录' : 'Continue with GitHub'}
        </Button>
        <form className="border-border grid gap-3 border-t pt-5" onSubmit={email}>
          <label htmlFor="email-auth">{challenge ? (zh ? '验证码' : 'Verification code') : zh ? '已绑定邮箱' : 'Linked email'}</label>
          {challenge ? (
            <OTPField key="code" id="email-auth" name="code" label={zh ? '验证码' : 'Verification code'} length={6} validationType="numeric" required />
          ) : (
            <Input key="email" id="email-auth" name="email" type="email" autoComplete="email" required />
          )}
          <Button variant="outline" type="submit" disabled={busy}>
            {challenge ? (zh ? '验证并登录' : 'Verify and sign in') : zh ? '发送验证码' : 'Send a code'}
          </Button>
        </form>
        {error && <Alert variant="destructive">{error}</Alert>}
      </div>
    </div>
  );
}

export function OAuthCallback() {
  const locale = useLocale();
  const started = useRef(false);
  const [error, setError] = useState('');
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const ticket = new URLSearchParams(window.location.hash.slice(1)).get('ticket');
    const browserVerifier = sessionStorage.getItem(VERIFIER);
    window.history.replaceState(null, '', window.location.pathname);
    sessionStorage.removeItem(VERIFIER);
    if (!ticket || !browserVerifier) {
      queueMicrotask(() => setError(locale === 'zh-CN' ? '登录链接已失效，请重新登录。' : 'Sign-in link expired. Try signing in again.'));
      return;
    }
    request<Session>('/auth/github/complete', { method: 'POST', body: JSON.stringify({ ticket, browserVerifier }) })
      .then((result) => {
        saveToken(result.accessToken);
        window.location.replace(result.returnTo ?? returnTo(locale));
      })
      .catch((problem: Error) => setError(problem.message));
  }, [locale]);
  return (
    <div className="ant-content max-w-md" role="status">
      {error || (locale === 'zh-CN' ? '正在完成登录…' : 'Completing sign-in…')}
    </div>
  );
}
