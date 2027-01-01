import React from 'react';
import { edicao } from '@/content/edicao';
import { linkMapa } from '@/content/site';

/** Faixa com os dados principais da edição atual. */
function FaixaEdicao() {
  const itens = [
    { rotulo: 'Tema', valor: edicao.tema },
    { rotulo: 'Datas', valor: edicao.datas },
    { rotulo: 'Entrada', valor: edicao.entrada },
    { rotulo: 'Local', valor: edicao.local.nome, endereco: edicao.local.endereco },
  ];

  return (
    <section id='congresso' aria-label={`Congresso ${edicao.ano}`} className='border-b border-linha'>
      <dl className='mx-auto grid w-full max-w-7xl grid-cols-2 px-1 sm:px-2 lg:grid-cols-4'>
        {itens.map((item, indice) => {
          const bordas = [
            'border-r border-b lg:border-b-0',
            'border-b lg:border-b-0 lg:border-r',
            'border-r',
            '',
          ][indice];
          return (
            <div key={item.rotulo} className={`flex flex-col gap-2 border-linha px-3 py-5 sm:px-6 sm:py-8 ${bordas}`}>
              <dt className='rotulo text-[11px]! text-pedra sm:text-xs!'>{item.rotulo}</dt>
              <dd className='text-[17px] font-bold text-pretty sm:text-[22px]'>{item.valor}</dd>
              {item.endereco && (
                <dd className='text-sm text-grafite'>
                  <a
                    href={linkMapa(item.endereco)}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-block py-1 underline decoration-cinza underline-offset-4 hover:opacity-80'
                  >
                    {item.endereco}
                  </a>
                </dd>
              )}
            </div>
          );
        })}
      </dl>
    </section>
  );
}

export default FaixaEdicao;
