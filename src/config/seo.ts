// SEO e dados estruturados — ÚNICO lugar para trocar textos de compartilhamento e o JSON-LD.
// Dados de contato vêm de ./contato.ts (não redigitar).
import { TELEFONE_LINK, EMAIL, ENDERECO, HORARIOS } from './contato';
import { DENTISTAS } from './equipe';

// TROCAR: incluir "em [cidade]" pra SEO local — "dentista em [cidade]" é a busca que mais
// converte para clínica. Preencha com a cidade real (ex.: 'Campinas'). Vazio = versão sem cidade.
// Ao preencher, confira os limites: title ~60 caracteres, description 150–160.
const CIDADE_SEO = '';

// TROCAR: título da aba e dos resultados de busca (~60 caracteres).
export const SEO_TITULO = CIDADE_SEO
  ? `Dentista em ${CIDADE_SEO} | Lume Odontologia`
  : 'Lume Odontologia | Odontologia clara, do orçamento ao sorriso';

// TROCAR: descrição dos resultados de busca (150–160 caracteres).
export const SEO_DESCRICAO = CIDADE_SEO
  ? `Clínica odontológica em ${CIDADE_SEO}, com orçamento por escrito e sem surpresa. Clínica geral, estética, ortodontia, implante e prevenção. Agende pelo WhatsApp.`
  : 'Clínica odontológica com orçamento por escrito e sem surpresa. Clínica geral, estética, ortodontia, implante e prevenção. Agende sua avaliação pelo WhatsApp.';

// robots.txt: public/robots.txt (liberado, sem linha "Sitemap" — ela exige URL absoluta).
// No deploy, quando o domínio existir: criar o sitemap e acrescentar ao robots.txt
//   Sitemap: https://<domínio>/sitemap.xml
// Para uma página única, o sitemap é opcional (o Google indexa pela própria URL).

// TROCAR: texto que aparece quando o link é compartilhado (WhatsApp, Instagram, LinkedIn).
export const OG_TITULO = 'Lume Odontologia';
export const OG_DESCRICAO =
  'Você sai da avaliação sabendo o que precisa ser feito, quanto custa e quanto tempo leva. Agende pelo WhatsApp.';

// TROCAR: imagem de compartilhamento (public/og-lume.jpg em 1200×630 px, JPG < 300 KB).
export const OG_IMAGEM = { caminho: '/og-lume.jpg', largura: 1200, altura: 630, alt: 'Recepção da Lume Odontologia' };

// Dados estruturados (schema.org) — tipo Dentist, que já é LocalBusiness e MedicalBusiness.
// De fora de propósito: avaliações (o Google proíbe notas autoatribuídas em LocalBusiness)
// e CRO (identificador placeholder não serve ao Google).
export function schemaClinica(site?: URL) {
  const url = site?.href;
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: 'Lume Odontologia', // TROCAR
    description: SEO_DESCRICAO,
    ...(url && { url, '@id': `${url}#clinica`, image: new URL(OG_IMAGEM.caminho, site).href }),
    telephone: TELEFONE_LINK.replace('tel:', ''),
    email: EMAIL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: ENDERECO.rua,
      addressLocality: ENDERECO.cidade,
      addressRegion: ENDERECO.uf,
      postalCode: ENDERECO.cep,
      addressCountry: 'BR',
    },
    openingHoursSpecification: HORARIOS.map(({ diasSemana, abre, fecha }) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: diasSemana,
      opens: abre,
      closes: fecha,
    })),
    medicalSpecialty: 'https://schema.org/Dentistry',
    // Especialidades = os cards da seção Serviços. TROCAR se os serviços mudarem.
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Tratamentos',
      itemListElement: [
        'Clínica geral',
        'Estética dental (lentes de contato dental, facetas e clareamento)',
        'Ortodontia e alinhadores',
        'Implante dentário',
        'Prevenção e limpeza',
      ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
    },
    // As sócias da seção Equipe (dados em ./equipe.ts).
    employee: DENTISTAS.map(({ nome, especialidade }) => ({
      '@type': 'Person',
      name: nome,
      jobTitle: `Dentista: ${especialidade.charAt(0).toLowerCase()}${especialidade.slice(1)}`,
    })),
    currenciesAccepted: 'BRL',
  };
}
