import React from 'react';
import Footer from '../Footer';
import HeadElement from '../HeadElement';
import Navbar from '../Navbar';
import { edicao } from '@/content/edicao';

function AppLayout({
  title,
  description,
  noIndex,
  children,
}: {
  title?: string;
  description?: string;
  noIndex?: boolean;
  children: React.ReactNode;
}) {
  return (
    // A cor da edição atual fica disponível para todo o site como --color-edicao (bg-edicao, text-edicao...).
    <div style={{ '--color-edicao': edicao.cor } as React.CSSProperties} className='flex min-h-screen flex-col'>
      <HeadElement title={title} description={description} noIndex={noIndex} />
      <a
        href='#conteudo'
        className='sr-only bg-papel px-5 py-3 font-semibold text-tinta focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-40'
      >
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id='conteudo' tabIndex={-1} className='flex-1 outline-none'>
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default AppLayout;
