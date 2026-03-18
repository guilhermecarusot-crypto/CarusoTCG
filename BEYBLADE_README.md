# 🎮 Beyblade X Score Counter

Um app mobile para contar pontos em partidas de Beyblade X, desenvolvido com Expo e React Native.

## 📱 Características

### ✨ Funcionalidades Principais

- **Entrada de Nomes Personalizados**: Cada jogador pode inserir seu nome
- **Layout Face-to-Face**: Jogador 2 invertido para facilitar jogo frente a frente
- **4 Tipos de Finish**:
  - 🟢 **Spin Finish**: +1 ponto (beyblade do oponente para de girar)
  - 🔵 **Over Finish**: +2 pontos (beyblade vai para bolsos laterais)
  - 🟣 **Burst Finish**: +2 pontos (ponta ou engrenagem do beyblade eclode)
  - 🟠 **Xtreme Finish**: +3 pontos (beyblade vai para bolso do meio)
- **Ajuste Manual**: Botões +/- para corrigir pontuação
- **Reset com Confirmação**: Reiniciar partida sem perder nomes
- **Histórico de Ações**: Veja todas as jogadas da partida atual
- **Modal de Vitória**: Pop-up automático quando jogador atinge 4 pontos
- **Persistência Local**: Últimas 20 partidas salvas no dispositivo
- **Design Dark Minimalista**: Interface limpa e profissional

## 🎯 Como Usar

### 1. **Iniciar Nova Partida**
   - Ao abrir o app, digite os nomes dos dois jogadores
   - Toque em "INICIAR PARTIDA"

### 2. **Marcar Pontos**
   - **Para Jogador 1** (topo): Toque em um dos 4 botões coloridos (SPIN, OVER, BURST, XTREME)
   - **Para Jogador 2** (fundo): Toque em um dos 4 botões coloridos invertidos

### 3. **Ajustar Pontuação Manualmente**
   - Use os botões circulares com **+** e **-** na seção de cada jogador
   - Pontuação limitada entre 0 e 6 pontos

### 4. **Ver Histórico**
   - Toque no ícone de **lista** (≡) no canto superior para ver todas as ações da partida
   - Cada ação mostra: jogador, tipo de finish e pontos marcados

### 5. **Resetar Partida**
   - Toque no ícone de **refresh** (⟲) no canto superior
   - Confirme no pop-up para resetar a pontuação (mantém os nomes)

### 6. **Fim da Partida**
   - Quando um jogador atingir **4 pontos**, aparece automaticamente o modal de vitória
   - Opções:
     - **NOVA PARTIDA**: Reinicia tudo (pede novos nomes)
     - **CONTINUAR**: Fecha o modal e permite continuar jogando

## 🎨 Design

### Paleta de Cores
- **Fundo**: Preto (#0a0a0a)
- **Cards**: Cinza escuro (#1a1a1a)
- **Cor Principal**: Laranja Beyblade (#ff6b00)
- **Spin Finish**: Verde (#4CAF50)
- **Over Finish**: Azul (#2196F3)
- **Burst Finish**: Roxo (#9C27B0)
- **Xtreme Finish**: Laranja (#ff6b00)

### Layout
```
┌─────────────────────┐
│   JOGADOR 1 (topo)  │
│   Nome: [Rafael]    │
│   Pontos: [3]       │
│   [≡] [⟲]          │
│                     │
│   [SPIN]    +1      │
│   [OVER]    +2      │
│   [BURST]   +2      │
│   [XTREME]  +3      │
│   [-]  [+]          │
├─────────────────────┤
│        VS           │
├─────────────────────┤
│   JOGADOR 2 (fundo) │
│   [Invertido 180°]  │
│   [+]  [-]          │
│   [XTREME]  +3      │
│   [BURST]   +2      │
│   [OVER]    +2      │
│   [SPIN]    +1      │
│                     │
│   Pontos: [1]       │
│   Nome: [Lucas]     │
│   [⟲] [≡]          │
└─────────────────────┘
```

## 💾 Armazenamento

O app salva automaticamente:
- **Últimas 20 partidas** completas
- **Dados salvos**: nomes, pontuação final, vencedor, histórico de ações
- **Localização**: AsyncStorage (armazenamento local do dispositivo)

## 🛠️ Tecnologias

- **Framework**: Expo / React Native
- **Linguagem**: TypeScript
- **Ícones**: @expo/vector-icons (Ionicons)
- **Armazenamento**: @react-native-async-storage/async-storage@2.2.0
- **Navegação**: Expo Router
- **Plataformas**: iOS, Android e Web

## 📦 Estrutura de Arquivos

```
/app/frontend/
├── app/
│   └── index.tsx              # Tela principal do jogo
├── components/
│   ├── NameInputModal.tsx     # Modal de entrada de nomes
│   ├── HistoryModal.tsx       # Modal de histórico
│   └── WinnerModal.tsx        # Modal de vitória
├── utils/
│   └── storage.ts             # Funções de persistência
└── package.json
```

## 🚀 Como Rodar

### Via Web
Acesse: `https://battle-counter.preview.emergentagent.com`

### Via Expo Go
1. Instale o **Expo Go** no seu celular (iOS/Android)
2. Escaneie o QR code gerado pelo servidor
3. O app será carregado diretamente no seu dispositivo

## 📝 Regras do Beyblade X

### Formas de Pontuar:
1. **Spin Finish (1 ponto)**: Seu beyblade continua girando e o do oponente para
2. **Over Finish (2 pontos)**: Beyblade do oponente vai para os bolsos laterais da arena
3. **Burst Finish (2 pontos)**: O beyblade do oponente explode (ponta ou engrenagem se solta)
4. **Xtreme Finish (3 pontos)**: Beyblade do oponente vai para o bolso central da arena

### Condições de Vitória:
- Primeiro jogador a atingir **4 pontos** vence
- Máximo de **6 pontos** pode ser marcado em uma única partida

## 🎯 Casos de Uso

### Cenário 1: Partida Rápida
```
1. Rafael marca Spin Finish → 1 ponto
2. Rafael marca Xtreme Finish → +3 pontos (total: 4)
3. Modal de vitória aparece automaticamente
```

### Cenário 2: Partida Equilibrada
```
1. Lucas marca Over Finish → 2 pontos
2. Maria marca Burst Finish → 2 pontos
3. Lucas marca Spin Finish → 3 pontos (total)
4. Maria marca Over Finish → 4 pontos (total)
5. Maria vence! Modal de vitória aparece
```

### Cenário 3: Correção de Pontos
```
1. Erro ao marcar pontos
2. Use botão [-] para remover pontos
3. Use botão [+] para adicionar pontos
4. Continue jogando normalmente
```

## 🐛 Solução de Problemas

### O app não carrega?
- Verifique sua conexão com internet
- Aguarde alguns segundos, o Metro Bundler pode estar inicializando
- Tente recarregar a página/app

### Pontos não estão sendo salvos?
- Os pontos são salvos automaticamente ao final de cada partida
- Verifique se um jogador atingiu 4 pontos para salvar a partida completa

### Modal não aparece?
- Certifique-se de que um jogador atingiu pelo menos 4 pontos
- O modal tem um delay de 500ms para aparecer

## 📄 Licença

Este app foi desenvolvido para uso pessoal e educacional.

---

**Desenvolvido com ❤️ para a comunidade Beyblade X**
