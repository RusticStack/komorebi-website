---
title: Confiar no seu servidor
lede: Para um servidor de correio autoassinado ou com AC privada, em quatro cliques.
description: Fixe no Komorebi o certificado de um servidor de correio autoassinado ou com AC privada, pelo certificado exato, pela chave ou pela AC emissora.
---

1. Prima **Rever certificado** quando uma verificação falha num certificado não fidedigno.
2. Compare a impressão digital SHA-256 com a que o seu servidor indica.
3. Escolha **Este certificado exato**, **Esta chave do servidor** ou **A AC emissora** e confirme.

Nada é guardado antes de confirmar, e nenhuma palavra-passe é enviada antes de a ligação segura estar estabelecida.

> **Se o certificado mudar.** O Komorebi verifica-o de acordo com a opção que escolheu. Se a verificação falhar, para antes de enviar a palavra-passe. **Rever certificado** mostra a impressão digital antiga e a nova.

<details>
<summary>Qual escolher</summary>

- **Este certificado exato:** uma renovação exige nova revisão.
- **Esta chave do servidor:** resiste a uma renovação que mantém a chave.
- **A AC emissora** exige um certificado válido para o nome do servidor e uma cadeia de certificação até à AC escolhida.
- **Esquecer certificado**, na página da conta, remove a fixação.

</details>
