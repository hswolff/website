import { slugifyStr } from '@utils/slugify';
import Datetime from './Datetime';
import type { BlogFrontmatter } from '@content/_schemas';

export interface Props {
  href?: string;
  frontmatter: BlogFrontmatter;
  secHeading?: boolean;
}

export default function Card({ href, frontmatter, secHeading = true }: Props) {
  const { title, date, category } = frontmatter;
  const Heading = secHeading ? 'h2' : 'h3';

  return (
    <li className="entry">
      <a href={href} className="group inline-block">
        <Heading
          className="entry-title"
          style={{ viewTransitionName: slugifyStr(title) }}
        >
          {title}
        </Heading>
      </a>
      <Datetime datetime={date} category={category} className="entry-meta" />
    </li>
  );
}
