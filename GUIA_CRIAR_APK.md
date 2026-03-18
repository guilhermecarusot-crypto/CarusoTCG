# 📦 Guia Completo: Criar APK do Beyblade X com EAS Build

## 🎯 O que você vai conseguir
Ao final deste guia, você terá um arquivo **APK** que pode ser instalado em qualquer celular Android, sem precisar da Play Store ou do Expo Go!

---

## 📋 Pré-requisitos

### 1. Conta Expo (Grátis)
- Acesse: https://expo.dev/signup
- Crie sua conta gratuita
- Confirme seu email

### 2. Node.js instalado no seu computador
- Verifique se já tem: abra o terminal e digite `node --version`
- Se não tiver, baixe em: https://nodejs.org/ (versão LTS recomendada)

---

## 🚀 Passo a Passo

### PASSO 1: Baixar o Código do Projeto

Você precisa ter os arquivos do projeto no seu computador. Existem duas formas:

**Opção A: Via Git (Recomendado)**
```bash
# Se seu projeto já está no GitHub
git clone [URL_DO_SEU_REPOSITORIO]
cd beyblade-x-counter
```

**Opção B: Download Manual**
- Faça download de todos os arquivos do projeto
- Extraia em uma pasta no seu computador
- Abra o terminal nessa pasta

### PASSO 2: Instalar Dependências

Navegue até a pasta `/frontend` do projeto:

```bash
cd frontend
npm install
```

Aguarde a instalação de todos os pacotes (pode demorar alguns minutos).

### PASSO 3: Instalar EAS CLI Globalmente

Instale a ferramenta de linha de comando do EAS:

```bash
npm install -g eas-cli
```

Verifique se instalou corretamente:
```bash
eas --version
```

### PASSO 4: Login na sua Conta Expo

```bash
eas login
```

Digite seu email e senha da conta Expo que você criou.

### PASSO 5: Configurar o Projeto EAS

```bash
eas build:configure
```

Este comando vai:
- Detectar que é um projeto Android/iOS
- Confirmar configurações
- Apenas pressione ENTER para aceitar as sugestões padrão

### PASSO 6: Iniciar o Build do APK

Agora vem a parte principal! Execute:

```bash
eas build --platform android --profile preview
```

**O que vai acontecer:**
1. EAS vai fazer upload do seu código para os servidores Expo
2. Eles vão compilar o APK na nuvem (GRÁTIS até certo limite)
3. Você receberá um link para download

**Importante:** 
- O primeiro build pode demorar **10-20 minutos**
- Você NÃO precisa ficar com o terminal aberto
- Você receberá um email quando terminar

### PASSO 7: Baixar o APK

Quando o build terminar:

1. Você verá no terminal um **link para download**
2. Ou acesse: https://expo.dev/accounts/[seu-usuario]/projects/beyblade-x-counter/builds
3. Clique no build mais recente
4. Clique em **"Download"**
5. Salve o arquivo `.apk` no seu computador

---

## 📱 Instalar o APK no Android

### Método 1: Via Cabo USB
1. Conecte seu celular no computador via USB
2. Habilite "Depuração USB" nas configurações do desenvolvedor
3. Copie o arquivo APK para o celular
4. Abra o arquivo APK no celular
5. Permita instalação de fontes desconhecidas
6. Instale!

### Método 2: Via Compartilhamento
1. Envie o APK para você mesmo via:
   - WhatsApp (para si mesmo)
   - Google Drive
   - Telegram
   - Email
2. Abra no celular
3. Toque no arquivo
4. Permita instalação de fontes desconhecidas
5. Instale!

### Método 3: QR Code (Mais Fácil!)
1. No site do EAS Build, há um **QR Code** para cada build
2. Escaneie com o celular
3. Faça download direto
4. Instale!

---

## 🎁 Distribuir para Outras Pessoas

Agora você pode compartilhar o APK de várias formas:

### Opção 1: Link Direto
- O EAS gera um link público para download
- Compartilhe esse link com seus amigos
- Válido por **30 dias** (build preview)

### Opção 2: Google Drive / Dropbox
- Faça upload do APK
- Compartilhe o link público
- Qualquer pessoa pode baixar e instalar

### Opção 3: WhatsApp / Telegram
- Envie o arquivo APK diretamente
- Funciona perfeitamente!

---

## 🔧 Troubleshooting (Problemas Comuns)

### ❌ Erro: "Not logged in"
**Solução:**
```bash
eas login
```

### ❌ Erro: "Project not configured"
**Solução:**
```bash
eas build:configure
```

### ❌ Erro: "Build failed"
**Possíveis causas:**
1. Erro no código - verifique se o app funciona localmente
2. Dependências faltando - rode `npm install` novamente
3. Problema no EAS - tente novamente em alguns minutos

### ❌ "Fontes desconhecidas" bloqueadas no Android
**Solução:**
1. Vá em Configurações > Segurança
2. Habilite "Fontes desconhecidas" ou "Instalar apps desconhecidos"
3. Permita para o aplicativo que você está usando (Chrome, Drive, etc)

---

## 📊 Limites Gratuitos do EAS Build

**Plano Free do Expo:**
- ✅ 30 builds Android por mês (GRÁTIS)
- ✅ 15 builds iOS por mês (GRÁTIS)
- ✅ Builds preview válidos por 30 dias
- ✅ Suporte para todos os recursos do Expo

Para a maioria dos desenvolvedores, isso é mais do que suficiente!

---

## 🔄 Atualizações Futuras

Quando você fizer mudanças no app:

1. Edite o código
2. **Aumente o `versionCode`** no `app.json`:
   ```json
   "android": {
     "versionCode": 2  // era 1, agora é 2
   }
   ```
3. Execute novamente:
   ```bash
   eas build --platform android --profile preview
   ```
4. Distribua o novo APK

---

## 💡 Dicas Extras

### Build Production (Para Google Play Store)
Se quiser publicar na Play Store depois:
```bash
eas build --platform android --profile production
```
Isso gera um **AAB** (Android App Bundle) otimizado para a loja.

### Verificar Status de Builds Anteriores
```bash
eas build:list
```

### Cancelar um Build em Andamento
```bash
eas build:cancel
```

### Ver Logs Detalhados
Acesse: https://expo.dev/accounts/[seu-usuario]/projects/beyblade-x-counter/builds
Clique no build > Ver logs completos

---

## 📞 Precisa de Ajuda?

### Documentação Oficial
- EAS Build: https://docs.expo.dev/build/introduction/
- Expo: https://docs.expo.dev/

### Comunidade
- Discord do Expo: https://chat.expo.dev/
- Stack Overflow: https://stackoverflow.com/questions/tagged/expo

---

## ✅ Checklist Final

Antes de rodar o build, certifique-se:

- [ ] Conta Expo criada e verificada
- [ ] Node.js instalado (`node --version` funciona)
- [ ] EAS CLI instalado (`eas --version` funciona)
- [ ] Login feito (`eas whoami` mostra seu usuário)
- [ ] Está na pasta `/frontend` do projeto
- [ ] Executou `npm install` sem erros

Se todos os itens estiverem OK, execute:
```bash
eas build --platform android --profile preview
```

---

## 🎮 Pronto!

Seu app Beyblade X estará disponível como APK em aproximadamente 15 minutos!

Qualquer dúvida, me chame! 🚀
