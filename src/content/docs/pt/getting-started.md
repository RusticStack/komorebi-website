---
title: Instalar o Komorebi
lede: O Komorebi no seu PC em cerca de dois minutos.
description: Verifique a transferência do Komorebi, instale-o no Windows 10 ou 11 (64 bits) ou descompacte a cópia portátil e adicione ou importe uma conta.
---

1. Prima **Transferir para Windows** na [página de transferência](/pt/download).
2. Execute o instalador. A instalação predefinida para o seu utilizador do Windows dispensa direitos de administrador.
3. No ecrã de boas-vindas, [adicione a sua conta de e-mail](/pt/docs/adding-an-account) ou [importe contas e assinaturas do Outlook clássico](/pt/docs/adding-an-account#outlook).

> **O Windows SmartScreen pode mostrar um aviso.** O instalador ainda não tem assinatura Authenticode. [Confirme o SHA-256 do ficheiro](/pt/download#check) antes de o abrir. A página de transferência tem um comando do PowerShell para cada ficheiro.

<details>
<summary>Outras formas de instalar</summary>

- **Zip portátil.** O `komorebi-<versão>-portable-x64.zip` traz o `komorebi.exe`. Descompacte-o onde quiser e execute-o. Guarda os dados em `%LOCALAPPDATA%\komorebi`, tal como a aplicação instalada.
- **Para todos os utilizadores.** A primeira página do instalador, ou `/ALLUSERS`, instala em `Program Files\Komorebi`. Isso pede direitos de administrador.
- **Sem perguntas.** `/SILENT` ou `/VERYSILENT`. Um Komorebi aberto é fechado primeiro e volta a abrir no fim.

</details>

<details>
<summary>Atualizar a versão 0.7 ou 1.0</summary>

Instale por cima da versão anterior. Mantém as contas, o correio, as regras, os contactos e as definições. Para mudar o tema ou escolher uma imagem de fundo, abra [Definições > Aspeto](/pt/docs/appearance).

</details>

## Desinstalar

Para apagar as palavras-passe guardadas, [remova os seus dados](/pt/docs/remove-your-data) antes de desinstalar. Depois use **Definições do Windows > Aplicações**. O desinstalador pergunta se também deve apagar `%LOCALAPPDATA%\komorebi`. A opção predefinida é **Não**.
