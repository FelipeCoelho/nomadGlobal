# FPS Game Log Analyzer

Sistema para análise de logs de jogos FPS (First Person Shooter) desenvolvido com Node.js, Express, TypeORM e SQLite.

## Funcionalidades

### Requisitos Básicos
- ✅ Upload de arquivos de log
- ✅ Parsing de logs com múltiplas partidas
- ✅ Ranking por partida (kills e deaths)
- ✅ Suporte para até 20 jogadores por partida
- ✅ Kills do WORLD são desconsiderados no score

### Funcionalidades Bônus Implementadas
- ✅ Arma preferida do vencedor (arma que mais matou)
- ✅ Maior sequência de kills (streak) sem morrer
- ✅ Award para jogadores com perfect game (venceram sem morrer)
- ✅ Award para jogadores com rampage (5 kills em 1 minuto)
- ✅ Ranking global de todos os jogadores

## Arquitetura

O projeto segue princípios SOLID e Clean Architecture:

```
src/
├── entities/          # Entidades do TypeORM
├── interfaces/        # Contratos e abstrações
├── repositories/      # Implementação de repositórios
├── services/          # Serviços de domínio
├── usecases/          # Casos de uso (regras de negócio)
├── controllers/       # Controllers HTTP
├── routes/            # Definição de rotas
└── database/          # Configuração do banco
```

### Princípios Aplicados

- **Single Responsibility**: Cada classe tem uma única responsabilidade
- **Open/Closed**: Extensível via interfaces
- **Liskov Substitution**: Uso de interfaces para abstrações
- **Interface Segregation**: Interfaces específicas e focadas
- **Dependency Inversion**: Dependências via interfaces

## Instalação

```bash
# Instalar dependências
npm install

# Criar arquivo .env (opcional)
cp .env.example .env
```

## Uso

### Desenvolvimento
```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3000`

Acesse `http://localhost:3000` no navegador para usar a interface web.

### Testes
```bash
# Executar todos os testes
npm test

# Executar testes em modo watch
npm run test:watch

# Executar testes com cobertura
npm run test:coverage
```

### Build e Produção
```bash
npm run build
npm start
```

### Testar API via cURL
```bash
# Dar permissão de execução
chmod +x test-api.sh

# Executar testes (com servidor rodando)
./test-api.sh
```

## API Endpoints

### Upload de Log
```bash
POST /api/upload
Content-Type: multipart/form-data
Body: logFile (arquivo .txt)
```

### Listar Todas as Partidas
```bash
GET /api/matches
```

### Ranking de uma Partida
```bash
GET /api/matches/:matchId/ranking
```

Retorna:
```json
[
  {
    "player": "Roman",
    "kills": 5,
    "deaths": 1,
    "favoriteWeapon": "M16",
    "maxStreak": 3,
    "perfectGame": false,
    "rampage": true
  }
]
```

### Ranking Global
```bash
GET /api/ranking/global
```

Retorna:
```json
[
  {
    "player": "Roman",
    "totalKills": 15,
    "totalDeaths": 3,
    "matchesPlayed": 5,
    "matchesWon": 3,
    "perfectGames": 1,
    "rampages": 2
  }
]
```

## Formato do Log

```
23/04/2019 15:34:22 - New match 11348965 has started
23/04/2019 15:36:04 - Roman killed Nick using M16
23/04/2019 15:36:33 - <WORLD> killed Nick by DROWN
23/04/2019 15:39:22 - Match 11348965 has ended
```

## Tecnologias

- Node.js
- TypeScript
- Express
- TypeORM
- SQLite
- Jest (testes)
- Multer (upload de arquivos)

## Observações Técnicas

- O banco SQLite é criado automaticamente na primeira execução
- Logs do WORLD não contam como kills para o jogador
- Perfect Game: vencer sem morrer
- Rampage: 5 kills em 60 segundos
- Streak: sequência de kills sem morrer
- A arma preferida é calculada pela arma mais usada pelo vencedor
