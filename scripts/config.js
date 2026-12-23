/**
 * VANTORA DIGITAL / PRODUÇÃO 03 — Configuração Centralizada
 * Cliente: Layane Santos Nails Designer • Abadia, Uberaba – MG
 *
 * IMPORTANTE (Prévia Gratuita Demonstrativa):
 * - Nenhum telefone, endereço completo, horário ou depoimento fictício foi inserido.
 * - Enquanto `whatsapp.numero` estiver vazio, o canal funcional permanece o Instagram oficial.
 * - Para publicação oficial após aprovação, basta preencher os campos reservados e
 *   desativar `modoDemonstracao`.
 */
window.LAYANE_CONFIG = {
  modoDemonstracao: true,
  producao: {
    agencia: 'Vantora Digital',
    lote: 'Produção 03',
    rotulo: 'Prévia Demonstrativa',
  },
  profissional: {
    nome: 'Layane Santos',
    marca: 'Layane Santos Nails Designer',
    posicionamento: 'Especialista em unhas impecáveis',
    localizacaoConfirmada: 'Abadia — Uberaba, Minas Gerais',
    enderecoCompleto: '', // Reservado — preencher somente após confirmação da cliente
    horarioAtendimento: '', // Reservado — preencher somente após confirmação da cliente
  },
  instagram: {
    usuario: '@layanesantosnails',
    url: 'https://www.instagram.com/layanesantosnails/',
  },
  agendamento: {
    // "instagram" (canal funcional confirmado) | "whatsapp" (ativar após confirmação do número)
    canalAtivo: 'instagram',
    whatsapp: {
      numero: '', // Ex.: "5534999999999" — deixar vazio até confirmação oficial
      mensagemPadrao:
        'Olá, Layane! Vi seu site e gostaria de consultar horários disponíveis para atendimento.',
    },
  },
};
