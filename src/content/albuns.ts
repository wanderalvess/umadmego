import type { StaticImageData } from 'next/image';
import SabadoNoite2025 from '@/assets/images/photo/sabadonoite2025.jpg';
import DomingoManha2025 from '@/assets/images/photo/domingomanha2025.jpg';
import DomingoNoite2025 from '@/assets/images/photo/domingonoite2025.jpg';
import SegundaManha2025 from '@/assets/images/photo/segundamanha2025.jpg';
import SegundaNoite2025 from '@/assets/images/photo/segundanoite2025.jpg';
import TercaManha2025 from '@/assets/images/photo/tercamanha2025.jpg';
import TercaNoite2025 from '@/assets/images/photo/tercanoite2025.jpg';
import SabadoNoite2024 from '@/assets/images/photo/sabadonoite2024.jpg';
import DomingoManha2024 from '@/assets/images/photo/domingomanha2024.jpg';
import DomingoNoite2024 from '@/assets/images/photo/domingonoite2024.jpg';
import SegundaNoite2024 from '@/assets/images/photo/segundanoite2024.jpg';
import TercaManha2024 from '@/assets/images/photo/tercamanha2024.jpg';
import TercaNoite2024 from '@/assets/images/photo/tercanoite2024.jpg';
import Vigilia2024 from '@/assets/images/photo/vigilia2024.jpg';
import Esquenta2024 from '@/assets/images/photo/esquenta2024.jpg';
import Meninasdefe2024 from '@/assets/images/photo/meninasdefe2024.jpg';
import Congresso2023 from '@/assets/images/photo/congresso2023.jpg';
import Consagracao2024 from '@/assets/images/photo/consagracao2024.jpg';
import Faina2024 from '@/assets/images/photo/faina2024.jpg';
import Clama2024 from '@/assets/images/photo/clama2024.jpg';
import PreCongresso2025 from '@/assets/images/photo/precongresso2025.jpg';
import Vigilia2025 from '@/assets/images/photo/vigilia2025.jpg';
import Vigilia2026 from '@/assets/images/photo/vigilia2026.jpg';
import Esquenta2025 from '@/assets/images/photo/esquenta2025.jpg';
import Meninasdefe2025 from '@/assets/images/photo/Meninasdefe2025.jpg';
import NiverFabio from '@/assets/images/photo/niverFabio.jpeg';
import Sabado2026 from '@/assets/images/photo/congresso2026-sabado.jpg';
import Domingo2026 from '@/assets/images/photo/congresso2026-domingo.jpg';
import Segunda2026 from '@/assets/images/photo/congresso2026-segunda.jpg';
import Terca2026 from '@/assets/images/photo/congresso2026-terca.jpg';

export type Album = {
  ano: number;
  titulo: string;
  link: string;
  /** Capa do álbum (1000px de largura bastam; aparece cortada em 16:9). */
  capa: StaticImageData;
};

