# 🏠 Sistema de Reservas de Propriedades - TDD

[![Tests](https://img.shields.io/badge/tests-67%20passed-brightgreen)](https://github.com)
[![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)](https://github.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-22.x-green)](https://nodejs.org/)

Sistema de reservas de propriedades desenvolvido com **Test-Driven Development (TDD)**, inspirado em plataformas como Airbnb. Este projeto demonstra boas práticas de desenvolvimento orientado a testes, arquitetura limpa e padrões de design.

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Arquitetura](#-arquitetura)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Executando os Testes](#-executando-os-testes)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Testes Implementados](#-testes-implementados)
- [Políticas de Reembolso](#-políticas-de-reembolso)
- [Padrões e Boas Práticas](#-padrões-e-boas-práticas)

---

## 🎯 Sobre o Projeto

Este é um sistema simplificado de reservas de propriedades que permite aos usuários:

- **Criar usuários (guests)** para realizar reservas
- **Cadastrar propriedades** com capacidade e preços definidos
- **Realizar reservas** para períodos específicos
- **Cancelar reservas** com políticas de reembolso baseadas na antecedência
- **Validar disponibilidade** de propriedades em períodos específicos

O projeto foi desenvolvido seguindo a metodologia **TDD (Test-Driven Development)**, onde os testes foram escritos antes da implementação do código.

---

## ✨ Funcionalidades

### 1. **Gestão de Usuários**
- Criação de usuários (guests)
- Validação de campos obrigatórios (nome)

### 2. **Gestão de Propriedades**
- Cadastro de propriedades com:
  - Nome e descrição
  - Capacidade máxima de hóspedes
  - Preço base por noite
- Validações de campos obrigatórios e valores mínimos

### 3. **Sistema de Reservas**
- Criação de reservas para períodos específicos
- Validação de disponibilidade da propriedade
- Validação de capacidade máxima de hóspedes
- Cálculo automático do preço total
- **Desconto de 10%** para reservas de 7 ou mais noites

### 4. **Cancelamento de Reservas**
- Cancelamento com políticas de reembolso baseadas na antecedência
- Atualização automática do status da reserva
- Liberação da propriedade para novas reservas

### 5. **Validações de Negócio**
- Verificação de disponibilidade de propriedades
- Validação de número de hóspedes
- Validação de períodos de reserva
- Prevenção de cancelamentos duplicados

---

## 🏗️ Arquitetura

O projeto segue os princípios da **Clean Architecture** e **Domain-Driven Design (DDD)**:

```
src/
├── domain/                    # Camada de Domínio
│   ├── entities/             # Entidades de negócio
│   ├── value_objects/        # Objetos de valor
│   ├── repositories/         # Interfaces de repositórios
│   └── cancelation/          # Regras de cancelamento
│
├── application/              # Camada de Aplicação
│   ├── services/            # Serviços de aplicação
│   └── dtos/                # Data Transfer Objects
│
└── infrastructure/           # Camada de Infraestrutura
    ├── persistence/         # Mapeamento de entidades
    ├── repositories/        # Implementação de repositórios
    └── web/                 # Controllers HTTP
```

### Camadas:

- **Domain**: Contém a lógica de negócio pura, sem dependências externas
- **Application**: Orquestra casos de uso e coordena operações
- **Infrastructure**: Implementa detalhes técnicos (banco de dados, HTTP, etc.)

---

## 🛠️ Tecnologias Utilizadas

### Core
- **Node.js** 22.x - Runtime JavaScript
- **TypeScript** 5.7 - Superset tipado do JavaScript
- **Express** 4.21 - Framework web minimalista

### Banco de Dados
- **TypeORM** 0.3.20 - ORM para TypeScript/JavaScript
- **SQLite3** 5.1.7 - Banco de dados para testes

### Testes
- **Jest** 29.7 - Framework de testes
- **ts-jest** 29.2 - Preset do Jest para TypeScript
- **Supertest** 7.0 - Testes de integração HTTP

### Utilitários
- **UUID** 11.0 - Geração de identificadores únicos
- **Reflect-metadata** 0.2 - Metadados para decorators

---

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** 18.x ou superior
- **npm** 9.x ou superior
- **Python** 3.x (para compilação do SQLite3)
- **setuptools** do Python (instale com `pip install setuptools`)

### Windows
Se estiver no Windows, você também precisará:
- **Visual Studio Build Tools** ou **Visual Studio 2019/2022**
- **Python 3.x** adicionado ao PATH

---

## 🚀 Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/anderson-pontes/fc4-tdd.git
cd fc4-tdd
```

### 2. Instale as dependências

```bash
npm install
```

**Nota para Windows**: Se encontrar erros relacionados ao `node-gyp` ou `sqlite3`, execute:

```bash
pip install setuptools
npm install
```

---

## 🧪 Executando os Testes

### Executar todos os testes

```bash
npm test
```

### Executar testes específicos

```bash
# Testes de mappers
npm test -- property_mapper.test.ts
npm test -- booking_mapper.test.ts

# Testes de controllers E2E
npm test -- user_controller_e2e.test.ts
npm test -- property_controller_e2e.test.ts

# Testes de serviços
npm test -- booking_service.test.ts
npm test -- user_service.test.ts
npm test -- property_service.test.ts

# Testes de regras de reembolso
npm test -- refund_rule_factory.test.ts
```

### Executar testes com cobertura

```bash
npm test -- --coverage
```

### Executar testes em modo watch

```bash
npm test -- --watch
```

---

## 📁 Estrutura do Projeto

```
fc4-tdd/
│
├── src/
│   ├── domain/
│   │   ├── entities/
│   │   │   ├── booking.ts                    # Entidade de reserva
│   │   │   ├── booking.test.ts
│   │   │   ├── property.ts                   # Entidade de propriedade
│   │   │   ├── property.test.ts
│   │   │   ├── user.ts                       # Entidade de usuário
│   │   │   └── user.test.ts
│   │   │
│   │   ├── value_objects/
│   │   │   ├── date_range.ts                 # Objeto de valor para períodos
│   │   │   └── date_range.test.ts
│   │   │
│   │   ├── repositories/
│   │   │   ├── booking_repository.ts         # Interface do repositório
│   │   │   ├── property_repository.ts
│   │   │   └── user_repository.ts
│   │   │
│   │   └── cancelation/
│   │       ├── refund_rule.interface.ts      # Interface de regras
│   │       ├── refund_rule_factory.ts        # Factory de regras
│   │       ├── refund_rule_factory.test.ts
│   │       ├── full_refund.ts                # Reembolso total
│   │       ├── partial_refund.ts             # Reembolso parcial
│   │       └── no_refund.ts                  # Sem reembolso
│   │
│   ├── application/
│   │   ├── services/
│   │   │   ├── booking_service.ts            # Serviço de reservas
│   │   │   ├── booking_service.test.ts
│   │   │   ├── property_service.ts           # Serviço de propriedades
│   │   │   ├── property_service.test.ts
│   │   │   ├── user_service.ts               # Serviço de usuários
│   │   │   └── user_service.test.ts
│   │   │
│   │   └── dtos/
│   │       └── create_booking_dto.ts         # DTO de criação de reserva
│   │
│   └── infrastructure/
│       ├── persistence/
│       │   ├── entities/
│       │   │   ├── booking_entity.ts         # Entidade do TypeORM
│       │   │   ├── property_entity.ts
│       │   │   └── user_entity.ts
│       │   │
│       │   └── mappers/
│       │       ├── booking_mapper.ts         # Mapeador de entidades
│       │       ├── booking_mapper.test.ts
│       │       ├── property_mapper.ts
│       │       ├── property_mapper.test.ts
│       │       ├── user_mapper.ts
│       │       └── user_mapper.test.ts
│       │
│       ├── repositories/
│       │   ├── fake_booking_repository.ts    # Repositório fake para testes
│       │   ├── fake_property_repository.ts
│       │   ├── fake_user_repository.ts
│       │   ├── typeorm_booking_repository.ts # Implementação TypeORM
│       │   ├── typeorm_booking_repository.test.ts
│       │   ├── typeorm_property_repository.ts
│       │   ├── typeorm_property_repository.test.ts
│       │   ├── typeorm_user_repository.ts
│       │   └── typeorm_user_repository.test.ts
│       │
│       └── web/
│           ├── booking_controller.ts         # Controller de reservas
│           ├── booking_controller_e2e.test.ts
│           ├── property_controller.ts        # Controller de propriedades
│           ├── property_controller_e2e.test.ts
│           ├── user_controller.ts            # Controller de usuários
│           └── user_controller_e2e.test.ts
│
├── jest.config.js                            # Configuração do Jest
├── tsconfig.json                             # Configuração do TypeScript
├── package.json                              # Dependências do projeto
└── README.md                                 # Este arquivo
```

---

## ✅ Testes Implementados

O projeto possui **67 testes** cobrindo todas as camadas da aplicação:

### 1. **Testes Unitários de Mappers** (6 testes)

#### PropertyMapper
- ✅ Converte `PropertyEntity` em `Property` corretamente
- ✅ Lança erro ao faltar campos obrigatórios no `PropertyEntity`
- ✅ Converte `Property` para `PropertyEntity` corretamente

#### BookingMapper
- ✅ Converte `BookingEntity` em `Booking` corretamente
- ✅ Lança erro ao faltar campos obrigatórios no `BookingEntity`
- ✅ Converte `Booking` para `BookingEntity` corretamente

### 2. **Testes E2E de Controllers** (8 testes)

#### UserController
- ✅ Cria um usuário com sucesso
- ✅ Retorna erro 400 ao enviar nome vazio

#### PropertyController
- ✅ Cria uma propriedade com sucesso
- ✅ Retorna erro 400 ao enviar nome vazio
- ✅ Retorna erro 400 ao enviar `maxGuests` ≤ 0
- ✅ Retorna erro 400 ao enviar `basePricePerNight` ausente

#### BookingController
- ✅ Cria uma reserva com sucesso
- ✅ Cancela uma reserva com sucesso

### 3. **Testes de Serviços** (15 testes)

#### BookingService
- ✅ Cria reserva com sucesso
- ✅ Lança erro quando propriedade não é encontrada
- ✅ Lança erro quando usuário não é encontrado
- ✅ Lança erro para período já reservado
- ✅ Cancela reserva existente
- ✅ Lança erro ao cancelar reserva inexistente

#### PropertyService & UserService
- ✅ Testes de criação e busca de entidades

### 4. **Testes de Regras de Negócio** (3 testes)

#### RefundRuleFactory
- ✅ Retorna `FullRefund` (>7 dias de antecedência)
- ✅ Retorna `PartialRefund` (1-7 dias de antecedência)
- ✅ Retorna `NoRefund` (<1 dia de antecedência)

### 5. **Testes de Entidades** (35 testes)

- Testes de validação de `Booking`, `Property`, `User`
- Testes de `DateRange` e regras de negócio

---

## 💰 Políticas de Reembolso

O sistema implementa três políticas de reembolso baseadas na antecedência do cancelamento:

| Antecedência | Política | Reembolso | Classe |
|--------------|----------|-----------|--------|
| **> 7 dias** | Reembolso Total | 100% | `FullRefund` |
| **1-7 dias** | Reembolso Parcial | 50% | `PartialRefund` |
| **< 1 dia** | Sem Reembolso | 0% | `NoRefund` |

### Exemplo de Uso

```typescript
const daysUntilCheckIn = 10;
const refundRule = RefundRuleFactory.getRefundRule(daysUntilCheckIn);
const refundAmount = refundRule.calculateRefund(1000); // 0 (reembolso total)
```

---

## 🎨 Padrões e Boas Práticas

### Design Patterns Utilizados

1. **Factory Pattern**
   - `RefundRuleFactory` - Criação de regras de reembolso

2. **Repository Pattern**
   - Abstração do acesso a dados
   - Implementações fake e TypeORM

3. **Mapper Pattern**
   - Conversão entre entidades de domínio e persistência
   - `PropertyMapper`, `BookingMapper`, `UserMapper`

4. **Strategy Pattern**
   - Políticas de reembolso intercambiáveis
   - `FullRefund`, `PartialRefund`, `NoRefund`

### Princípios SOLID

- ✅ **Single Responsibility**: Cada classe tem uma única responsabilidade
- ✅ **Open/Closed**: Extensível sem modificar código existente
- ✅ **Liskov Substitution**: Implementações podem ser substituídas
- ✅ **Interface Segregation**: Interfaces específicas e coesas
- ✅ **Dependency Inversion**: Dependências de abstrações, não implementações

### TDD (Test-Driven Development)

O projeto seguiu rigorosamente o ciclo TDD:

1. 🔴 **Red**: Escrever teste que falha
2. 🟢 **Green**: Implementar código mínimo para passar
3. 🔵 **Refactor**: Melhorar o código mantendo testes verdes

---

## 📊 Cobertura de Testes

```
Test Suites: 16 passed, 16 total
Tests:       67 passed, 67 total
Snapshots:   0 total
Time:        ~9s
```

### Tipos de Testes

- **Testes Unitários**: Testam unidades isoladas (mappers, factories, entidades)
- **Testes de Integração**: Testam repositórios com banco de dados
- **Testes E2E**: Testam fluxo completo via HTTP

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Regras para Contribuição

- Escreva testes antes do código (TDD)
- Mantenha a cobertura de testes em 100%
- Siga os padrões de código do projeto
- Documente novas funcionalidades

---

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais como parte do curso Full Cycle.

---

## 👨‍💻 Autor

Desenvolvido com ❤️ seguindo as práticas de TDD e Clean Architecture.

**Full Cycle** - [devfullcycle](https://github.com/devfullcycle)

---

## 📚 Recursos Adicionais

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [TypeORM Documentation](https://typeorm.io/)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Test-Driven Development](https://martinfowler.com/bliki/TestDrivenDevelopment.html)

---

## 🐛 Troubleshooting

### Erro ao instalar dependências no Windows

Se encontrar erro relacionado ao `node-gyp` ou `sqlite3`:

```bash
pip install setuptools
npm install
```

### Erro "Cannot find module"

Limpe o cache e reinstale:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Testes falhando

Certifique-se de que todas as dependências estão instaladas:

```bash
npm install
npm test
```

---

**⭐ Se este projeto foi útil, considere dar uma estrela no repositório!**
