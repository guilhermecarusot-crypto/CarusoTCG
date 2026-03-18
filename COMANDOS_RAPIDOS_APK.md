# 🚀 Comandos Rápidos - Criar APK Beyblade X

## ⚡ Versão Express (Copie e Cole)

### 1. Preparação Inicial (Uma vez só)
```bash
# Instalar EAS CLI globalmente
npm install -g eas-cli

# Verificar instalação
eas --version
```

### 2. Login no Expo
```bash
# Login (vai abrir o navegador ou pedir credenciais)
eas login

# Verificar se está logado
eas whoami
```

### 3. Navegar até a pasta do projeto
```bash
# Entre na pasta frontend do seu projeto
cd /caminho/para/seu/projeto/frontend

# Instalar dependências (se ainda não instalou)
npm install
```

### 4. Gerar o APK
```bash
# Configurar o projeto (primeira vez)
eas build:configure

# Gerar APK Android
eas build --platform android --profile preview
```

---

## 📝 Notas Importantes

- ⏱️ **Tempo de build**: 10-20 minutos
- 💰 **Custo**: GRÁTIS (30 builds/mês)
- 📦 **Resultado**: Link para download do APK
- 📧 **Notificação**: Email quando terminar

---

## 🔄 Para Builds Futuros (Atualizações)

```bash
# Apenas execute novamente
cd frontend
eas build --platform android --profile preview
```

**Lembre-se:** Aumente o `versionCode` no arquivo `app.json` antes de cada novo build:
```json
"android": {
  "versionCode": 2  // Incremente a cada versão
}
```

---

## 🎯 Resultado Final

Após o build terminar, você terá:
1. ✅ Um link para download do APK
2. ✅ APK válido por 30 dias
3. ✅ Pode compartilhar com qualquer pessoa
4. ✅ Instala em qualquer Android

---

## 📱 Compartilhar o APK

O EAS fornece:
- **Link direto** para download
- **QR Code** para escanear e baixar
- Ou baixe o arquivo e compartilhe via WhatsApp/Drive

---

## ❓ Dúvidas?

Consulte o guia completo: `GUIA_CRIAR_APK.md`
