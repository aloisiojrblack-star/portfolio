# Portfólio de Dados

Site estático, responsivo e sem dependências externas para apresentar três projetos:

- Precificação
- People Analytics 360
- Engenharia e Gestão Estratégica

O site foi construído com HTML, CSS e JavaScript puro. Isso permite publicá-lo gratuitamente no GitHub Pages sem servidor, banco de dados ou mensalidade.

## Personalização rápida

Abra o arquivo `config.js` e preencha:

- seu nome e suas iniciais;
- localização e e-mail;
- links do GitHub e LinkedIn;
- link de cada projeto.

Enquanto um link estiver vazio, o site exibe uma mensagem amigável em vez de levar o visitante a uma página inexistente.
O card de Engenharia e Gestão Estratégica exibe **Em desenvolvimento** até você preencher `projetos.engenharia` em `config.js`.

Os textos dos projetos ficam no arquivo `index.html`. Procure pelos títulos **Precificação**, **People Analytics 360** e **Engenharia e Gestão Estratégica** para ajustar descrições e tecnologias.

## Visualizar no computador

Você pode abrir `index.html` diretamente no navegador. Para testar como um site local, execute nesta pasta:

```powershell
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Publicar gratuitamente no GitHub Pages

1. Crie um repositório **público** no GitHub, por exemplo `portfolio`.
2. Envie os arquivos desta pasta para a raiz do repositório, preservando as pastas `assets/` e `docs/`.
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main`, a pasta `/(root)` e clique em **Save**.
6. Aguarde a publicação. O endereço normalmente será `https://SEU-USUARIO.github.io/portfolio/`.

Se o repositório se chamar exatamente `SEU-USUARIO.github.io`, o endereço será `https://SEU-USUARIO.github.io/`.

Para incluir os READMEs em um portfólio já publicado, envie os arquivos atualizados `index.html` e `styles.css` junto com a pasta `docs/` inteira para a raiz do repositório e confirme as mudanças na branch de publicação.

## Estrutura

```text
.
├── index.html   # conteúdo e estrutura da página
├── styles.css   # identidade visual e responsividade
├── config.js    # dados pessoais e links
├── script.js    # menu, animações e configuração dos links
├── assets/      # capturas dos três projetos
├── docs/        # READMEs dos três projetos e suas imagens
└── README.md    # instruções
```

## Segurança e privacidade

- O site não coleta dados e não usa cookies.
- Não coloque senhas, tokens, documentos pessoais ou chaves de API no repositório.
- Publique apenas e-mail e telefone profissionais que você aceita deixar visíveis.
- Para receber mensagens sem divulgar seu e-mail, considere um formulário externo com proteção contra spam.
- Ative autenticação em dois fatores na conta do GitHub.

## Licença e conteúdo

O layout desta pasta foi criado como uma identidade original para este portfólio. Substitua os textos de exemplo por informações verdadeiras sobre seus projetos antes de publicar.
