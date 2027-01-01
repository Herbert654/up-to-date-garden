# 🌱 Horta em Dia

Uma aplicação web simples, gratuita e de código aberto para organizar os cuidados com uma horta doméstica. Cadastre plantas, defina um intervalo estimado de rega e acompanhe quais precisam de atenção.

> **Estado do projeto:** versão inicial (MVP). Este repositório ainda não possui métricas de uso, downloads ou uma comunidade de contribuidores. Esses indicadores só devem ser informados quando existirem dados reais.

## O que já funciona

- Cadastro de plantas, categoria, intervalo estimado e data da última rega.
- Resumo de plantas cadastradas, plantas que precisam de água e plantas em dia.
- Filtro por situação.
- Registro de rega com um clique e exclusão de plantas.
- Salvamento local no navegador usando `localStorage`.
- Interface responsiva, em português e sem dependências externas.

## Como executar

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` em um navegador moderno.
3. Cadastre uma planta para começar.

Também é possível publicar gratuitamente com o GitHub Pages: nas configurações do repositório, abra **Pages**, escolha a branch principal e a pasta `/ (root)` como origem e salve.

## Privacidade e limitações

- Os dados ficam no armazenamento local do navegador e não são enviados a um servidor.
- Limpar os dados do navegador pode apagar os registros.
- O aplicativo não envia notificações nem sincroniza dados entre dispositivos.
- O intervalo de rega é apenas uma estimativa configurada pela pessoa usuária. Necessidades reais variam conforme espécie, clima, solo, vaso e exposição ao sol. Verifique a umidade do solo antes de regar.

## Como contribuir

Contribuições são bem-vindas! Leia [CONTRIBUTING.md](CONTRIBUTING.md), abra uma issue para discutir uma mudança maior e envie um pull request com uma descrição clara e testes manuais realizados.

Ideias para próximas versões:

- Histórico de regas.
- Exportação e importação dos dados.
- Mais opções de acessibilidade.
- Testes automatizados.
- Traduções para outros idiomas.

## Licença

Distribuído sob a licença MIT. Consulte [LICENSE](LICENSE).
