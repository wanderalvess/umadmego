import React, { useEffect } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';

const posts = [
  'https://www.instagram.com/reel/DTi3eoLkRxs/',
  'https://www.instagram.com/reel/DR-ZG5BERGg/',
  'https://www.instagram.com/reel/DGMO4HTg-zs/',
];

/**
 * Posts incorporados do Instagram (o script oficial transforma os blockquotes em embeds).
 * O Instagram às vezes recusa o embed (pede login ou bloqueia), por isso o link de cada vídeo fica sempre visível.
 */
function FeedInstagram() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className='grid justify-items-center gap-6 md:grid-cols-2 lg:grid-cols-3'>
      {posts.map((post, indice) => (
        <div key={post} className='flex w-full max-w-[540px] min-w-0 flex-col gap-3'>
          <a
            href={post}
            target='_blank'
            rel='noopener noreferrer'
            className='flex items-center justify-between gap-4 border-t-2 border-tinta py-3 font-semibold hover:opacity-80'
          >
            Vídeo {indice + 1} no Instagram
            <FiArrowUpRight size={18} aria-hidden='true' className='shrink-0' />
          </a>
          {/* `relative` + `overflow-hidden`: enquanto carrega, o iframe é absoluto e mais largo que a coluna. */}
          <div className='relative overflow-hidden'>
            <blockquote
              className='instagram-media'
              data-instgrm-permalink={`${post}?utm_source=ig_embed&utm_campaign=loading`}
              data-instgrm-version='14'
              style={{ background: '#FFF', border: 0, margin: 0, maxWidth: '540px', minWidth: '0', padding: 0, width: '100%' }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default FeedInstagram;
