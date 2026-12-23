import { useEffect } from 'react';

const SHORTNAME = 'harrywolff';

interface DisqusConfig {
  page: { url: string; identifier: string; title: string };
}

declare global {
  interface Window {
    DISQUS?: {
      reset(options: {
        reload: boolean;
        config: (this: DisqusConfig) => void;
      }): void;
    };
    disqus_config?: (this: DisqusConfig) => void;
  }
}

interface Props {
  url: string;
  identifier: string;
  title: string;
}

export default function Disqus({ url, identifier, title }: Props) {
  useEffect(() => {
    function config(this: DisqusConfig) {
      this.page.url = url;
      this.page.identifier = identifier;
      this.page.title = title;
    }

    // Read by embed.js when it first loads
    window.disqus_config = config;

    if (window.DISQUS) {
      // Already loaded by a previous page (view transitions keep `window`)
      window.DISQUS.reset({ reload: true, config });
      return;
    }

    const script = document.createElement('script');
    script.src = `https://${SHORTNAME}.disqus.com/embed.js`;
    script.async = true;
    script.setAttribute('data-timestamp', String(Date.now()));
    document.body.appendChild(script);
  }, [url, identifier, title]);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-12">
      <div id="disqus_thread" style={{ minHeight: 1 }} />
    </div>
  );
}
