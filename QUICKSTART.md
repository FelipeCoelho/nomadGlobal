# Quick Start Guide

## 1. Instalação

```bash
npm install
```

## 2. Iniciar o Servidor

```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3000`

## 3. Usar a Interface Web

Abra seu navegador e acesse:
```
http://localhost:3000
```

1. Clique em "Choose File" e selecione o arquivo `example.log`
2. Clique em "Upload"
3. Selecione uma partida no dropdown para ver o ranking
4. O ranking global será exibido automaticamente

## 4. Testar via API

### Upload de Log
```bash
curl -X POST http://localhost:3000/api/upload \
  -F "logFile=@example.log"
```

### Ver Ranking de uma Partida
```bash
curl http://localhost:3000/api/matches/11348965/ranking
```

### Ver Ranking Global
```bash
curl http://localhost:3000/api/ranking/global
```

## 5. Executar Testes

```bash
npm test
```

## Formato do Log

O arquivo de log deve seguir este formato:

```
DD/MM/YYYY HH:MM:SS - New match [MATCH_ID] has started
DD/MM/YYYY HH:MM:SS - [KILLER] killed [VICTIM] using [WEAPON]
DD/MM/YYYY HH:MM:SS - <WORLD> killed [VICTIM] by [CAUSE]
DD/MM/YYYY HH:MM:SS - Match [MATCH_ID] has ended
```

Exemplo completo disponível em `example.log`

## Estatísticas Calculadas

- **Kills**: Total de kills do jogador (WORLD não conta)
- **Deaths**: Total de mortes
- **Favorite Weapon**: Arma mais usada pelo vencedor
- **Max Streak**: Maior sequência de kills sem morrer
- **Perfect Game**: Venceu sem morrer (award)
- **Rampage**: 5 kills em 60 segundos (award)

## Próximos Passos

- Consulte `API_EXAMPLES.md` para mais exemplos de uso da API
- Leia `ARCHITECTURE.md` para entender a arquitetura do projeto
- Veja `README.md` para documentação completa
