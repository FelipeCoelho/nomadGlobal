# Arquitetura do Projeto

## Visão Geral

Este projeto segue os princípios de Clean Architecture e SOLID, separando responsabilidades em camadas bem definidas.

## Estrutura de Camadas

```
┌─────────────────────────────────────┐
│         Controllers (HTTP)          │  ← Camada de Apresentação
├─────────────────────────────────────┤
│          Use Cases                  │  ← Camada de Aplicação
├─────────────────────────────────────┤
│    Services & Repositories          │  ← Camada de Domínio
├─────────────────────────────────────┤
│    Entities & Interfaces            │  ← Camada de Entidades
├─────────────────────────────────────┤
│         Database (TypeORM)          │  ← Camada de Infraestrutura
└─────────────────────────────────────┘
```

## Componentes

### Entities
Representam os modelos de dados do domínio:
- `Match`: Representa uma partida
- `Kill`: Representa um evento de kill

### Interfaces
Definem contratos para abstrações:
- `ILogParser`: Contrato para parsing de logs
- `IMatchRepository`: Contrato para operações de persistência

### Services
Implementam lógica de domínio:
- `LogParser`: Implementa parsing de logs usando regex

### Repositories
Implementam acesso a dados:
- `MatchRepository`: Gerencia persistência de matches e kills

### Use Cases
Implementam regras de negócio:
- `ProcessLogUseCase`: Processa arquivo de log e persiste dados
- `GetMatchRankingUseCase`: Calcula ranking de uma partida
- `GetGlobalRankingUseCase`: Calcula ranking global

### Controllers
Gerenciam requisições HTTP:
- `MatchController`: Endpoints da API

## Princípios SOLID Aplicados

### Single Responsibility Principle (SRP)
Cada classe tem uma única responsabilidade:
- `LogParser`: apenas parsing
- `MatchRepository`: apenas persistência
- `GetMatchRankingUseCase`: apenas cálculo de ranking

### Open/Closed Principle (OCP)
Classes abertas para extensão, fechadas para modificação:
- Uso de interfaces permite trocar implementações
- Novos parsers podem ser criados implementando `ILogParser`

### Liskov Substitution Principle (LSP)
Implementações podem ser substituídas por suas abstrações:
- Qualquer implementação de `IMatchRepository` pode ser usada
- Facilita testes com mocks

### Interface Segregation Principle (ISP)
Interfaces específicas e focadas:
- `ILogParser` tem apenas método `parse`
- `IMatchRepository` tem métodos específicos para cada operação

### Dependency Inversion Principle (DIP)
Dependências via abstrações:
- Use cases dependem de interfaces, não de implementações concretas
- Facilita injeção de dependências e testes

## Fluxo de Dados

### Upload de Log
```
HTTP Request → Controller → ProcessLogUseCase → LogParser → MatchRepository → Database
```

### Consulta de Ranking
```
HTTP Request → Controller → GetMatchRankingUseCase → MatchRepository → Database
                                    ↓
                            Cálculo de Estatísticas
                                    ↓
                              JSON Response
```

## Testes

Estrutura de testes unitários:
- Testes isolados usando mocks
- Cobertura de casos de uso e serviços
- TDD aplicado no desenvolvimento

## Tecnologias

- **TypeScript**: Type safety e melhor DX
- **TypeORM**: ORM com decorators e migrations
- **SQLite**: Banco leve para desenvolvimento
- **Jest**: Framework de testes
- **Express**: Framework web minimalista

## Extensibilidade

O projeto pode ser facilmente estendido:
- Adicionar novos tipos de eventos no log
- Implementar novos cálculos de estatísticas
- Trocar banco de dados (PostgreSQL, MySQL)
- Adicionar autenticação e autorização
- Implementar WebSockets para updates em tempo real
