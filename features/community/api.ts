export class CommunityError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
  }
}

export async function request<T>(path: string, options: RequestInit & { token?: string } = {}, base = ''): Promise<T> {
  const { token, ...init } = options;
  const headers = new Headers(init.headers);
  if (init.body && typeof init.body === 'string') headers.set('content-type', 'application/json');
  if (token) headers.set('authorization', 'Bearer ' + token);
  const response = await fetch(base + '/api/v1' + path, { ...init, headers, cache: 'no-store' });
  const result = (await response.json().catch(() => null)) as { data?: T; message?: string } | null;
  if (!response.ok || !result || result.data === undefined) throw new CommunityError(response.status, result?.message ?? 'Service unavailable');
  return result.data;
}

export type Page<T> = { items: T[]; nextCursor: string | null };
export type Person = { userid: string; displayName: string; avatarUrl?: string; githubLogin: string; bio: string };
export type Account = Person & { directoryVisible: boolean; email: string | null; githubUserId: string };
export type Resource = 'post' | 'project' | 'activity';
export type PostFormat = 'status' | 'article';
export type VenueType = 'online' | 'inPerson' | 'hybrid';
export const collections: Record<Resource, { api: string; web: string }> = {
  post: { api: '/posts', web: '/community' },
  project: { api: '/projects', web: '/projects' },
  activity: { api: '/activities', web: '/activities' },
};

export type Media = { mediaId: string; url: string; alt?: string | null; width?: number; height?: number };
type Entry = {
  contentId: string;
  version: number;
  currentVersion: number;
  author: Pick<Person, 'userid' | 'displayName' | 'avatarUrl'>;
  createdAt: number;
  lastPublishedAt: number;
  likeCount: number;
  commentCount: number;
  coverMediaId: string | null;
  media: Media[];
  summary?: string;
};

export type Post = Entry & { resourceType: 'post'; format: PostFormat; title: string | null; bodyText: string | null };
export type Project = Entry & {
  resourceType: 'project';
  name: string;
  descriptionText?: string;
  projectUrl: string;
  repositoryUrl: string | null;
  demoUrl: string | null;
  tags: string[];
};
export type Activity = Entry & {
  resourceType: 'activity';
  name: string;
  descriptionText?: string;
  startsAt: string;
  endsAt: string | null;
  timeZone: string;
  startsAtLocal?: string;
  endsAtLocal?: string | null;
  venueType: VenueType;
  location: string | null;
  organizer: string | null;
  registrationUrl: string | null;
  activityStatus: 'upcoming' | 'ongoing' | 'past' | 'canceled';
  canceled: boolean;
};
export type Content = Post | Project | Activity;
export function contentHref(entry: Pick<Content, 'resourceType' | 'contentId'>) {
  return collections[entry.resourceType].web + '/' + entry.contentId;
}
export function contentLabel(entry: Content, zh: boolean) {
  return entry.resourceType !== 'post' ? entry.name : entry.title || entry.summary?.trim() || (zh ? '图片动态' : 'Photo post');
}

export type Revision = { version: number; publishedAt: number; author: Pick<Person, 'userid' | 'displayName'> };
export type Comment = { commentId: string; bodyText: string | null; deleted: boolean; author: Person; createdAt: number; replyCount: number };
export const homeSections = ['about', 'skills', 'links', 'featured', 'posts'] as const;
export type HomeSection = (typeof homeSections)[number];
export type Home = {
  sections?: HomeSection[] | null;
  featuredProjectIds?: string[];
  template: 'developer' | 'portfolio' | 'blog';
  links: { label: string; url: string }[];
  skills: string[];
  bodyHtml?: string;
};
export type PublicProfile = Person & { homepage: Home | null; homepageMode: 'template' | 'github'; githubProfileKey: string; followers: number };
