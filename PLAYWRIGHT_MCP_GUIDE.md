# Guia do Playwright MCP no Cursor

## ✅ Configuração Concluída

O Playwright MCP foi configurado com sucesso no seu Cursor! 

### O que foi feito:

1. ✅ Configuração adicionada ao arquivo `~/.cursor/mcp.json`
2. ✅ Pacote `@playwright/mcp` instalado globalmente
3. ✅ Testado e funcionando corretamente

## 🎯 O que é o Playwright MCP?

O Playwright MCP é um servidor MCP (Model Context Protocol) que permite que o Claude no Cursor interaja com navegadores web automaticamente. Isso significa que você pode pedir para o assistente:

- Navegar em websites
- Clicar em elementos
- Preencher formulários
- Tirar screenshots
- Capturar snapshots de acessibilidade
- Gerenciar abas do navegador
- E muito mais!

## 🚀 Como Usar

Basta conversar naturalmente com o Claude! Exemplos:

### Navegação e Testes
```
"Abra o site https://example.com e tire um screenshot"
"Navegue até Google e procure por React"
"Clique no botão de login"
"Preencha o formulário com nome e email"
```

### Testes Automatizados
```
"Teste se o formulário de contato do meu site funciona"
"Verifique se todos os links da página inicial funcionam"
"Teste o fluxo de checkout completo"
```

### Debugging
```
"Abra meu site local em localhost:5173 e veja se há erros no console"
"Tire um screenshot da página de erro"
"Capture os network requests da página"
```

## 🛠️ Funcionalidades Principais

### Navegação
- `browser_navigate` - Navegar para uma URL
- `browser_navigate_back` - Voltar para página anterior
- `browser_tabs` - Gerenciar abas do navegador

### Interação
- `browser_click` - Clicar em elementos
- `browser_type` - Digitar texto
- `browser_fill_form` - Preencher múltiplos campos
- `browser_select_option` - Selecionar opções em dropdown
- `browser_hover` - Passar mouse sobre elementos
- `browser_press_key` - Pressionar teclas

### Captura
- `browser_snapshot` - Capturar snapshot de acessibilidade (melhor para ações)
- `browser_take_screenshot` - Tirar screenshot (PNG ou JPEG)
- `browser_network_requests` - Listar requisições de rede

### Upload e Dialogs
- `browser_file_upload` - Fazer upload de arquivos
- `browser_handle_dialog` - Lidar com dialogs (alert, confirm, prompt)

### Utilitários
- `browser_resize` - Redimensionar janela
- `browser_wait_for` - Esperar por texto ou tempo
- `browser_install` - Instalar o navegador (se necessário)

## ⚙️ Configuração Avançada

Se você quiser personalizar o comportamento, pode adicionar opções na configuração do `mcp.json`:

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": [
        "-y",
        "@playwright/mcp@latest",
        "--browser", "chrome",
        "--headless",
        "--viewport-size", "1920x1080"
      ],
      "env": {}
    }
  }
}
```

### Opções Úteis:
- `--browser chrome|firefox|webkit` - Escolher navegador
- `--headless` - Executar sem interface gráfica
- `--viewport-size WxH` - Definir tamanho da janela
- `--device "iPhone 15"` - Emular dispositivo
- `--save-trace` - Salvar trace para debugging
- `--save-video 800x600` - Gravar vídeo da sessão
- `--timeout-action 5000` - Timeout para ações (ms)
- `--caps vision,pdf` - Habilitar capacidades extras

## 🔒 Segurança

O Playwright MCP inclui recursos de segurança:
- Controle de hosts permitidos
- Controle de origens permitidas/bloqueadas
- Bloqueio de service workers (opcional)

## 📝 Exemplos Práticos

### Testar seu site local:
```
"Abra localhost:5173 e teste o formulário de contato"
```

### Capturar estado de um site:
```
"Navegue até example.com, tire um screenshot e me mostre o snapshot de acessibilidade"
```

### Automatizar login:
```
"Acesse o site X, preencha o formulário de login com email@example.com e senha123, e clique em entrar"
```

## 🔄 Reiniciar o Cursor

Para garantir que as mudanças sejam aplicadas:
1. Feche completamente o Cursor (Cmd+Q no Mac)
2. Abra o Cursor novamente
3. O Playwright MCP estará disponível!

## 📚 Recursos Adicionais

- [Documentação oficial](https://github.com/microsoft/playwright-mcp)
- [NPM Package](https://www.npmjs.com/package/@playwright/mcp)
- [Playwright Docs](https://playwright.dev/)

---

**Dica**: O Claude agora pode interagir com browsers automaticamente! Não precisa mais descrever manualmente o que você vê em um site - ele pode navegar e interagir diretamente.

