---
title: Ver o que sai do seu PC
lede: Saiba que ligações são automáticas e como desativar os pedidos de ícones das contas.
description: Quando o Komorebi se liga ao seu domínio de correio, como desativar a transferência de ícones das contas e o que lê do Outlook clássico.
---

O Komorebi não tem telemetria, publicidade nem estatísticas. Não existe nenhum servidor do Komorebi.

| Para | O quê | Quando |
|---|---|---|
| Os seus servidores de correio | Início de sessão, sincronização, alterações às pastas e o correio que envia | Com o Komorebi aberto, por TLS ou STARTTLS |
| Os seus servidores CardDAV | Contactos | Só onde ativou a sincronização |
| O seu servidor DNS e o servidor web do seu domínio | O nome do domínio | Quando procura as definições dos servidores |
| O site do seu domínio de correio | Pedidos do ícone da conta | Quando adiciona a conta e depois, no máximo, uma vez a cada 30 dias |
| Os servidores de imagens de uma mensagem | Pedidos das imagens | Só depois de decidir transferi-las |
| GitHub | Procura de atualizações | A pedido ou, se ativada, no máximo uma vez por dia. A transferência só começa quando prime **Transferir e instalar** |

> **Os ícones das contas estão ativos por predefinição.** Desative **Definições > Privacidade > Ícones dos domínios de correio** para parar estes pedidos e remover os ícones transferidos. As imagens que escolher ficam no seu PC.

O Komorebi só procura um ícone se a conta não tiver imagem própria e o domínio não constar da lista de fornecedores incluídos. O site vê o seu endereço IP e o domínio. O Komorebi não envia dados da conta nem cookies.

<details>
<summary>Imagens e hiperligações nas mensagens</summary>

As imagens incluídas na mensagem aparecem logo. Pode transferir as imagens remotas uma vez ou autorizá-las para um endereço específico. Para retirar essa autorização, abra **Definições > Privacidade**. As hiperligações da web só abrem no navegador depois de confirmar o endereço completo.

</details>

<details>
<summary>O que o Komorebi lê do Outlook clássico</summary>

O ecrã de boas-vindas procura perfis e assinaturas neste PC para propor a importação. O Komorebi nunca lê as palavras-passe guardadas no Outlook nem altera os seus ficheiros. Guarda apenas as assinaturas e as contas que selecionar e transfere o correio do servidor quando iniciar sessão.

</details>

O correio, os contactos, as regras e as definições ficam em `%LOCALAPPDATA%\komorebi`. As palavras-passe ficam só no Gestor de Credenciais do Windows. A lista completa está na página [Privacidade](/pt/privacy).
