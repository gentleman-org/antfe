import { Surface } from '~/components/baseui/surface';
import { ProfileSection } from '~/features/profile/parts';
import { ProfileTemplate } from '~/features/profile/template';

type Props = { zh: boolean };

export function ProfileExamples({ zh }: Props) {
  const templates = [
    { id: 'developer', name: zh ? '简洁开发者' : 'Developer' },
    { id: 'portfolio', name: zh ? '作品集' : 'Portfolio' },
    { id: 'blog', name: zh ? '技术博客' : 'Blog' },
  ] as const;
  return (
    <div className="design-extension-list">
      {templates.map(({ id, name }) => (
        <Surface render={<details />} className="mb-3 p-4" key={id}>
          <summary className="cursor-pointer font-semibold">{name}</summary>
          <div className="mt-5">
            <ProfileTemplate
              home={{ template: id, links: [{ label: 'GitHub', url: 'https://github.com/gentleman-org/antfe' }], skills: ['Rust', 'Next.js'] }}
              projects={[]}
              zh={zh}
            />
          </div>
        </Surface>
      ))}
      <ProfileSection title={zh ? 'GitHub 贡献示例' : 'GitHub contribution example'}>
        <pre className="bg-muted overflow-auto rounded-lg p-4 text-sm">{'<ProfileSection title="Projects">\n\nAntFE\n\n</ProfileSection>'}</pre>
      </ProfileSection>
    </div>
  );
}
