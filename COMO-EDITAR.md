# Como editar o site (sem precisar programar)

Toda alteração é feita direto no GitHub, pelo navegador. Quando você salva, a Vercel atualiza o site sozinha em cerca de 1 minuto.

## O jeito de editar qualquer arquivo

1. Entre em github.com e abra o repositório **pronto-remocoes-cursos**.
2. Clique no arquivo que quer mudar (veja a tabela abaixo).
3. Clique no **lápis** (✏️ "Edit this file"), no canto direito acima do texto.
4. Faça a alteração.
5. Clique no botão verde **Commit changes...** e depois em **Commit changes** de novo.
6. Espere 1 minuto e atualize o site.

Se algo der errado, não se preocupe: o GitHub guarda todas as versões. Em **History** dá para ver e voltar qualquer mudança.

## Onde fica cada coisa

| Quero mudar... | Arquivo | O que fazer |
|---|---|---|
| WhatsApp, telefone, e-mail, endereço | `config.js` | Troque o que está entre aspas |
| Mensagem que já vem escrita no WhatsApp | `config.js` | Edite `mensagemPadrao` ou a `mensagem` de cada plano |
| Botão de um plano ir para um link de pagamento | `config.js` | Cole o link em `linkPagamento` do plano (ex.: link do Mercado Pago) |
| Número de avaliações no Google | `config.js` | Edite `totalAvaliacoesGoogle` |
| Depoimentos de clientes | `config.js` | Adicione em `depoimentos` (a seção só aparece quando tiver pelo menos um) |
| Fotos | `config.js` + pasta `img` | Veja abaixo |
| Textos, títulos, perguntas frequentes, itens dos planos | `index.html` | Use Ctrl+F para achar a frase e troque só o texto |
| Cores do site | `style.css` | As cores ficam no topo do arquivo (`--red`, `--navy`...) |

## Regras de ouro

- No `config.js`, mude **só o que está entre aspas**. Não apague aspas, vírgulas nem chaves `{ }`.
- No `index.html`, mude **só o texto que aparece no site**. Não mexa no que está entre `<` e `>`.
- WhatsApp no `config.js` vai só com números: 55 + DDD + número. Exemplo: `5512981024930`.

## Como trocar uma foto

1. No repositório, clique em **Add file** → **Upload files**.
2. Arraste a foto (de preferência .jpg, até 500 KB) e clique em **Commit changes**.
   Para criar a pasta `img`, antes de arrastar, escreva na caixa de nome do arquivo `img/` (ou envie a foto já com o nome `img/nome-da-foto.jpg`).
3. Abra o `config.js` e, em `fotos`, troque o endereço pela nova foto. Exemplo: `hero: "img/minha-foto.jpg",`

Hoje as fotos ainda são carregadas do site antigo. Envie suas próprias fotos para a pasta `img` assim que puder, para o site não depender dele.

## Como adicionar um depoimento

No `config.js`, dentro de `depoimentos: [ ]`, cole uma linha assim para cada avaliação real do Google:

```
{ nome: "Nome da pessoa", texto: "O que ela escreveu na avaliação." },
```
