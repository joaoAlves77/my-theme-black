# All Black

Tema preto para o Google Chrome, com nova guia em tela cheia, relógio, busca e atalhos.

O projeto tem duas partes:

- **Tema** (`manifest.json`): deixa a interface do Chrome toda preta.
- **Nova guia** (`nova-guia/`): substitui a página de nova aba e deixa os resultados do Google com fundo preto.

## Antes e depois

| Antes | Depois |
| --- | --- |
| ![Antes: nova guia padrão do Google](docs/antes.jpg) | ![Depois: nova guia All Black](docs/depois.jpg) |

## Baixar o projeto

1. Abra [https://github.com/joaoAlves77/my-theme-black](https://github.com/joaoAlves77/my-theme-black).
2. Clique em **Code** e depois em **Download ZIP**.
3. Extraia o ZIP em uma pasta fácil de achar, por exemplo `Documentos/my-theme-black`.

Deixe essa pasta no computador. O Chrome lê os arquivos direto dela.

## Colocar no Google Chrome

1. Abra o Google Chrome.
2. Na barra de endereço, digite `chrome://extensions` e aperte Enter.
3. No canto superior direito, ative o **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação**.
5. Selecione a pasta `my-theme-black` (a pasta de fora, onde está o `manifest.json` do tema) e confirme.
6. Clique de novo em **Carregar sem compactação**.
7. Agora selecione a pasta `nova-guia` (a de dentro) e confirme.

Pronto. Abra uma nova guia: deve aparecer o relógio, a busca e os atalhos. Pesquise qualquer coisa no Google para ver o fundo preto nos resultados.

Se o Chrome mostrar um aviso de extensões em modo desenvolvedor, pode manter. Isso aparece porque o tema foi carregado pela pasta, e não pela Chrome Web Store.

## Colocar a foto que você quiser

A foto da nova guia fica em `nova-guia/car.jpg`.

1. Escolha a foto que você quer usar.
2. Renomeie o arquivo para `car.jpg`.
3. Copie esse arquivo para a pasta `nova-guia` e substitua o `car.jpg` que já está lá.
4. Volte em `chrome://extensions`.
5. No card **Nova Guia**, clique no ícone de recarregar (a seta circular).
6. Abra uma nova guia para ver a foto nova.

Dicas:

- Prefira uma foto larga, de paisagem. Ela preenche a tela inteira.
- Se a sua foto for `.png` ou `.webp`, pode usar do mesmo jeito: coloque o arquivo na pasta `nova-guia` e, em `nova-guia/style.css`, troque `car.jpg` pelo nome do seu arquivo. Depois recarregue a extensão **Nova Guia**.
- Não apague a pasta do projeto depois de instalar. Se mover ou apagar, o Chrome perde o tema e a nova guia.

## Atalhos

Os atalhos padrão são YouTube, LinkedIn e GitHub. Na própria nova guia dá para criar, remover e guardar os seus.
