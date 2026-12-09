import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, projects, withBasePath } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <img src={withBasePath('/img/nyanjit-logo-29x23.svg')} alt="" width={29} height={23} />
          <span className="font-semibold">{appName}</span>
        </>
      ),
    },
    links: [
      { text: 'NyanJIT', url: '/nyanjit', active: 'nested-url' },
      { text: 'NyanCC', url: '/nyancc', active: 'nested-url' },
      { text: 'NyanCL', url: '/nyancl', active: 'nested-url' },
      { text: 'Nyanfer', url: '/nyanfer', active: 'nested-url' },
      { text: 'NyanJIT on GitHub', url: projects.nyanjit.repo, external: true, on: 'menu' },
      { text: 'NyanCC on GitHub', url: projects.nyancc.repo, external: true, on: 'menu' },
    ],
  };
}
