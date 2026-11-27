# Pausa | Navegador Cidadão

Navegação assistida para pessoas idosas. Se um link recebido não puder ser confirmado, o Pausa ajuda a retomar a tarefa por outro caminho. Primeiro caso: recuperar o acesso ao gov.br após trocar de celular.

**Para rodar localmente:** baixe o repositório e abra `index.html` no navegador. Não precisa instalar nada. O áudio depende do navegador.

## Demo para a banca

1. Em **Experimentar com exemplos**, abra **Link suspeito**. Veja o domínio identificado e a orientação sobre o pedido fictício de código. O link não é aberto.
2. Toque em **Ir para o guia**. O protótipo explica a tela, aponta onde tocar e avança entre duas etapas simuladas. A saída externa leva a um guia oficial pré-cadastrado e depende de um toque da pessoa.
3. Teste **Tela incompleta**. Sem o botão visível, a demo não indica onde tocar.
4. Teste **Endereço conhecido**. A correspondência com o catálogo não comprova quem enviou a mensagem.

## Escopo técnico

- **Em funcionamento:** análise local de endereço; explicação e destaque em telas simuladas; fluxo guiado; leitura em voz alta opcional.
- **Ainda não integrado:** Gemini, perguntas por voz, interpretação de capturas reais e avaliação no ScreenQA em português. A automação atual não opera contas ou sistemas reais.
- **Próximo passo:** Gemini devolve evidência visível e coordenadas; o aplicativo valida as coordenadas e as ações. Um resultado do modelo nunca vira um link ou clique real.

O protótipo não solicita CPF, senhas, códigos ou documentos; não coleta conversas nem abre links digitados. Projeto independente, sem vínculo com o GOV.BR.

[Guia oficial de recuperação](https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/atendimento-gov.br/duvidas-na-conta-gov.br/desativar-a-verificacao-em-duas-etapas/desativar-a-verificacao-em-duas-etapas) · [ScreenQA em português](https://huggingface.co/datasets/britoadriana/screen_qa_portuguese)
