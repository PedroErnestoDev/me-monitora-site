# Checklist de lançamento do Me Monitora

- [ ] Confirmar identificação do responsável pelo tratamento e fornecedor.
- [ ] Criar e testar caixa oficial de atendimento. Publicar somente endereço confirmado.
- [ ] Implementar solicitação externa de exclusão por e-mail ou formulário funcional, sem pedir senhas ou códigos. Confirmar identidade de forma proporcional e registrar atendimento com acesso restrito.
- [ ] Validar exclusão administrativa no Firebase Authentication, Firestore (incluindo subcoleções e ranking), RevenueCat e demais fornecedores conforme aplicável; confirmar retenções legais, prazos e backups.
- [ ] Finalizar política e termos com dados reais: responsável, contato, categorias, finalidades, bases legais, compartilhamentos, transferências, retenção, direitos, segurança, publicidade e assinaturas. Retirar avisos preliminares só após validação.
- [ ] Conferir Segurança dos dados na Play Console com os SDKs finais.
- [ ] Testar HTTPS, navegação móvel, teclado, contraste, imagens e links; medir Lighthouse/PageSpeed.
- [ ] Confirmar acesso público ao app-ads.txt e associação do domínio à ficha Google Play; conferir verificação no AdMob.
- [ ] Verificar domínio no Search Console e enviar sitemap.xml.
- [ ] Quando a ficha pública da Google Play estiver disponível, testar URL e trocar chamada principal por download. Manter aviso de pré-lançamento até então.
- [ ] Conferir limites e benefícios FREE/PRO com a versão distribuída.

Referências: https://support.google.com/googleplay/android-developer/answer/13327111 e https://support.google.com/admob/answer/9363762.
