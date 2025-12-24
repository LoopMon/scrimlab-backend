# scrimlab-backend

ScrimLab é uma API REST desenvolvida para gerenciar **partidas (scrims)** de jogos competitivos, permitindo o cadastro de usuários, times, jogadores e o registro de estatísticas individuais durante as partidas.

O projeto tem como objetivo organizar partidas entre times, associando jogadores e armazenando dados de desempenho de forma estruturada.

## 📌 Entidades do Sistema

### Usuário (`Usuario`)

Representa o usuário da plataforma, responsável por criar partidas.

**Atributos:**

- `nome`
- `email`
- `senha`

Um usuário pode criar **várias partidas**.

### Jogador (`Jogador`)

Representa um jogador individual que pode compor um time.

**Atributos:**

- `nome`
- `imagem`

Um jogador pode pertencer a **um único time**.

### Time (`Time`)

Representa um time formado por jogadores.

**Atributos:**

- `nome`
- `imagem`
- `pais`
- `jogadores` (lista de jogadores)

**Regras:**

- Um time possui **até 5 jogadores**
- Não é permitido jogadores duplicados no mesmo time

### Partida (`Partida`)

Representa uma partida criada por um usuário.

**Atributos:**

- `idUsuarioCriador`
- `mapa`
- `data`
- `score`
- `times` (lista de times participantes)

**Regras:**

- Cada partida envolve **exatamente 2 times**

### Time em Partida (`TimeEmPartida`)

Entidade intermediária que representa a participação de um time em uma partida específica.

**Atributos:**

- `idTime`
- `estatisticas` (lista de estatísticas dos jogadores)

### Estatística do Jogador (`EstatisticaJogador`)

Representa o desempenho individual de um jogador dentro de uma partida.

**Atributos:**

- `idJogador`
- `abates`
- `mortes`
- `assistencias`

Cada time em uma partida possui **estatísticas de até 5 jogadores**.

## 🔗 Relacionamentos Principais

- Um **Usuário** cria várias **Partidas**
- Uma **Partida** envolve **dois Times**
- Um **Time** possui até **5 Jogadores**
- Cada **Time em Partida** contém estatísticas dos jogadores
- Cada **Estatística** está associada a um jogador específico

## 🛠 Tecnologias Utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- JWT (Autenticação)
- PlantUML (Modelagem)

## 🎯 Objetivo do Projeto

O ScrimLab foi desenvolvido com foco educacional e prático, aplicando conceitos de:

- Modelagem de dados
- Relacionamentos entre entidades
- Boas práticas em APIs REST
- Validações e integridade dos dados
