// Conteúdo local, usado enquanto o Sanity não estiver configurado.
// Regra: nada aqui inventa fatos. Onde falta informação, o campo é null
// (o site mostra "a confirmar") ou o texto é marcado como provisório.
import { localImage as img } from "./media";
import type { SiteContent } from "./types";

export const localContent: SiteContent = {
  hero: {
    tagline: "Música ao vivo para os instantes que vocês vão querer lembrar devagar.",
    intro:
      "Voz e instrumentos para casamentos, formaturas, batismos e celebrações em Aracaju, Sergipe.",
    media: img("hero", "João, Mariana, Augusto e Emerson", "retrato vertical dos quatro, luz de fim de tarde, para a abertura do site"),
    video: null,
  },

  statement:
    "Música de cerimônia não é fundo. É o que faz o tempo desacelerar quando a porta se abre.",

  about: {
    title: "Quatro nomes, um acorde.",
    paragraphs: [
      "O Grupo Dolce Amore é formado por João, Mariana, Augusto e Emerson, que cantam e tocam em casamentos, cerimônias e eventos em Aracaju, Sergipe.",
      "Aqui entra a história do grupo: como os quatro se encontraram, de onde vem o nome e o que guia a escolha de cada música. Este texto será escrito com a voz de vocês.",
    ],
    provisional: true,
    group: img("grupo", "João, Mariana, Augusto e Emerson juntos", "os quatro juntos, plano aberto, com os instrumentos"),
    members: [
      { id: "joao", name: "João", initial: "J", role: "Violão e baixo", bio: null, photo: img("joao", "Retrato de João", "retrato de João com o violão ou o baixo") },
      { id: "mariana", name: "Mariana", initial: "M", role: "Voz", bio: null, photo: img("mariana", "Retrato de Mariana", "retrato de Mariana cantando") },
      { id: "augusto", name: "Augusto", initial: "A", role: "Saxofone e voz", bio: null, photo: img("augusto", "Retrato de Augusto", "retrato de Augusto com o saxofone") },
      { id: "emerson", name: "Emerson", initial: "E", role: "Piano", bio: null, photo: img("emerson", "Retrato de Emerson", "retrato de Emerson ao piano") },
    ],
  },

  occasions: [
    "Casamentos",
    "Formaturas",
    "Batismos",
    "Aniversários",
    "Bodas e renovação de votos",
    "Noivados e pedidos",
    "Missas e celebrações religiosas",
    "Eventos corporativos",
  ],

  moments: [
    {
      id: "cerimonias",
      title: "Cerimônias de casamento",
      marking: "adagio",
      markingMeaning: "devagar, com calma",
      text: "Da entrada dos padrinhos à saída dos noivos, cada passo tem seu tempo. A música marca as entradas, sustenta o silêncio dos votos e deixa a emoção acontecer sem pressa.",
      photo: img("cerimonia", "Cerimônia de casamento com música ao vivo", "o grupo tocando durante uma cerimônia, convidados de costas"),
    },
    {
      id: "momentos-especiais",
      title: "Momentos especiais",
      marking: "cantabile",
      markingMeaning: "como quem canta",
      text: "Um pedido, uma renovação de votos, um aniversário de casamento, um jantar a dois. Momentos pequenos pedem música de perto, no volume de uma conversa.",
      photo: img("momentos", "Música em um momento íntimo", "detalhe de mãos e instrumento, ambiente íntimo"),
    },
    {
      id: "eventos",
      title: "Eventos e celebrações",
      marking: "vivace",
      markingMeaning: "vivo, animado",
      text: "Formaturas, batismos, aniversários, recepções e coquetéis: a música acolhe os convidados, acompanha a conversa e segue a noite até o último brinde.",
      photo: img("eventos", "Música ao vivo em uma celebração", "o grupo em uma recepção à noite, luzes quentes"),
    },
  ],

  steps: [
    { title: "A primeira conversa", text: "Vocês contam a data, o local e como imaginam o momento." },
    { title: "A proposta", text: "Indicamos a formação e o roteiro musical para a ocasião, com os valores." },
    { title: "O repertório", text: "Escolhemos juntos a música de cada entrada, com tempo para ouvir e ajustar." },
    { title: "O dia", text: "A música segue o roteiro combinado, em sintonia com o cerimonial." },
  ],

  gallery: [
    { photo: img("galeria-01", "Apresentação do Grupo Dolce Amore", "os quatro em cena, vertical") },
    { photo: img("galeria-02", "Cerimônia ao ar livre", "cerimônia ao ar livre, plano aberto") },
    { photo: img("galeria-03", "Detalhe de instrumento", "detalhe de instrumento, quadrado") },
    { photo: img("galeria-04", "Mariana cantando", "Mariana cantando, vertical") },
    { photo: img("galeria-05", "Recepção à noite", "recepção à noite, horizontal") },
    { photo: img("galeria-06", "Bastidores antes da cerimônia", "bastidores, afinação antes de entrar") },
    { photo: img("galeria-07", "Convidados durante a música", "convidados ouvindo, horizontal") },
    { photo: img("galeria-08", "Saída dos noivos", "saída dos noivos com o grupo ao fundo") },
  ],

  videos: [
    { id: "apresentacao", title: "Vídeo de apresentação", youtubeId: null, thumbnail: img("video-01", "Capa do vídeo de apresentação", "frame do vídeo de apresentação") },
    { id: "cerimonia", title: "Trecho de cerimônia", youtubeId: null, thumbnail: img("video-02", "Capa do trecho de cerimônia", "frame de uma entrada") },
    { id: "recepcao", title: "Trecho de recepção", youtubeId: null, thumbnail: img("video-03", "Capa do trecho de recepção", "frame da recepção") },
  ],

  repertoire: {
    intro:
      "O repertório se organiza pelos momentos da cerimônia e da festa. A lista oficial está em preparação; enquanto isso, a conversa começa pelas músicas que já fazem parte da história de vocês.",
    groups: [
      { id: "padrinhos", title: "Entrada dos padrinhos", description: "Abre a cerimônia e acalma o salão.", songs: [] },
      { id: "noivo", title: "Entrada do noivo", description: "Firmeza e expectativa, no passo de quem espera.", songs: [] },
      { id: "noiva", title: "Entrada da noiva", description: "O momento que todo mundo se vira para ver.", songs: [] },
      { id: "aliancas", title: "Alianças e votos", description: "Suave, por baixo das palavras.", songs: [] },
      { id: "assinaturas", title: "Assinaturas", description: "Leve, para o tempo dos papéis e dos abraços.", songs: [] },
      { id: "saida", title: "Saída dos noivos", description: "A primeira música de casados.", songs: [] },
      { id: "recepcao", title: "Recepção e coquetel", description: "Para receber, conversar e brindar.", songs: [] },
    ],
  },

  testimonials: [],

  contact: {
    instagram: "grupodolceamore",
    whatsapp: null,
    email: null,
    city: "Aracaju",
    state: "Sergipe",
  },

  seo: {
    title: "Grupo Dolce Amore | Música ao vivo para casamentos em Aracaju",
    description:
      "João, Mariana, Augusto e Emerson: música ao vivo para casamentos, formaturas, batismos e celebrações em Aracaju, Sergipe. Solicite um orçamento.",
  },
};
