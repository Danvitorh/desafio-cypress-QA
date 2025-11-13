
#Projeto de Testes E2E com Cypress

Este projeto contém testes automatizados End-to-End (E2E) usando o Cypress para a aplicação lojaebac.ebaconline.art.br. O objetivo é garantir que os fluxos vitais da aplicação funcionem corretamente e que a manutenção do código seja facilitada.

#Pré-requisitos

Antes de começar, é necessário ter o Node.js e o npm (ou yarn) instalados na sua máquina.

1.Baixe e instale o Node.js https://nodejs.org/
2.Verifique se o Node.js e o npm estão corretamente instalados com os seguintes comandos:
   node -v
   npm -v

#Instalação

1.Clone este repositório para o seu computador:
   git clone https://github.com/Danvitorh/desafio-cypress-QA
   cd seu-repositorio

2.Instale as dependências do projeto:

   npm install
   
   Ou, caso utilize o yarn:

   yarn install

3.Instale o Cypress (caso não tenha sido instalado junto com as dependências):

   npx cypress install
 
#Como Executar os Testes
1.Para rodar os testes no modo interativo (onde você pode ver os testes sendo executados na interface gráfica do Cypress), use o seguinte comando:

   npx cypress open

   Isso abrirá a interface gráfica do Cypress onde você poderá clicar nos arquivos de teste (specs) para rodá-los.

2.Para rodar os testes no modo headless (sem a interface gráfica), use o comando abaixo:

   npx cypress run

   Isso executará todos os testes no terminal e gerará relatórios de execução.

#Configurações do Cypress
Capturas de Tela:O Cypress fará capturas de tela automaticamente após *todos os testes, usando o código no arquivo cypress/support/e2e.js.

#Cenários Escolhidos
Cadastro Usuário - Criação nova conta
Cadastro E-mail já cadastrado - Mensagem de erro
Validação Carrinho de Compras - Validação mensagem carrinho vazio
Validação Pagina Inicial - Produtos sugeridos
Validação Informações produto - Dados do produto e item fora de estoque

#Conclusão

Os cenários de teste foram escolhidos com base em fluxos essenciais e repetitivos da aplicação, que são cruciais para a experiência do usuário e para o bom funcionamento do sistema. Embora existam outros cenários que também poderiam ser testados, optei por esses fluxos principais, garantindo que os testes sejam reutilizáveis e de fácil manutenção no futuro.

A implementação do Cypress neste projeto garante que a aplicação seja monitorada de forma eficiente, com a possibilidade de detectar rapidamente falhas nos fluxos vitais.
