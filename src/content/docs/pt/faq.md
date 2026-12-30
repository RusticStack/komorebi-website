---
title: Ler as perguntas frequentes
lede: Respostas curtas, para voltar depressa ao seu correio.
description: Respostas curtas sobre o preço do Komorebi, fornecedores de email, Gmail e Outlook.com, SmartScreen, privacidade, idiomas, o calendário e o que não vai fazer.
---

## O Komorebi é gratuito?

Sim. É gratuito e de código aberto, com a licença GPL-3.0-or-later. Sem anúncios, sem versão paga, sem conta para criar.

## Que fornecedores funcionam?

Qualquer fornecedor com IMAP e SMTP e uma palavra-passe ou palavra-passe de aplicação. 26 estão incluídos, como Gmail, iCloud Mail, Yahoo Mail e Fastmail, e cada um diz se precisa de palavra-passe de aplicação. Qualquer outro servidor entra com **Adicionar fornecedor**.

## Funciona com Gmail ou Outlook.com?

O Gmail funciona se a sua conta permitir [criar uma palavra-passe de aplicação](/pt/docs/adding-an-account). O Outlook.com e o Microsoft 365 exigem início de sessão da Microsoft, que o Komorebi não suporta. [Importar do Outlook clássico](/pt/docs/adding-an-account#outlook) também requer uma conta compatível.

## Porque é que o SmartScreen avisa?

O instalador ainda não tem assinatura Authenticode. [Confirme o SHA-256 do ficheiro](/pt/download#check) antes de o abrir.

## Envia alguma coisa a quem o faz?

Não. Não há telemetria nem servidor do Komorebi. Veja [o que sai do seu PC](/pt/docs/privacy-and-network).

## Que idiomas fala?

Inglês e português europeu. Segue o idioma de apresentação do Windows; **Definições > Geral > Idioma** pode fixar um.

## Porque pisca o botão na barra de tarefas sem aparecer uma faixa ou se ouvir som?

O Komorebi controla o piscar do botão em separado. Em **Definições > Geral > Faixa e som**, escolha **Testar notificação**. Se não receber o alerta de exemplo ou os avisos de correio novo, [verifique o menu do ícone, a conta e as notificações do Windows](/pt/docs/notifications-and-tray).

## Onde se muda o tema?

Abra [Definições > Aspeto](/pt/docs/appearance) para seguir o Windows, escolher um tema claro ou escuro ou definir as cores e o fundo. Não há temas de alto contraste.

## O que mudou no Komorebi 1.1?

Pode [inserir imagens nas mensagens](/pt/docs/composer), [usar tabelas nas assinaturas](/pt/docs/signatures), [gerir pastas](/pt/docs/keyboard-shortcuts#pastas) e importar contas do Outlook clássico. Sem mensagem selecionada, vê o correio por ler e os rascunhos. Quando já leu tudo, surge uma paisagem animada. Veja as [alterações](/pt/changelog).

## Tem calendário?

Não. Os convites aparecem num cartão com **Aceitar**, **Provisório** e **Recusar**. A resposta vai só para o organizador. Use **Guardar .ics** para abrir o convite na sua aplicação de calendário.

## Funciona em Arm, macOS ou Linux?

Não. Só Windows 10 e 11 em x64.

## Consegue ler correio S/MIME ou PGP?

Não. O correio cifrado aparece como cifrado, e pode guardá-lo para um programa que tenha a chave.

## Vai ter funcionalidades de IA?

Não. Funcionalidades de IA e telemetria estão fora dos objetivos do projeto.

## Onde comunico um problema?

Nos [pedidos do GitHub](https://github.com/RusticStack/komorebi/issues).
