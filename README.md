# Pausa | Navegador Cidadão

Protótipo de navegação assistida para pessoas idosas. O Pausa interrompe o caminho por um endereço não verificado sem abandonar a tarefa: o primeiro caso é retomar o acesso ao gov.br após trocar de celular.

**Para rodar:** baixe ou clone o repositório e abra `index.html` no navegador. Não precisa de chave ou instalação. A leitura em voz alta depende do navegador.

## Roteiro para a banca

1. Em **Experimentar com exemplos**, abra **Link suspeito**. Mostre o domínio identificado, o pedido de código do cenário fictício e a alternativa oferecida. O endereço recebido nunca é aberto.
2. Toque em **Ir para o guia**. A interface explica cada tela e indica onde tocar. Siga os dois controles destacados até a revisão: o fluxo avança automaticamente para a próxima etapa simulada. A única saída externa é um guia oficial pré-cadastrado, aberto se a pessoa escolher.
3. Volte para **Tela incompleta**. Sem o botão visível, o app não inventa uma instrução.
4. Em **Endereço conhecido**, mostre que a correspondência com o catálogo não autentica o remetente nem valida uma solicitação.

## Aderência e o que ainda não está integrado

| Exigência da trilha Navegador Cidadão | Nesta versão |
|---|---|
| Explicar a tela | Texto e narração nos estados simulados. |
| Indicar onde tocar | Destaque visual e rótulo textual nos dois passos simulados; nenhum destaque na tela incompleta. |
| Perguntas por voz / extração de dados da tela | Não implementadas. A narração é saída de áudio, não entrada por voz. |
| ScreenQA em português e IA Google | Não integrados ao protótipo estático. Não há avaliação no dataset nem análise de capturas reais. |

**Integração planejada para a entrega técnica:** enviar apenas imagens autorizadas ao Gemini; saída estruturada com texto observado e caixa do elemento. O cliente valida coordenadas; regras locais determinam o próximo passo. Nenhuma saída da IA vira URL, clique ou envio de dados. Avaliar a interpretação em uma amostra separada do ScreenQA em português e o destaque em telas anotadas manualmente; registrar tamanho da amostra e casos sem resposta. Não enviar capturas com documentos ou credenciais.

**Limites:** não acessa a conta, não monitora conversas, não abre endereços fornecidos, não guarda entradas e não verifica redirecionamentos. A automação é a transição pelo fluxo simulado; não opera serviços reais.

Fontes: [Guia oficial de recuperação](https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/atendimento-gov.br/duvidas-na-conta-gov.br/desativar-a-verificacao-em-duas-etapas/desativar-a-verificacao-em-duas-etapas) · [ScreenQA em português](https://huggingface.co/datasets/britoadriana/screen_qa_portuguese)

## Entrega da banca e teste Gemini
- [Dossiê e roteiro de 4 minutos](BANCA.md)
- `node teste-demo.cjs`: testes independentes da demo.
- `node gemini-screenqa.mjs --self-test`: validação de respostas sem API.
- Com Node 20+ e `GEMINI_API_KEY` no ambiente, execute `node gemini-screenqa.mjs` para analisar as três telas fictícias incluídas. Não cole a chave em arquivo público ou no navegador. Não envia telas de usuários.
