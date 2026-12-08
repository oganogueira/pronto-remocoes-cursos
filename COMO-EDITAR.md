# Como editar o site (sem precisar programar)

O site inteiro está em um único arquivo, o `index.html`, e as fotos ficam na pasta `img`.
Toda alteração é feita direto no GitHub, pelo navegador. Quando você salva, a Vercel atualiza o site sozinha em cerca de 1 minuto.

## O jeito de editar

1. Entre em github.com e abra o repositório **pronto-remocoes-cursos**.
2. Clique em `index.html`.
3. Clique no **lápis** (✏️ "Edit this file"), no canto direito acima do texto.
4. Aperte **Ctrl+F** e procure a frase que quer mudar.
5. Troque só o texto. Não mexa no que está entre `<` e `>`.
6. Clique no botão verde **Commit changes...** e depois em **Commit changes** de novo.
7. Espere 1 minuto e atualize o site.

Se algo der errado, o GitHub guarda todas as versões. Em **History** dá para ver e voltar qualquer mudança.

## Atalhos

| Quero mudar... | Procure no index.html por | O que fazer |
|---|---|---|
| Número do WhatsApp | `WHATSAPP` | Troque o número entre aspas (55 + DDD + número, só dígitos) |
| Mensagem que já vem escrita no WhatsApp | `data-msg=` | Troque o texto entre aspas logo depois |
| Telefone do rodapé | `99687-8134` | Troque pelo número desejado |
| Endereço | `Rua Amsterdã` | Troque o texto |
| Títulos, textos, planos, perguntas | a própria frase | Troque o texto |
| Cores | `#063775` (azul) e `#e53030` (vermelho) | Troque o código da cor |

## Como trocar uma foto

O jeito mais fácil é enviar a foto nova **com o mesmo nome** da antiga:

1. Abra a pasta `img` no repositório.
2. Clique em **Add file** → **Upload files**.
3. Arraste a foto nova, já renomeada igual à antiga (ex.: `hero-rcp.jpg`), e clique em **Commit changes**. Ela substitui a anterior.

Fotos atuais: `hero-rcp.jpg` (topo), `equipe-rcp.jpg`, `turma-empresa.jpg`, `dea.jpg`, `imobilizacao.jpg`, `ambulancia-pronto.jpg`, `logo-pronto.jpg`.
Prefira .jpg com até 500 KB.
