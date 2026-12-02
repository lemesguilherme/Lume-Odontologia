// Contato da clínica — ÚNICO lugar para trocar WhatsApp, telefone, e-mail e horário.

// TROCAR: número real no formato internacional, só dígitos (55 + DDD + número).
// Placeholder propositalmente inválido para não colidir com nenhum número real.
export const WHATSAPP_NUMERO = '5500000000000';

// TROCAR: mensagem pré-preenchida ao abrir o WhatsApp.
export const WHATSAPP_MENSAGEM = 'Olá! Vim pelo site da Lume e gostaria de agendar uma avaliação.';

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAGEM)}`;

// TROCAR: telefone fixo. Placeholder inválido de propósito (não colide com número real).
export const TELEFONE_EXIBICAO = '(00) 0000-0000';
export const TELEFONE_LINK = 'tel:+550000000000';

// TROCAR: e-mail. example.com é domínio reservado para exemplos (não pertence a ninguém).
export const EMAIL = 'contato@example.com';

// TROCAR: horário de funcionamento (Agendamento, Localização, Rodapé e dados estruturados).
// `dias`/`horas` = o que aparece na tela. `diasSemana`/`abre`/`fecha` = formato de máquina
// para o JSON-LD (schema.org). Ao trocar, mude os dois juntos.
export const HORARIOS = [
  {
    dias: 'Segunda a sexta',
    horas: '9h às 19h',
    diasSemana: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    abre: '09:00',
    fecha: '19:00',
  },
  { dias: 'Sábado', horas: '9h às 13h', diasSemana: ['Saturday'], abre: '09:00', fecha: '13:00' },
];

// TROCAR: endereço. Provisório de propósito — número 000 e CEP 00000-000 não existem,
// então não colide com nenhuma clínica real. Campos separados para servir à tela
// ("Cidade/UF", "CEP 00000-000") e aos dados estruturados.
export const ENDERECO = {
  rua: 'Rua das Acácias, 000, sala 00',
  bairro: 'Jardim Central',
  cidade: 'Cidade',
  uf: 'UF',
  cep: '00000-000',
};

// TROCAR: o que o Google Maps deve buscar. Hoje aponta para um ponto genérico (centro
// de uma cidade), só para o mapa aparecer. Para trocar: coloque aqui o endereço real
// completo (ex.: 'Rua X, 123 - Bairro, Cidade - UF') — o mapa e o "Como chegar" se ajustam.
export const MAPA_CONSULTA = 'Praça da Sé, São Paulo - SP';

// Mapa incorporado sem chave de API (formato público "output=embed") e rota no Google Maps.
export const MAPA_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(MAPA_CONSULTA)}&output=embed`;
export const COMO_CHEGAR_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAPA_CONSULTA)}`;
// Abre o local no Google Maps (fallback do mapa sem JavaScript).
export const MAPA_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAPA_CONSULTA)}`;
