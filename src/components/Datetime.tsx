import { formatDate } from '@utils/formatDate';

export interface Props {
  datetime: string | Date;
  className?: string;
  minutesRead?: string;
  category: string;
}

export default function Datetime({
  datetime,
  className = '',
  minutesRead,
  category,
}: Props) {
  return (
    <div className={`meta ${className}`}>
      <span className="sr-only">Posted on: </span>
      <time dateTime={new Date(datetime).toISOString()}>
        {formatDate(datetime)}
      </time>{' '}
      <span className="entry-category">
        in <a href={`/blog/category/${category}/`}>{category}</a>
      </span>
      {minutesRead && <span className="block">{minutesRead}</span>}
    </div>
  );
}
