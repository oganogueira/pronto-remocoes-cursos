/* =====================================================================
   CONFIGURAÇÃO DO SITE
   Edite só este arquivo para trocar contatos, botões e números.
   Regra de ouro: mude apenas o que está ENTRE AS ASPAS "assim".
   ===================================================================== */
window.SITE_CONFIG = {

  /* ---------- CONTATOS ---------- */
  // WhatsApp que recebe os pedidos: só números, com 55 + DDD
  whatsapp: "5512981024930",
  whatsappExibicao: "(12) 98102-4930",
  telefone24h: "(12) 99687-8134",
  email: "comercial@prontoremocoesmed.com",
  siteEmpresa: "https://prontoremocoesmed.com",
  siteEmpresaTexto: "prontoremocoesmed.com",
  endereco: "Rua Amsterdã, 12 · São José dos Campos/SP",

  /* ---------- MENSAGENS DO WHATSAPP ----------
     Texto que já aparece escrito quando a pessoa clica no botão */
  mensagemPadrao: "Olá! Vim pelo site e quero um orçamento do Curso de Primeiros Socorros para a minha empresa.",
  mensagemAreaProtegida: "Olá! Vim pelo site e quero entender como funciona a Área Protegida para a minha empresa.",

  /* ---------- BOTÕES DOS FORMATOS ----------
     linkPagamento vazio ("")  -> o botão abre o WhatsApp pedindo orçamento.
     linkPagamento com um link -> o botão leva direto ao pagamento
     (Mercado Pago, Kiwify, Hotmart...). */
  planos: {
    essencial: {
      linkPagamento: "",
      mensagem: "Olá! Quero um orçamento do formato ESSENCIAL (4h) do Curso de Primeiros Socorros."
    },
    completo: {
      linkPagamento: "",
      mensagem: "Olá! Quero um orçamento do formato COMPLETO (8h) do Curso de Primeiros Socorros."
    },
    protegida: {
      linkPagamento: "",
      mensagem: "Olá! Quero conhecer o pacote EMPRESA PROTEGIDA (curso + Área Protegida)."
    }
  },

  /* ---------- FOTOS ----------
     Para trocar uma foto: envie a imagem para a pasta "img" do repositório
     e escreva aqui o caminho, por exemplo "img/hero-rcp.jpg". */
  fotos: {
    hero:        "https://pronto-remocoes-curso.vercel.app/img/hero-rcp.jpg",
    equipe:      "https://pronto-remocoes-curso.vercel.app/img/equipe-rcp.jpg",
    turma:       "https://pronto-remocoes-curso.vercel.app/img/turma-empresa.jpg",
    dea:         "https://pronto-remocoes-curso.vercel.app/img/dea.jpg",
    imobilizacao:"https://pronto-remocoes-curso.vercel.app/img/imobilizacao.jpg",
    ambulancia:  "https://pronto-remocoes-curso.vercel.app/img/ambulancia-pronto.jpg"
  },

  /* ---------- AVALIAÇÕES DO GOOGLE ----------
     Copie avaliações reais do Google da empresa. Enquanto a lista
     estiver vazia, a seção de depoimentos fica escondida.
     Modelo:  { nome: "Nome da pessoa", texto: "O que ela escreveu." }, */
  totalAvaliacoesGoogle: "130",
  depoimentos: [
  ]
};
