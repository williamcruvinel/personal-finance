# Personal Finance

Aplicativo mobile de finanças pessoais para registrar transações, acompanhar o saldo e gerenciar seu histórico financeiro. Desenvolvido com React Native e Expo, funciona em Android, iOS e Web.

## Funcionalidades

- **Identificação do usuário** — informe seu nome na primeira abertura; o dado é salvo localmente de forma segura
- **Saldo em tempo real** — cálculo automático com base em todas as transações registradas
- **Cadastro de transações** — descrição, valor e data/hora opcional
- **Transações recentes** — visão rápida das 5 últimas movimentações na tela inicial
- **Histórico completo** — listagem de todas as transações em aba dedicada
- **Detalhes da transação** — visualizar, editar ou excluir uma transação específica
- **Persistência local** — dados armazenados no dispositivo com AsyncStorage e SecureStore

## Tecnologias

| Camada | Tecnologia |
| --- | --- |
| Framework | [Expo](https://expo.dev) ~53 |
| UI | [React Native](https://reactnative.dev) 0.79 + [React](https://react.dev) 19 |
| Navegação | [Expo Router](https://docs.expo.dev/router/introduction/) (file-based routing) |
| Linguagem | TypeScript |
| Estado | React Context API |
| Armazenamento | AsyncStorage (transações) · SecureStore (identidade do usuário) |
| Ícones | FontAwesome via `@expo/vector-icons` |

## Pré-requisitos

- [Node.js](https://nodejs.org/) (LTS recomendado)
- npm ou yarn
- Para Android: [Android Studio](https://developer.android.com/studio) com emulador ou dispositivo físico
- Para iOS (macOS): [Xcode](https://developer.apple.com/xcode/) com simulador ou dispositivo físico
- [Expo Go](https://expo.dev/go) (opcional, para testes rápidos sem build nativo)

## Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd finance-app

# Instale as dependências
npm install
```

## Executando o projeto

```bash
# Inicia o servidor de desenvolvimento
npm start
```

Com o servidor ativo, você pode:

- Pressionar `a` para abrir no emulador Android
- Pressionar `i` para abrir no simulador iOS
- Escanear o QR Code com o Expo Go
- Pressionar `w` para abrir no navegador

Scripts adicionais:

```bash
npm run android   # Build e execução nativa no Android
npm run ios       # Build e execução nativa no iOS
npm run web       # Executa no navegador
npm run lint      # Executa o ESLint
```

## Estrutura do projeto

```
finance-app/
├── app/                        # Rotas (Expo Router)
│   ├── (tabs)/
│   │   ├── index.tsx           # Tela inicial (saldo + transações recentes)
│   │   ├── transactions.tsx    # Listagem completa de transações
│   │   └── _layout.tsx         # Layout das abas
│   ├── transactions/
│   │   └── [id].tsx            # Detalhe, edição e exclusão de transação
│   └── _layout.tsx             # Layout raiz e provider de contexto
├── components/
│   ├── button/                 # Botão reutilizável
│   ├── transaction-modal/      # Modal de criação/edição de transação
│   └── transactionListItem/    # Item da lista de transações
├── contexts/
│   └── TransectionsContext.tsx # Estado global das transações
├── entities/
│   └── transactions.ts         # Tipagem da entidade Transaction
├── hooks/
│   └── useTransactios.ts       # Hook de acesso ao contexto
├── styles/
│   └── global.ts               # Estilos globais
└── utils/
    └── formateDate.ts          # Formatação de datas
```

## Fluxo da aplicação

```
Identificação → Tela Inicial → Adicionar transação
                    ↓
              Transações recentes → Detalhe da transação → Editar / Excluir
                    ↓
              Aba Transações (histórico completo)
```

## Modelo de dados

Cada transação possui os seguintes campos:

```typescript
type Transaction = {
  id: string;
  description: string;
  amount: number;        // valores positivos (entrada) ou negativos (saída)
  referenceDate: Date;
};
```

O saldo exibido na tela inicial é a soma de todos os valores (`amount`) das transações cadastradas.

## Armazenamento local

| Chave | Serviço | Conteúdo |
| --- | --- | --- |
| `fin-app-id` | SecureStore | Nome do usuário |
| `fin-app-transaction` | AsyncStorage | Lista de transações (JSON) |

## Licença

Projeto privado.
