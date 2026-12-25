import type { APIRoute } from 'astro';
import { getCV, t } from '../i18n';
import { credentialHref } from '../i18n/credentials';
import { experienceHref } from '../i18n/experience';
import { discoveryResponse, pagePath, projectPath, rssPath } from '../components/seo/discovery';

export const GET: APIRoute = ({ site }) => {
  const cv = getCV('en');
  const { basics } = cv;
  const absolute = (path: string) => new URL(path, site ?? basics.url).href;
  const projects = cv.projects.filter(({ isPin }) => isPin).map(({ slug, name, seoDescription }) =>
    `- [${name}](${absolute(projectPath('en', slug))}) · [ID](${absolute(projectPath('id', slug))}): ${seoDescription}`,
  );
  const experience = cv.work.map(({ slug, name, position, summary }) =>
    `- [${position} · ${name}](${absolute(experienceHref('en', slug))}) · [ID](${absolute(experienceHref('id', slug))}): ${summary}`,
  );
  const credentials = cv.certificates.map(({ slug, name, issuer, date }) =>
    `- [${name}](${absolute(credentialHref('en', slug))}) · [ID](${absolute(credentialHref('id', slug))}): ${issuer}, ${date}.`,
  );

  return discoveryResponse(`# ${basics.siteName}

> ${basics.seoDescription}

${basics.summary}

## Portfolio

- [Portfolio (English)](${absolute(pagePath('en', '/'))}): Experience, skills, selected work, credentials, and contact.
- [Portofolio (Bahasa Indonesia)](${absolute(pagePath('id', '/'))}): Pengalaman, keahlian, karya pilihan, kredensial, dan kontak.
- [${t('en').projects.all.title}](${absolute(pagePath('en', '/projects'))}): ${t('en').projects.all.seoDescription}
- [${t('id').projects.all.title}](${absolute(pagePath('id', '/projects'))}): ${t('id').projects.all.seoDescription}

## Selected projects

${projects.join('\n')}

## Work experience

${experience.join('\n')}

## Credentials and awards

${credentials.join('\n')}

## Optional

- [Portfolio RSS (EN)](${absolute(rssPath('en'))})
- [RSS portofolio (ID)](${absolute(rssPath('id'))})
- [XML sitemap](${absolute('/sitemap.xml')})
`, 'text/plain');
};