/** Álbuns do Google Fotos. A página de fotos agrupa por ano, na ordem desta lista. */
const albuns: Album[] = [
  {
    ano: 2026,
    titulo: 'Congresso · Sábado',
    link: 'https://photos.app.goo.gl/Q8FgXwhznur7hK8r8',
    capa: Sabado2026,
  },
  {
    ano: 2026,
    titulo: 'Congresso · Domingo',
    link: 'https://photos.app.goo.gl/8o1Vjp43N8rUvwtf9',
    capa: Domingo2026,
  },
  {
    ano: 2026,
    titulo: 'Congresso · Segunda',
    link: 'https://photos.app.goo.gl/6aa6GwDekahX6RHb9',
    capa: Segunda2026,
  },
  {
    ano: 2026,
    titulo: 'Congresso · Terça',
    link: 'https://photos.app.goo.gl/dLgeCh9mzPWnidDy5',
    capa: Terca2026,
  },
  {
    ano: 2026,
    titulo: 'Vigília',
    link: 'https://photos.app.goo.gl/wHL6QNohEubwJC3Z6',
    capa: Vigilia2026,
  },
  {
    ano: 2025,
    titulo: 'Meninas de Fé',
    link: 'https://photos.app.goo.gl/kNiEDWLYzrxQ1WJz8',
    capa: Meninasdefe2025,
  },
  {
    ano: 2025,
    titulo: 'Pré-congresso',
    link: 'https://photos.app.goo.gl/uP46b634Rn2GgwqV7',
    capa: PreCongresso2025,
  },
  {
    ano: 2025,
    titulo: 'Vigília',
    link: 'https://photos.app.goo.gl/5EsU7mLcdefMAP1H6',
    capa: Vigilia2025,
  },
  {
    ano: 2025,
    titulo: 'Esquenta',
    link: 'https://photos.app.goo.gl/bwTdEdA9H2y7HUuB7',
    capa: Esquenta2025,
  },
  {
    ano: 2025,
    titulo: 'Congresso · Sábado, noite',
    link: 'https://photos.app.goo.gl/TG8dm5jJjPHrnojB8',
    capa: SabadoNoite2025,
  },
  {
    ano: 2025,
    titulo: 'Congresso · Domingo, manhã',
    link: 'https://photos.app.goo.gl/FhrR68EhQqGrgC2X6',
    capa: DomingoManha2025,
  },
  {
    ano: 2025,
    titulo: 'Congresso · Domingo, noite',
    link: 'https://photos.app.goo.gl/Q7qmdoNSiHyGCgmn6',
    capa: DomingoNoite2025,
  },
  {
    ano: 2025,
    titulo: 'Congresso · Segunda, manhã',
    link: 'https://photos.app.goo.gl/qLryXfdHTbKNzvBD8',
    capa: SegundaManha2025,
  },
  {
    ano: 2025,
    titulo: 'Congresso · Segunda, noite',
    link: 'https://photos.app.goo.gl/mRmEwB6yhy6KVtwm6',
    capa: SegundaNoite2025,
  },
  {
    ano: 2025,
    titulo: 'Congresso · Terça, manhã',
    link: 'https://photos.app.goo.gl/FqXJVMJCXcvJHvwB9',
    capa: TercaManha2025,
  },
  {
    ano: 2025,
    titulo: 'Congresso · Terça, noite',
    link: 'https://photos.app.goo.gl/kz8dD3sBu83npPsh8',
    capa: TercaNoite2025,
  },
  {
    ano: 2024,
    titulo: 'Aniversário Pastor Fábio',
    link: 'https://photos.app.goo.gl/1gB5PNTkkc41MbrW8',
    capa: NiverFabio,
  },
  {
    ano: 2024,
    titulo: 'Esquenta',
    link: 'https://photos.app.goo.gl/izWr3eVm19KcAkvL9',
    capa: Esquenta2024,
  },
  {
    ano: 2024,
    titulo: 'Meninas de Fé',
    link: 'https://photos.app.goo.gl/QFt3jp9HQJPupAMq7',
    capa: Meninasdefe2024,
  },
  {
    ano: 2024,
    titulo: 'Congresso em Faina',
    link: 'https://photos.app.goo.gl/c3bN6XPTH9TaLajCA',
    capa: Faina2024,
  },
  {
    ano: 2024,
    titulo: 'Congresso · Sábado, noite',
    link: 'https://photos.app.goo.gl/RWtUFMcq3sTkWV4o6',
    capa: SabadoNoite2024,
  },
  {
    ano: 2024,
    titulo: 'Congresso · Domingo, manhã',
    link: 'https://photos.app.goo.gl/9kbXsXg54VidQPoG7',
    capa: DomingoManha2024,
  },
  {
    ano: 2024,
    titulo: 'Congresso · Domingo, noite',
    link: 'https://photos.app.goo.gl/tRpkUzQvevosJk7e6',
    capa: DomingoNoite2024,
  },
  {
    ano: 2024,
    titulo: 'Congresso · Segunda, noite',
    link: 'https://photos.app.goo.gl/bobHoXd7EHnzrpYv7',
    capa: SegundaNoite2024,
  },
  {
    ano: 2024,
    titulo: 'Congresso · Terça, manhã',
    link: 'https://photos.app.goo.gl/d2KqbwSYuUrZB9Cg9',
    capa: TercaManha2024,
  },
  {
    ano: 2024,
    titulo: 'Congresso · Terça, noite',
    link: 'https://photos.app.goo.gl/ZFeVpTXJs6ggerFo6',
    capa: TercaNoite2024,
  },
  {
    ano: 2024,
    titulo: 'Clama',
    link: 'https://photos.app.goo.gl/g5C9y3Vb9BiKJ1eFA',
    capa: Clama2024,
  },
  {
    ano: 2024,
    titulo: 'Consagração',
    link: 'https://photos.app.goo.gl/1rXRd77zbKLJWWqs8',
    capa: Consagracao2024,
  },
  {
    ano: 2024,
    titulo: 'Vigília',
    link: 'https://photos.app.goo.gl/aQAfgkwKxAMGsLrJ7',
    capa: Vigilia2024,
  },
  {
    ano: 2023,
    titulo: 'Congresso',
    link: 'https://photos.app.goo.gl/SomMJv6GLrXNFbsT8',
    capa: Congresso2023,
  },
];

export type AnoDeAlbuns = { ano: number; albuns: Album[] };

export const albunsPorAno: AnoDeAlbuns[] = [...new Set(albuns.map((album) => album.ano))]
  .sort((a, b) => b - a)
  .map((ano) => ({ ano, albuns: albuns.filter((album) => album.ano === ano) }));
