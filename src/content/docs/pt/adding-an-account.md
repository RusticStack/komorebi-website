---
title: Adicionar uma conta
lede: Inicie sessão com o seu endereço de e-mail ou importe contas do Outlook clássico.
description: Adicione uma conta ao Komorebi, crie uma palavra-passe de aplicação para o Gmail ou outro fornecedor ou importe contas e assinaturas do Outlook clássico neste PC.
---

1. Prima **Adicionar a sua conta de e-mail**. Para outra conta, use **Definições > Contas > Adicionar outra conta**.
2. Escreva o seu endereço de e-mail e prima **Continuar**. Se o Komorebi não encontrar o fornecedor, procure-o na lista ou prima **Adicionar fornecedor**.
3. Introduza a palavra-passe da conta ou, se lhe for pedida, a palavra-passe de aplicação. Prima **Iniciar sessão**.

Em **Personalizar**, adicione um nome e uma assinatura e prima **Concluir**, ou prima **Ignorar**. Quando aparecer **Está tudo pronto**, prima **Abrir a caixa de entrada**.

> **Palavras-passe de aplicação no Gmail e noutros serviços.** Se lhe for pedido, ative primeiro a verificação em dois passos. Prima **Criar palavra-passe de aplicação** e confirme para abrir a página do fornecedor no browser. Cole a nova palavra-passe no Komorebi. A aplicação remove os espaços e guarda a palavra-passe no Gestor de Credenciais do Windows.

<details>
<summary>Importar do Outlook clássico</summary>
<div id="outlook">

1. Escolha **Importar do Outlook** no ecrã de boas-vindas ou em **Definições > Contas**.
2. Selecione as contas e assinaturas deste PC que pretende importar e prima **Continuar**.
3. Inicie sessão em cada conta. O Komorebi transfere o correio do servidor e nunca lê as palavras-passe guardadas no Outlook.

O novo Outlook guarda as contas e assinaturas online, pelo que não há nada a importar deste PC. A importação não permite adicionar contas do Outlook.com ou do Microsoft 365.

</div>
</details>

<details>
<summary>Os 26 fornecedores</summary>

- **Palavra-passe de aplicação:** AOL Mail, Fastmail, Gmail, Google Workspace, iCloud Mail, Infomaniak, Posteo, Yahoo Mail. Libero Mail e Purelymail só se tiver a verificação em dois passos.
- **Ative primeiro o IMAP** no GMX, GMX.com, WEB.DE, Zoho Mail e Yandex Mail. O Yandex também pede uma palavra-passe de aplicação, tal como o Zoho com a verificação em dois passos. O mail.com requer um plano pago.
- **Palavra-passe da conta:** Free, mailbox.org, Orange, Postale.io, Seznam Email.
- **O Proton Mail** requer o Proton Mail Bridge em execução neste PC.
- **Outlook.com** e **Microsoft 365** aparecem na lista, mas estão indisponíveis porque o Komorebi ainda não permite iniciar sessão com a Microsoft.

Se não tiver definições para o seu domínio, o Komorebi procura o fornecedor de correio quando prime **Continuar**. Também pode obter um [ícone para a conta a partir do seu domínio](/pt/docs/privacy-and-network).

</details>

<details>
<summary>Qualquer outro servidor</summary>

- Prima **Adicionar fornecedor** e preencha os servidores IMAP e SMTP. As ligações em texto simples são recusadas.
- Um servidor de reencaminhamento na sua própria rede pode usar **Este servidor não precisa de início de sessão para enviar**.
- Num servidor autoassinado, prima **Rever certificado**: [Confiar no seu servidor](/pt/docs/certificates).

</details>

<details>
<summary>Se não ligar</summary>

- Uma verificação falhada diz o que correu mal. **Mostrar detalhes** lista todos os passos.
- O Komorebi não tem o botão **Iniciar sessão com o Google**. Se a sua conta Google não permitir criar palavras-passe de aplicação, ainda não a pode adicionar.
- Use **Definir nome de utilizador** se o nome de início de sessão for diferente do endereço.

</details>

Remover uma conta deixa o correio no servidor; os rascunhos e as mensagens da Caixa de saída dessa conta perdem-se, e o Komorebi diz primeiro quantos são.
