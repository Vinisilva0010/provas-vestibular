# Documentação do projeto: Provas para entrar na faculdade

## 1. Objetivo

Reunir num só lugar as informações das principais provas de entrada na faculdade no
Brasil (Enem, Fuvest, Unicamp, Unesp, UERJ, ITA, IME, UFRGS e UFPR): datas, como cada
prova funciona, o que elimina o candidato e os documentos oficiais. Toda informação
mostra o link da fonte oficial e o dia em que foi conferida.

## 2. Problema

As informações de cada vestibular ficam espalhadas em editais longos, em sites
diferentes, e mudam ao longo do ano. Sites que reúnem essas informações costumam ter
muita propaganda, não dizem de onde tiraram os dados e às vezes publicam datas
antigas ou chutadas. O estudante perde tempo e corre o risco de perder um prazo.

## 3. Público

Estudantes do ensino médio e quem já terminou e vai prestar vestibular, além de
professores e cursinhos que acompanham vários calendários ao mesmo tempo.

## 4. Funcionalidades

| Página | O que faz |
|---|---|
| Início | Próximas datas de todas as provas e as nove provas com plano de estudo |
| Provas | Lista com busca, filtro por estado e filtro de provas com plano |
| Página da prova | Visão geral, calendário, estrutura (fases, questões, eliminação, cotas) e documentos oficiais; baixa as datas para a agenda do celular |
| Plano de estudo | Divide as semanas até a prova em três etapas e distribui as horas por matéria conforme o peso de cada uma |
| Calendário | Todas as datas de todas as provas, com filtro por prova |
| Comparar | Até três provas lado a lado: taxa, vagas, fases, dias de prova e resultado |
| Calculadora | Com o número de acertos, aplica as regras de eliminação do edital (Fuvest, ITA, IME, UERJ, Unesp e UFRGS) |
| Fontes | Todos os links oficiais usados, por prova, com a data da conferência |
| API | Leitura pública dos dados em JSON (`/api/provas`) |
| llms.txt | Mapa do site em Markdown para assistentes de IA (`/llms.txt` e `/llms-full.txt`) |

Para aparecer no Google e nas respostas de IAs, cada página tem título, descrição,
endereço canônico e imagem de compartilhamento próprios. A página de cada prova tem a
seção "Perguntas frequentes", com as mesmas respostas também em dados estruturados
(FAQPage, Event e BreadcrumbList). Todas as respostas saem dos dados oficiais. O Google
deixou de mostrar o resultado especial de perguntas frequentes em 2026; para ele, o que
conta é o texto visível da seção. O llms.txt não é usado pela busca do Google e vai com
`noindex` para não aparecer como página repetida. A
verificação do Google Search Console e do Bing usa as variáveis
`PVB_GOOGLE_SITE_VERIFICATION` e `PVB_BING_SITE_VERIFICATION` na Vercel.

## 5. Tecnologias

- **Site:** Next.js 16, React 19, TypeScript e Tailwind CSS, hospedado na Vercel.
- **Banco de dados:** API REST da Technoworks (banco NoSQL de documentos).
- **Ferramenta de dados:** programa em Rust (`tools/pvb-data`) que valida, assina e
  envia os dados ao banco.
- **Validação:** Zod no site e as mesmas regras em Rust, com casos de teste em comum.
- **Testes:** Vitest (unitários), Playwright (navegador, tamanhos de computador e
  celular) e testes do Rust.

## 6. Arquitetura

```
arquivos JSON (pasta data)
        │  1. validar (regras de cada documento)
        ▼
ferramenta pvb-data (Rust)
        │  2. assinar cada documento e cada pacote (Ed25519)
        │  3. enviar um pacote por prova e um índice assinado
        ▼
banco Technoworks (REST)
        │  4. o site lê o índice e os pacotes
        ▼
site (Next.js) ── 5. confere todas as assinaturas com a chave pública
               ── 6. guarda as páginas prontas por um dia
```

A Technoworks não controla quem pode alterar cada documento. Por isso o site não
confia no que vem do banco: cada pacote é assinado com uma chave que só fica no
computador de quem publica, e o site confere a assinatura com a chave pública que está
no repositório. Um dado alterado no banco por outra pessoa é recusado.

## 7. Modelo de dados

O banco guarda dois tipos de item:

- **Índice:** lista dos pacotes publicados, com a assinatura de cada um.
- **Pacote de uma prova:** todos os documentos daquela prova, assinados.

Dentro de cada pacote há quatro tipos de documento:

| Documento | Conteúdo | Exemplo de identificador |
|---|---|---|
| `exam` | Nome, instituição, estados, formato, público, site oficial | `pvb-exam-fuvest` |
| `edition` | Um ano da prova: como funciona, vagas, taxa, documentos oficiais | `pvb-edition-fuvest-2027` |
| `event` | Uma data: inscrição, prova, gabarito, resultado, matrícula, com situação (oficial, anunciada ou ainda não divulgada) | `pvb-event-fuvest-2027-phase-1` |
| `structure` | Fases, matérias, número de questões, pontuação, eliminação e cotas | `pvb-structure-fuvest-2027` |

Todo documento tem `sourceName`, `sourceUrl` e `checkedAt` (de onde veio e quando foi
conferido). O link precisa ser de um domínio oficial da lista em
`config/official-domains.json`.

## 8. Regras de qualidade dos dados

1. Só entram informações de documentos oficiais (editais, manuais e páginas da
   instituição).
2. Data que ainda não saiu fica como "Ainda não divulgado", sem data.
3. Data anunciada pela instituição, mas que não pôde ser lida direto do documento
   oficial, fica como "Anunciado".
4. Os planos de estudo são análise do projeto, separados dos dados oficiais, e cada
   divisão de horas explica o motivo.

## 9. Testes

- Mais de 300 testes unitários, incluindo as regras de validação, as assinaturas, as
  datas no horário de Brasília, o plano de estudo, a comparação e a calculadora.
- 25 testes de navegador, rodados em tamanho de computador e de celular.
- Um teste confere que toda prova da pasta `data` passa também pelas regras do site.
- Tudo roda automaticamente no GitHub a cada envio de código.

## 10. Como rodar

```bash
npm ci
npm run dev:preview
```

O site abre em http://localhost:3000 com todas as provas da pasta `data`, sem precisar
do banco.

## 11. Limitações e próximos passos

- Os sites oficiais da UERJ e da Unesp não permitem leitura automática; algumas datas
  dessas provas foram conferidas em mais de uma fonte e marcadas como "Anunciado".
- Quando saírem os editais do ciclo seguinte (provas de 2027 para entrar em 2028),
  é preciso cadastrar as novas edições.
- Próximas provas a cadastrar: UFSC, as provas militares (AFA, EsPCEx e Escola Naval)
  e universidades com vestibular próprio, como Mackenzie e FGV.
