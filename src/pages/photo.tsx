import Image from 'next/image';
import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import AppLayout from '@/components/layout/AppLayout';
import { CabecalhoPagina, Container } from '@/components/ui/Secao';
import { albunsPorAno } from '@/content/albuns';

const PhotoPage = () => {
  return (
    <AppLayout
      title='Fotos'
      description='Álbuns de fotos dos congressos, vigílias e eventos da UMADMEGO, organizados por ano.'
    >
      <CabecalhoPagina rotulo='Galeria' titulo='Fotos'>
        <p className='max-w-2xl text-lg leading-relaxed text-linha'>
          Os melhores momentos de cada culto e evento. Cada álbum abre no Google Fotos.
        </p>
        <nav aria-label='Álbuns por ano' className='flex flex-wrap gap-2'>
          {albunsPorAno.map(({ ano }) => (
            <a
              key={ano}
              href={`#ano-${ano}`}
              className='inline-flex min-h-11 items-center border border-pedra px-4 font-semibold hover:opacity-80'
            >
              {ano}
            </a>
          ))}
        </nav>
      </CabecalhoPagina>

      <Container className='flex flex-col gap-14 py-12 sm:gap-20 sm:py-20'>
        {albunsPorAno.map(({ ano, albuns }) => (
          <section key={ano} id={`ano-${ano}`} aria-labelledby={`titulo-${ano}`} className='flex scroll-mt-6 flex-col gap-6'>
            <div className='flex items-baseline justify-between gap-4 border-t-2 border-tinta pt-4'>
              <h2 id={`titulo-${ano}`} className='titulo text-[40px] sm:text-[56px]'>
                {ano}
              </h2>
              <p className='rotulo text-pedra'>
                {albuns.length} {albuns.length === 1 ? 'álbum' : 'álbuns'}
              </p>
            </div>
            <ul className='grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3'>
              {albuns.map(({ titulo, link, capa }) => (
                <li key={link}>
                  <a href={link} target='_blank' rel='noopener noreferrer' className='group flex flex-col gap-3'>
                    <Image
                      src={capa}
                      alt=''
                      className='aspect-video w-full object-cover transition-opacity group-hover:opacity-90'
                    />
                    <span className='flex items-start justify-between gap-2 border-t border-linha pt-3 text-[15px] leading-snug font-semibold sm:text-base'>
                      {titulo}
                      <FiArrowUpRight size={18} aria-hidden='true' className='mt-0.5 shrink-0' />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Container>
    </AppLayout>
  );
};

export default PhotoPage;
