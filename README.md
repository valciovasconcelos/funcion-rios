# Exercício 2: Sistema de Gerenciamento de Funcionários

Este projeto implementa um sistema simples de gerenciamento de funcionários usando TypeScript. A aplicação atende aos requisitos do departamento de RH para cadastrar funcionários, atualizar salários e consultar informações, utilizando os princípios de Orientação a Objetos (classes, encapsulamento e tipagem).

## Estrutura do Projeto

- `sistema.ts`: Arquivo principal contendo a implementação das classes `Funcionario` e `Empresa`, além das funções de teste simulando as operações solicitadas.

## Pré-requisitos

Para executar este código, você precisará ter o [Node.js](https://nodejs.org/) instalado em seu computador. O Node.js inclui a ferramenta `npx`, que facilita a execução de arquivos TypeScript sem a necessidade de uma compilação manual.

## Como Executar o Programa

No terminal (como o do VS Code), navegue até a pasta do projeto onde está o arquivo `sistema.ts` (`c:\Users\Unifan\Downloads\at2`) e execute o comando abaixo:

```bash
npx ts-node sistema.ts
```

*(Observação: Se for a primeira vez utilizando o comando, o npx perguntará se pode instalar o pacote `ts-node` temporariamente. Basta pressionar "Enter" ou "y" para aceitar).*

## Testes Realizados

Ao rodar o sistema, ele executará as seguintes ações automaticamente para validar as regras de negócio:

1. **Cadastro**: 3 funcionários são instanciados e salvos com sucesso na lista da `Empresa`.
2. **Atualização de Salário**: 
   - O sistema altera o salário da matrícula `102` com sucesso.
   - O sistema tenta alterar o salário da matrícula `999` (inexistente), exibindo no console um aviso de erro (tratamento).
3. **Consulta de Funcionário**:
   - As informações do funcionário `101` são consultadas e apresentadas de forma clara no console.
   - O sistema tenta consultar a matrícula `999` e lida corretamente com o retorno `undefined`.
