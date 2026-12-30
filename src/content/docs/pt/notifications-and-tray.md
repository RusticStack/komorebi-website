---
title: Receber notificações
lede: Saiba quando chega correio, sem manter a janela aberta.
description: Receba alertas de correio novo com o Komorebi na área de notificação. Saiba o que fazer se o botão piscar sem aparecer uma faixa ou se não ouvir som.
---

1. Abra **Definições > Geral**.
2. Confirme que **Notificações de correio novo** está ativa. Esta opção e **Mostrar o remetente e o assunto** estão ativas por predefinição. Desative a segunda para ocultar os detalhes das mensagens num ecrã partilhado.
3. Em **Faixa e som**, escolha **Testar notificação**. O Komorebi pede ao Windows que mostre um alerta de exemplo sem enviar nem receber correio.
4. Para continuar a receber correio depois de fechar a janela, ative **Continuar na área de notificação**. Esta opção está desativada por predefinição.

O ícone na área de notificação mostra um pequeno ponto enquanto tiver correio por ler. Escolha **Sair** no menu do ícone para deixar de verificar o correio.

<details>
<summary>O botão pisca na barra de tarefas, mas não aparece uma faixa ou não se ouve som</summary>

A opção **Fazer piscar o botão da barra de tarefas** está desativada por predefinição e funciona independentemente das notificações. Se não vir **Testar notificação**, [atualize o Komorebi](/pt/docs/updates). A versão 1.1.3 corrige falhas nas notificações durante a primeira sincronização de outra conta e em alguns servidores IMAP.

1. Clique com o botão direito do rato no ícone do Komorebi na área de notificação. Confirme que **Pausar notificações** está desmarcada. O Komorebi guarda esta opção mesmo depois de reiniciar.
2. No Komorebi, abra **Definições > Contas**, escolha a conta e ative **Notificações desta conta**.
3. Consulte as [definições de notificações do Windows](https://support.microsoft.com/pt-pt/windows/experience/notifications-and-do-not-disturb-in-windows). No Windows 11, abra **Definições > Sistema > Notificações** e verifique a opção **Não incomodar**. No Windows 10, em **Sistema**, veja **Notificações e ações** e **Auxiliar de concentração**. Se o Komorebi aparecer na lista de aplicações, verifique as opções de faixas e de som.

Se o Windows aceitar o teste, mas não vir a faixa ou não ouvir o som, verifique as definições do Windows indicadas acima. Se o Komorebi não conseguir enviar o teste ao Windows, reinicie o Komorebi e tente novamente.

Se receber o alerta de exemplo, mas não receber avisos de correio novo, aguarde o fim da primeira sincronização da conta e minimize o Komorebi. Envie uma mensagem a partir de outra conta e deixe-a por ler na Caixa de entrada. Uma [regra](/pt/docs/rules) que a mova ou marque como lida pode impedir a notificação.

</details>

<details>
<summary>Mais opções</summary>

- Para silenciar uma conta, desative **Notificações desta conta** em **Definições > Contas**.
- **Iniciar com o Windows** abre o Komorebi na área de notificação quando entra no Windows. Escreve um valor, `Komorebi`, em `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`, e remove-o quando o desativa.

</details>

O Komorebi cria as notificações neste PC. Ignora as mensagens da primeira sincronização de cada conta e não mostra avisos enquanto utiliza a janela de correio.
