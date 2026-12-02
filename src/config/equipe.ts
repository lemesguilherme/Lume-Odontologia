// Equipe da clínica — ÚNICO lugar para trocar nome, especialidade, CRO e frase das dentistas.
// Alimenta a seção Equipe, a "Responsável técnica" do Rodapé e os dados estruturados (seo.ts).
//
// `foto` = sufixo do arquivo em src/assets/img/equipe-<foto>.png (ou .jpg/.jpeg/.webp).
// Sem o arquivo, a seção mostra a moldura greige vazia.

export interface Dentista {
  foto: string;
  nome: string;
  especialidade: string; // como aparece na tela (começa com maiúscula)
  cro: string;
  frase: string; // a linha de "humanidade" abaixo do CRO
  alt: string; // texto alternativo da foto
}

export const DENTISTAS: Dentista[] = [
  {
    foto: 'marina',
    nome: 'Dra. Marina Bianchi', // TROCAR
    especialidade: 'Clínica geral e estética', // TROCAR
    cro: 'CRO-XX XXXXX', // TROCAR — nunca inventar número real
    frase: 'Explica cada etapa com o exame na tela. Com ela, pode perguntar à vontade.', // TROCAR
    alt: 'Dra. Marina Bianchi no consultório da Lume', // TROCAR
  },
  {
    foto: 'helena',
    nome: 'Dra. Helena Vasquez', // TROCAR
    especialidade: 'Ortodontia e alinhadores', // TROCAR
    cro: 'CRO-XX XXXXX', // TROCAR — nunca inventar número real
    frase: 'Planeja cada alinhamento com calma e acompanha de perto, consulta a consulta.', // TROCAR
    alt: 'Dra. Helena Vasquez no consultório da Lume', // TROCAR
  },
];

// TROCAR: responsável técnica exibida no Rodapé (exigência legal em anúncio odontológico).
export const RESPONSAVEL_TECNICA = DENTISTAS[0];
