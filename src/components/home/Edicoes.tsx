import Link from 'next/link';
import React from 'react';
import { Container, TituloSecao } from '@/components/ui/Secao';
import { edicao, edicoesAnteriores } from '@/content/edicao';

const linhas = [
  { ano: edicao.ano, tema: edicao.tema, etiqueta: edicao.status, acao: 'Ao vivo', destino: '/live', atual: true },
  // Edição com playlist leva aos vídeos dela; sem playlist, leva aos álbuns do ano.
  ...edicoesAnteriores.map(({ ano, tema, playlist }) => ({
    ano,
    tema: tema ?? `Congresso ${ano}`,
    etiqueta: playlist ? 'Vídeos' : 'Fotos',
    acao: playlist ? 'Rever' : 'Ver fotos',
    destino: playlist ? `/live#congresso-${ano}` : `/photo#ano-${ano}`,
    atual: false,
  })),
];

/** Arquivo das edições: a atual em destaque e as anteriores logo abaixo. */
function Edicoes() {
  return (
    <section>
      <Container className='flex flex-col gap-8 py-12 sm:gap-10 sm:py-24'>
        <TituloSecao rotulo='Arquivo' titulo='Edições' />
        <ul className='border-t-2 border-tinta'>
          {linhas.map((linha) => (
            <li key={linha.ano} className='border-b border-linha'>
              <Link
                href={linha.destino}
                className='flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6 py-4 hover:opacity-80 sm:py-6'
              >
                <span className='titulo w-[72px] text-[32px] sm:w-[120px] sm:text-[44px]'>{linha.ano}</span>
                {/* No celular, o tema da edição atual ocupa a linha toda e a etiqueta desce junto com o link. */}
                <span
                  className={`grow font-semibold sm:basis-40 sm:text-[22px] ${linha.atual ? 'basis-[calc(100%-88px)]' : 'basis-[100px]'}`}
                >
                  {linha.tema}
                </span>
                <span
                  className={`border px-2.5 py-1 font-mono text-xs sm:text-[13px] ${
                    linha.atual ? 'border-edicao bg-edicao text-white' : 'hidden border-cinza text-grafite sm:block'
                  }`}
                >
                  {linha.etiqueta}
                </span>
                <span className='ml-auto py-3 text-right font-semibold sm:w-[104px]'>{linha.acao} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export default Edicoes;
