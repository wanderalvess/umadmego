import React from 'react';
import { FiMail, FiMapPin } from 'react-icons/fi';
import AppLayout from '@/components/layout/AppLayout';
import { redes } from '@/components/ui/Redes';
import { CabecalhoPagina, Container } from '@/components/ui/Secao';
import { linkMapa, site } from '@/content/site';

const ContactPage = () => {
  return (
    <AppLayout title='Contato' description={`Endereço, e-mail e redes sociais da ${site.nome} em Goiânia – GO.`}>
      <CabecalhoPagina rotulo='Fale conosco' titulo='Contato'>
        <p className='max-w-2xl text-lg leading-relaxed text-linha'>
          Será um prazer conhecer você. Fale com a gente ou siga a {site.nome} nas redes.
        </p>
      </CabecalhoPagina>

      <section>
        <Container className='grid gap-10 py-12 sm:py-20 lg:grid-cols-2'>
          <div className='flex min-w-0 flex-col gap-4'>
            <p className='rotulo text-pedra'>Endereço e e-mail</p>
            <ul className='border-t-2 border-tinta'>
              <li className='border-b border-linha'>
                <a
                  href={linkMapa(site.endereco)}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-start gap-4 py-5 text-lg hover:opacity-80'
                >
                  <FiMapPin size={20} aria-hidden='true' className='mt-1 shrink-0' />
                  <span className='flex flex-col gap-1'>
                    {site.endereco}
                    <span className='text-base font-semibold'>Ver no mapa →</span>
                  </span>
                </a>
              </li>
              <li className='border-b border-linha'>
                <a href={`mailto:${site.email}`} className='flex items-center gap-4 py-5 hover:opacity-80 min-[360px]:text-lg'>
                  <FiMail size={20} aria-hidden='true' className='shrink-0' />
                  <span className='min-w-0 wrap-anywhere'>{site.email}</span>
                </a>
              </li>
            </ul>
          </div>
          <div className='flex min-w-0 flex-col gap-4'>
            <p className='rotulo text-pedra'>Redes sociais</p>
            <ul className='border-t-2 border-tinta'>
              {redes.map(({ nome, href, Icone }) => (
                <li key={nome} className='border-b border-linha'>
                  <a
                    href={href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center justify-between gap-4 py-5 text-lg hover:opacity-80'
                  >
                    <span className='flex items-center gap-4'>
                      <Icone size={20} aria-hidden='true' />
                      {nome}
                    </span>
                    <span aria-hidden='true'>→</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </AppLayout>
  );
};

export default ContactPage;
