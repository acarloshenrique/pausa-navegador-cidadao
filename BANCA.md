# Pausa | Dossiê de apresentação
**Proposta:** um guia para pessoas idosas retomarem uma tarefa digital sem depender de um link recebido. Primeiro caso: dificuldade para gerar o código do gov.br após trocar de celular.

## Seis critérios da banca

| Critério | O que defender | Evidência para mostrar |
|---|---|---|
| Realidade do desafio | Uma tarefa, um ponto de travamento e um público definido: pessoas idosas tentando retomar o acesso ao gov.br. Não se promete recuperar qualquer conta. | Auditoria do TCU; demonstrar o pedido de código no cenário simulado. |
| Inovação e criatividade | O alerta preserva a intenção: em vez de encerrar a jornada no “não clique”, oferece um caminho para fazer a mesma tarefa. Não alegamos ser o primeiro detector de golpes. | Transição direta **Link suspeito → Ir para o guia**; caso de informação insuficiente. |
| Viabilidade | A checagem é local, sem conta, instalação ou backend na demo pública. O sistema automatiza a sequência simulada, não a operação de uma conta. | Demo publicada; regras e estados testados. Experimento Gemini separado, com imagens sintéticas e chave no ambiente local. |
| Fundamentação teórica | Triangulação: auditoria para dimensionar acesso; pesquisa para justificar canal; W3C/WAI para decisões de interface. Não confundir esses dados com resultado do projeto. | Indicadores e plano de teste abaixo. |
| Acessibilidade | Texto em português simples, botões grandes, foco de teclado visível, instruções textuais, narração opcional e estado que não depende só de cor. | Na demo, navegar por Tab, ampliar o texto e mostrar que a orientação continua escrita. Não alegar certificação WCAG nem acesso universal. |
| Pitch | Abertura com uma tarefa real, um número com denominador, demo curta e transparência sobre os limites. | Cronograma de 4 minutos e o guia abaixo. |

## Base e recorte
- **TCU, auditoria Cidadania Digital (2026):** entre pessoas de **80 anos ou mais**, quase uma em cinco não tem conta gov.br; entre as que têm conta nessa faixa, aproximadamente metade não a usou em 2025. Não é uma taxa de fraude, nem mede o efeito da troca de celular. [Fonte](https://portal.tcu.gov.br/imprensa/noticias/populacao-enfrenta-barreiras-para-acessar-servicos-publicos-digitais)
- **Cetic.br/NIC.br, pesquisa de privacidade (2026):** dos internautas de 16+ que relataram tentativa de golpe com seus dados, 84% citaram aplicativos de mensagens e 79% citaram ligações. Os canais se sobrepõem e o recorte não é restrito a idosos. [Fonte](https://cetic.br/pt/noticia/um-em-cada-tres-usuarios-de-internet-no-brasil-relatou-sofrer-tentativa-de-golpe-com-uso-de-seus-dados-pessoais-aponta-cetic-br/)
- **W3C/WAI:** a revisão sobre necessidades de usuários mais velhos recomenda aplicar orientações sobre ampliação, contraste, consistência e assistência. [Síntese WAI](https://www.w3.org/WAI/older-users/developing/) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- **ScreenQA PT:** dataset indicado na trilha para avaliar perguntas sobre telas. Os três exemplos sintéticos deste protótipo não são o dataset e não medem sua cobertura. [Referência da trilha](https://huggingface.co/datasets/britoadriana/screen_qa_portuguese)

## Validação
- **Engenharia:** três cenários de demonstração: suspeito, conhecido e incompleto. O último deve parar sem indicar um botão. 12 verificações locais da lógica/estados e 5 do validador Gemini passaram; isso não mede desempenho do modelo nem usabilidade.
- **IA:** com uma chave Gemini local, executar `node gemini-screenqa.mjs`. Registrar saídas brutas úteis e contagem de acertos dos exemplos sintéticos. Em ScreenQA PT, separar exemplos usados no desenvolvimento de uma amostra de teste; medir acerto da resposta e reportar tamanho, seleção, versão do modelo e erros. Medir localização apenas onde houver caixas de referência ou anotação manual independente. Na tela sem alvo, medir falsas instruções.
- **Piloto com pessoas idosas:** tarefas equivalentes sem e com guia, em ordem alternada; usar casos fictícios, sem credenciais, e consentimento. Medir conclusão sem ajuda (concluíram/total), mediana de tempo até a opção correta, compreensão do alerta (explicaram corretamente/total) e ações de risco. Separar por condição, incluir desistências e não generalizar a partir de um piloto pequeno.
- **Acessibilidade a validar antes de produção:** teclado, zoom 200%, largura de 320 px, contraste, leitores de tela em Android/iOS e uso por pessoas com diferentes graus de autonomia digital. Comparar problemas com critérios WCAG correspondentes.

## Pitch | 4 minutos, com demonstração

**0:00–0:40 | A situação**  
“Imagine trocar de celular e não conseguir gerar o código do gov.br. Aí chega uma mensagem oferecendo ajuda e pedindo esse código. O problema não é só saber se deve clicar. É precisar recuperar o acesso e não saber por onde continuar. O TCU encontrou que quase uma em cada cinco pessoas com 80 anos ou mais não tem conta gov.br. Entre as que têm, cerca de metade não a usou em 2025. Isso não explica cada caso, mas mostra por que acesso de verdade é mais do que ter login.”

**0:40–1:10 | O que muda**  
“O Pausa é um guia de navegação para pessoas idosas. Ele ajuda a fazer uma pausa antes de agir e, principalmente, devolve um próximo passo. Escolhemos um recorte: recuperar o acesso ao gov.br depois de trocar de aparelho. O risco aparece no mesmo fluxo em que a pessoa tenta resolver o problema.”

**1:10–2:30 | Demo ao vivo**  
Abra **Experimentar com exemplos → Link suspeito**. Aponte o domínio e o pedido de código fictício. “O Pausa não abre esse endereço. Em vez disso, oferece um caminho que não depende da mensagem.” Toque **Ir para o guia**, mostre o rótulo textual e o contorno do alvo, depois **Estou com dificuldade para gerar o código → Iniciar recuperação**. “A pessoa confirma cada etapa. Aqui terminamos numa simulação; fora dela, há um link fixo para o passo a passo oficial.” Volte e mostre **Tela incompleta**: “Se não estiver visível, a ferramenta não chuta.” Narre a tela se o áudio não estiver disponível.

**2:30–3:25 | Viabilidade e acessibilidade**  
“A análise do endereço acontece no navegador. O código escolhe os destinos; o modelo não cria links nem executa ações. Não pedimos senha, documento ou código, nem entramos em contas reais. Cada orientação aparece em texto, com botões grandes, foco de teclado e leitura em voz alta opcional. Por trás do protótipo, separamos as regras dos testes de visão com Gemini, para poder validar a IA sem delegar decisões de segurança a ela.” Se não executaram a API com chave, diga que o módulo existe, mas ainda não foi validado com a API nem com o dataset.

**3:25–4:00 | Como provar e fechar**  
“Nosso primeiro teste com pessoas idosas vai medir quantas chegam à opção certa sem ajuda, quanto tempo levam e se entenderam por que não deviam compartilhar o código. O objetivo não é dizer que um link é seguro. É ajudar a pessoa a seguir por um caminho que ela consegue entender e controlar.”
