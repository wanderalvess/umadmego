import Head from 'next/head';
import { useRouter } from 'next/router';
import React from 'react';
import { edicao } from '@/content/edicao';
import { site } from '@/content/site';

/** Título e metatags da página (busca e prévia do link no WhatsApp e nas redes). */
function HeadElement({
  title,
  description = site.descricao,
  noIndex = false,
}: {
  title?: string;
  description?: string;
  noIndex?: boolean;
}) {
  const { pathname } = useRouter();
  const pageTitle = title ? `${title} · ${site.nome}` : `${site.nome} · Congresso ${edicao.ano}`;
  const url = `${site.url}${pathname === '/' ? '' : pathname}/`;
  const imagem = edicao.compartilhar ?? edicao.cartaz;

  return (
    <Head>
      <link rel='icon' href='/favicon.ico' />
      <meta name='viewport' content='width=device-width, initial-scale=1' />
      <meta name='theme-color' content='#151413' />

      <title>{pageTitle}</title>
      <meta name='description' content={description} />

      <meta property='og:title' content={pageTitle} />
      <meta property='og:description' content={description} />
      <meta property='og:type' content='website' />
      <meta property='og:site_name' content={site.nome} />
      <meta property='og:locale' content='pt_BR' />
      <meta property='og:image' content={`${site.url}${imagem.src}`} />
      <meta property='og:image:width' content={String(imagem.width)} />
      <meta property='og:image:height' content={String(imagem.height)} />
      <meta property='og:image:alt' content={edicao.cartazAlt} />
      <meta name='twitter:card' content='summary_large_image' />

      {noIndex ? (
        <meta name='robots' content='noindex' />
      ) : (
        <>
          <link rel='canonical' href={url} />
          <meta property='og:url' content={url} />
        </>
      )}
    </Head>
  );
}

export default HeadElement;
