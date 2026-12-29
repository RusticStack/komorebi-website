---
title: Receber notificações
lede: Saiba quando chega correio, sem manter a janela aberta.
description: Receba alertas de correio novo com o Komorebi na área de notificação. Saiba o que fazer se o botão piscar sem aparecer uma faixa ou se não ouvir som.
---

1. Abra **Definições > Geral**.
2. Ative **Notificações de correio novo**.
3. Ative **Continuar na área de notificação**, para que fechar a janela deixe o correio continuar a chegar.

O ícone na área de notificação mostra um pequeno ponto enquanto tiver correio por ler. Escolha **Sair** no menu do ícone para deixar de verificar o correio.

<details>
<summary>O botão pisca na barra de tarefas, mas não aparece uma faixa ou não se ouve som</summary>

A opção **Fazer piscar o botão da barra de tarefas** funciona independentemente das notificações.

1. Clique com o botão direito do rato no ícone do Komorebi na área de notificação. Confirme que **Pausar notificações** está desmarcada. O Komorebi guarda esta opção mesmo depois de reiniciar.
2. No Komorebi, abra **Definições > Contas**, escolha a conta e ative **Notificações desta conta**.
3. Consulte as [definições de notificações do Windows](https://support.microsoft.com/pt-pt/windows/experience/notifications-and-do-not-disturb-in-windows). No Windows 11, abra **Definições > Sistema > Notificações** e verifique a opção **Não incomodar**. No Windows 10, em **Sistema**, veja **Notificações e ações** e **Auxiliar de concentração**. Se o Komorebi aparecer na lista de aplicações, verifique as opções de faixas e de som.

Para testar, aguarde o fim da primeira sincronização e minimize o Komorebi. Envie uma mensagem nova a partir de outra conta e deixe-a por ler na Caixa de entrada. Uma [regra](/pt/docs/rules) que a mova ou marque como lida pode impedir a notificação.

**Usa a versão 1.1.2?** Se uma conta estiver à espera da primeira sincronização, pode impedir as notificações das outras contas. Com alguns servidores IMAP, as notificações podem continuar a falhar mesmo depois de chegar correio. Consulte a [correção das notificações no GitHub](https://github.com/RusticStack/komorebi/pull/2) (em inglês).

</details>

<details>
<summary>Mais opções</summary>

- Desative **Mostrar o remetente e o assunto** para ocultar os detalhes das mensagens num ecrã partilhado.
- **Iniciar com o Windows** abre o Komorebi na área de notificação quando entra no Windows. Escreve um valor, `Komorebi`, em `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`, e remove-o quando o desativa.

</details>

O Komorebi cria as notificações neste PC. Não mostra notificações durante a primeira transferência de uma conta nova nem enquanto utiliza a janela de correio.
