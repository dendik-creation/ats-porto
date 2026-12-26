import type { APIRoute } from 'astro';
import { getCV, t, type Locale } from '../i18n';
import { credentialHref, credentialsHref } from '../i18n/credentials';
import { experienceHref, volunteerHref } from '../i18n/experience';
import { portfolioSections } from '../i18n/sections';
import { discoveryResponse, pagePath, projectPath, rssPath, sectionPath } from '../components/seo/discovery';

export const GET: APIRoute = ({ site }) => {
  const cv = getCV('en');
  const { basics } = cv;
  const absolute = (path: string) => new URL(path, site ?? basics.url).href;
  const sectionLinks = (locale: Locale) => portfolioSections(locale)
    .map(({ id, title }) => `[${title}](${absolute(sectionPath(locale, id))})`).join(', ');
  const projects = cv.projects.filter(({ isPin }) => isPin).map(({ slug, name, seoDescription }) =>
    `- [${name}](${absolute(projectPath('en', slug))}) · [ID](${absolute(projectPath('id', slug))}): ${seoDescription}`,
  );
  const experience = cv.work.map(({ slug, name, position, summary }) =>
    `- [${position} · ${name}](${absolute(experienceHref('en', slug))}) · [ID](${absolute(experienceHref('id', slug))}): ${summary}`,
  );
  const volunteer = cv.volunteer.map(({ slug, organization, position, summary }) =>
    `- [${position} · ${organization}](${absolute(volunteerHref('en', slug))}) · [ID](${absolute(volunteerHref('id', slug))}): ${summary}`,
  );
  const credentials = cv.certificates.map(({ slug, name, issuer, date }) =>
    `- [${name}](${absolute(credentialHref('en', slug))}) · [ID](${absolute(credentialHref('id', slug))}): ${issuer}, ${date}.`,
  );

  return discoveryResponse(`# ${basics.siteName}

> ${basics.seoDescription}

${basics.summary}

## Portfolio

- [Portfolio (English)](${absolute(pagePath('en', '/'))}): ${sectionLinks('en')}, and contact.
- [Portofolio (Bahasa Indonesia)](${absolute(pagePath('id', '/'))}): ${sectionLinks('id')}, dan kontak.
- [${t('en').projects.all.title}](${absolute(pagePath('en', '/projects'))}): ${t('en').projects.all.seoDescription}
- [${t('id').projects.all.title}](${absolute(pagePath('id', '/projects'))}): ${t('id').projects.all.seoDescription}

## Selected projects

${projects.join('\n')}

## Work experience

${experience.join('\n')}

## Volunteer work

${volunteer.join('\n')}

## Credentials and awards

- [${t('en').certifications.list.title}](${absolute(credentialsHref('en'))}) · [ID](${absolute(credentialsHref('id'))}): ${t('en').certifications.list.seoDescription}

${credentials.join('\n')}

## Optional

- [Portfolio RSS (EN)](${absolute(rssPath('en'))})
- [RSS portofolio (ID)](${absolute(rssPath('id'))})
- [XML sitemap](${absolute('/sitemap.xml')})
`, 'text/plain');
};
