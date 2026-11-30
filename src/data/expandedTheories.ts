export const expandedTheories = {
  "00000000-0000-4000-8000-000000003030": {
    objective:
      "Distinguir tensão, corrente e resistência e explicar como essas grandezas se relacionam em um circuito simples.",
    prerequisites:
      "Não exige conhecimentos anteriores de eletrônica. É útil reconhecer números decimais e unidades de medida.",
    competency:
      "Interpretar tensão, corrente e resistência em circuitos simples de baixa tensão.",
    next: "Ao final, retome as três grandezas e confira como cada uma participa do funcionamento do circuito.",
    summary: [
      "Tensão é a diferença de potencial entre dois pontos e sua unidade é o volt.",
      "Corrente mede o fluxo de carga por tempo e sua unidade é o ampere.",
      "Resistência expressa oposição à corrente e sua unidade é o ohm.",
      "A lei de Ohm relaciona as três grandezas em componentes aproximadamente ôhmicos.",
      "Circuitos reais também dependem dos limites da fonte, da potência e da segurança dos componentes.",
    ],
    steps: [
      {
        title: "Circuito elétrico e transferência de energia",
        text: `Um circuito elétrico é um conjunto de componentes conectados de modo que cargas elétricas possam se deslocar por um caminho. Para haver corrente contínua em um circuito simples, esse caminho precisa estar fechado: deve existir uma ligação desde um terminal da fonte, passando pelos componentes, até o outro terminal. Uma pilha, por exemplo, transforma energia química em energia elétrica. Uma lâmpada ou um resistor recebe parte dessa energia e a transforma principalmente em luz ou calor.

Os fios não “gastam” corrente conforme ela avança. Em um circuito simples em série, a mesma corrente atravessa os componentes do caminho. O que é transferido e transformado é energia. Essa distinção evita uma explicação comum, mas incorreta, segundo a qual a corrente sairia forte da pilha e voltaria fraca. As cargas já existem no material condutor; a fonte estabelece condições para seu movimento organizado.

Um interruptor aberto interrompe o caminho e impede a corrente contínua. Quando ele fecha o caminho, a corrente pode surgir em todo o circuito. Isso não significa que qualquer ligação seja segura. Os exemplos desta aula tratam apenas de fontes didáticas de baixa tensão. A rede elétrica de uma residência pode causar choque, queimadura e incêndio e não deve ser usada em testes escolares improvisados.`,
      },
      {
        title: "Tensão: diferença de potencial",
        text: `Tensão elétrica é a diferença de potencial elétrico entre dois pontos. Ela expressa quanta energia por unidade de carga pode ser transferida entre esses pontos. Sua unidade é o volt, representado por V. Por ser uma diferença, a tensão sempre é medida ou informada entre dois locais: entre os terminais de uma pilha, entre as extremidades de um resistor ou entre dois pontos de uma placa.

Uma pilha identificada como 1,5 V mantém aproximadamente essa diferença entre seus terminais dentro de determinadas condições de uso. Se duas pilhas adequadas forem associadas em série, suas tensões podem se somar. Entretanto, a tensão nominal impressa na fonte não informa sozinha qual corrente circulará. A corrente também depende do caminho conectado, de sua resistência e das limitações internas da própria fonte.

O voltímetro mede tensão e é conectado em paralelo com os dois pontos comparados. Em termos conceituais, ele observa a diferença de potencial sem substituir o caminho principal do circuito. A analogia com diferença de pressão em um encanamento pode ajudar no início, desde que seus limites sejam reconhecidos: elétrons não são água, fios não são canos vazios e fenômenos elétricos seguem propriedades próprias. A analogia explica uma diferença que favorece movimento, mas não substitui o modelo elétrico.`,
      },
      {
        title: "Corrente: movimento ordenado de cargas",
        text: `Corrente elétrica é a taxa de passagem de carga por uma seção do condutor. Sua unidade é o ampere, A. Um ampere corresponde à passagem de um coulomb de carga por segundo. Em circuitos eletrônicos escolares são comuns valores menores, expressos em miliamperes: 1 mA equivale a 0,001 A, e 20 mA equivalem a 0,020 A.

Nos metais, os elétrons são os portadores de carga que se deslocam. Por convenção histórica, porém, o sentido da corrente é representado do terminal positivo para o negativo no circuito externo. Esse sentido convencional é oposto ao deslocamento médio dos elétrons, mas continua sendo o padrão adotado em esquemas e cálculos. Usar a convenção de forma consistente é mais importante do que alternar entre os dois sentidos.

O amperímetro mede corrente e precisa fazer parte do caminho percorrido por ela, isto é, deve ser conectado em série. Ligá-lo diretamente entre os terminais de uma fonte pode criar um caminho de resistência muito baixa, produzir corrente elevada e danificar o instrumento ou a fonte. Em aplicações reais, fusíveis e outros dispositivos de proteção interrompem correntes acima do limite previsto. A corrente, portanto, não é uma quantidade escolhida isoladamente pela fonte: ela resulta da tensão aplicada, das características da carga e das condições do circuito.`,
      },
      {
        title: "Resistência e lei de Ohm",
        text: `Resistência elétrica descreve a oposição de um componente à passagem de corrente. Sua unidade é o ohm, representado por Ω. Resistores são fabricados para oferecer valores conhecidos de resistência e podem limitar corrente, dividir tensões e ajustar sinais. Fios também possuem resistência, embora ela seja frequentemente pequena nos modelos introdutórios. Materiais, dimensões e temperatura influenciam esse valor.

Para componentes que apresentam comportamento aproximadamente ôhmico em determinada faixa, tensão, corrente e resistência se relacionam pela lei de Ohm: V = R × I. A mesma relação pode ser escrita como I = V ÷ R ou R = V ÷ I. Se uma fonte ideal de 6 V for aplicada a um resistor de 300 Ω, a corrente calculada será I = 6 ÷ 300 = 0,02 A, equivalente a 20 mA. Se a resistência passar para 600 Ω e a tensão permanecer em 6 V, a corrente será 0,01 A, ou 10 mA.

Esse resultado mostra uma relação importante: mantendo a tensão, aumentar a resistência reduz a corrente. Mantendo a resistência, aumentar a tensão eleva a corrente. A lei não autoriza ignorar os limites dos componentes. Resistores dissipam energia na forma de calor, e fontes possuem limites de corrente. Além disso, componentes como LEDs não mantêm resistência constante em todas as condições; por isso seus dados técnicos precisam ser consultados antes de uma montagem real.`,
      },
      {
        title: "Como interpretar as três grandezas",
        text: `Tensão, corrente e resistência descrevem aspectos diferentes do mesmo circuito. A tensão é comparada entre dois pontos e expressa diferença de potencial. A corrente é observada através de um caminho e expressa fluxo de carga por tempo. A resistência caracteriza como um componente ou trecho se opõe à corrente. Por isso, seus símbolos e unidades não podem ser trocados: tensão usa V e volts; corrente usa I e amperes; resistência usa R e ohms.

Considere uma lanterna de baixa tensão. As pilhas fornecem uma diferença de potencial; o circuito fechado permite corrente; a lâmpada, o LED e os demais componentes apresentam características que limitam essa corrente e transformam energia. Se houver um contato aberto, existe tensão nos terminais da fonte, mas não há corrente contínua pelo caminho interrompido. Se um curto-circuito unir os terminais por uma resistência muito baixa, a corrente pode atingir valor perigoso para a fonte e para os condutores.

Em resumo: uma fonte não “envia uma corrente fixa” a qualquer aparelho, e um resistor não elimina tensão ou corrente por completo. O comportamento depende da conexão entre todos os elementos. Diagramas e cálculos simplificados ajudam a prever esse comportamento, enquanto medições confirmam o que ocorre no circuito real. Toda comparação deve registrar a unidade usada e respeitar os limites de tensão, corrente, potência e segurança informados pelo fabricante.`,
      },
    ],
  },
  "00000000-0000-4000-8000-000000000321": {
    objective:
      "Explicar os princípios de uma API REST e interpretar contratos HTTP, representações, validações e respostas de erro.",
    prerequisites:
      "Conhecer requisições HTTP, métodos, caminhos, cabeçalhos, corpo e códigos de status.",
    competency:
      "Interpretar e documentar contratos de recursos em uma API REST.",
    next: "Ao final, revise como recursos, métodos, representações e estados HTTP formam um contrato coerente.",
    summary: [
      "REST organiza a comunicação em torno de recursos e representações identificáveis.",
      "Métodos HTTP possuem semânticas próprias, incluindo segurança e idempotência.",
      "JSON válido ainda precisa atender aos tipos e às regras do domínio.",
      "Autenticação identifica; autorização determina quais operações são permitidas.",
      "Status, erros, paginação e versionamento fazem parte do contrato público da API.",
    ],
    steps: [
      {
        title: "API, contrato e estilo REST",
        text: `Uma interface de programação de aplicações, ou API, estabelece como sistemas trocam informações. Ela funciona como um contrato: define quais operações estão disponíveis, quais dados devem ser enviados, quais respostas podem voltar e como falhas são comunicadas. O contrato reduz suposições entre quem oferece um serviço e quem o utiliza. Uma documentação correta precisa corresponder ao comportamento real do servidor, inclusive nos casos de erro.

REST é um estilo arquitetural descrito por Roy Fielding para sistemas distribuídos. Ele não é um protocolo separado nem um formato de arquivo. APIs chamadas de REST usam normalmente HTTP e organizam a comunicação em torno de recursos. Um recurso é algo que o sistema consegue identificar, como um produto, um pedido ou uma matrícula. A representação é a forma enviada pela rede para descrever o estado desse recurso, frequentemente em JSON.

Entre as restrições do REST estão a separação entre cliente e servidor, a ausência de estado de sessão obrigatório no servidor entre requisições, o uso de uma interface uniforme e a possibilidade de respostas indicarem condições de cache. Na prática comercial, muitas APIs adotam parte desses princípios. Por isso, chamar uma API de REST não basta para avaliar sua qualidade: é necessário observar se seus endereços, métodos, mensagens e estados formam um contrato previsível.`,
      },
      {
        title: "Recursos, endereços e métodos HTTP",
        text: `Um endereço deve identificar o recurso, enquanto o método HTTP expressa a operação pretendida. A coleção de produtos pode ser representada por /produtos e um item específico por /produtos/42. Nesse modelo, GET /produtos consulta a coleção, GET /produtos/42 consulta um item, POST /produtos solicita a criação de um item e DELETE /produtos/42 solicita sua remoção. Nomes de recursos costumam ser substantivos; verbos como “buscarProduto” no caminho duplicam uma informação que o método já fornece.

Os métodos também carregam propriedades semânticas. GET deve ser seguro no sentido de não solicitar alteração de estado. PUT costuma substituir a representação de um recurso em um endereço conhecido, enquanto PATCH descreve uma alteração parcial. DELETE solicita remoção. Um método é idempotente quando repetir a mesma solicitação produz o mesmo efeito pretendido no estado do servidor. GET, PUT e DELETE são definidos como idempotentes; POST não possui essa garantia por padrão.

Idempotência não significa que todas as respostas serão idênticas. Repetir DELETE pode retornar sucesso na primeira chamada e indicar ausência depois, mas o recurso continua removido. Também não significa que registros técnicos, métricas ou datas nunca mudam. A propriedade se refere ao efeito solicitado sobre o recurso. Respeitar essas semânticas melhora a previsibilidade para navegadores, bibliotecas, caches e mecanismos de repetição.`,
      },
      {
        title: "Representações JSON e tipos de dados",
        text: `JSON representa objetos por pares de nome e valor. Em {"nome":"Lápis","preco":2.5,"ativo":true}, nome é texto, preco é número e ativo é booleano. Textos e nomes de propriedades usam aspas duplas; números e booleanos não. Um valor também pode ser nulo, uma lista ou outro objeto. A sintaxe correta não garante que os dados façam sentido para o domínio: um preço negativo é JSON válido, mas pode ser inválido para um catálogo.

O cabeçalho Content-Type informa o formato do corpo. Ao enviar JSON, o cliente normalmente usa application/json. O cabeçalho Accept pode indicar os formatos que o cliente sabe receber. Essa negociação evita interpretar bytes sem conhecer sua representação. Codificação de caracteres também importa, especialmente em nomes com acentos, embora JSON trocado na Web seja normalmente codificado em UTF-8.

Um contrato deve distinguir campos obrigatórios, opcionais e somente de leitura. Em uma criação, nome e preço podem ser obrigatórios, enquanto id e criadoEm são gerados pelo servidor. Se um campo opcional não aparece, isso pode ter significado diferente de aparecer explicitamente com valor null. Essas escolhas precisam ser documentadas. Alterar o tipo de preco de número para texto, por exemplo, pode quebrar clientes existentes mesmo que o nome do campo permaneça igual.`,
      },
      {
        title: "Validação, autenticação e autorização",
        text: `Validar é conferir se a entrada atende ao contrato antes de alterar dados. A validação sintática verifica se o corpo pode ser lido como JSON. A validação estrutural confere campos, tipos e formatos. A validação de domínio aplica regras do negócio, como preço não negativo ou código de produto único. Mensagens de erro devem identificar o problema sem revelar dados internos, comandos de banco ou detalhes que facilitem ataques.

Autenticação responde quem realizou a solicitação; autorização decide o que essa identidade pode fazer. Um usuário autenticado não recebe automaticamente permissão para alterar qualquer produto. O servidor deve executar a verificação de autorização em cada operação protegida. Ocultar um botão na interface melhora a experiência, mas não protege o endpoint, pois um cliente pode enviar a requisição diretamente.

Dados recebidos são não confiáveis, mesmo quando vieram da própria interface do sistema. Limites de tamanho, formatos permitidos e consultas parametrizadas ajudam a reduzir abusos. Credenciais e tokens não devem aparecer no caminho da URL, onde podem ser registrados em históricos e logs. HTTPS protege os dados em trânsito entre as partes autenticadas, mas não corrige permissões mal configuradas nem validações ausentes. Segurança faz parte do contrato e não é uma etapa opcional posterior.`,
      },
      {
        title: "Códigos de status e respostas de erro",
        text: `O código de status resume o resultado HTTP. Uma consulta bem-sucedida costuma retornar 200. Uma criação pode retornar 201 e indicar o endereço do novo recurso. Uma remoção concluída sem corpo pode usar 204. Entre os erros do cliente, 400 indica uma requisição inválida de forma geral, 401 indica ausência ou falha de autenticação, 403 indica que a identidade reconhecida não tem permissão, 404 indica recurso não encontrado e 409 pode representar conflito com o estado atual.

Falhas inesperadas no servidor pertencem à faixa 5xx. Retornar 500 para um preço inválido esconde um erro de entrada como se fosse defeito interno. Retornar 200 com um corpo dizendo “erro” também prejudica clientes, monitoramento e intermediários. O status deve ser combinado com um corpo de erro estável, por exemplo um código interno documentado, uma mensagem compreensível e detalhes associados aos campos inválidos.

Nem todo detalhe deve ser exposto. Uma mensagem pública pode informar que a solicitação não foi processada e fornecer um identificador de correlação, enquanto os registros protegidos guardam a causa técnica. Esse identificador permite relacionar a experiência do cliente aos logs sem publicar rastros de pilha. Consistência é essencial: erros equivalentes precisam manter estrutura semelhante em todos os endpoints.`,
      },
      {
        title: "Evolução, paginação e qualidade do contrato",
        text: `Uma API muda ao longo do tempo. Adicionar um campo opcional costuma ser menos arriscado do que remover um campo ou alterar seu tipo. Clientes robustos devem tolerar propriedades novas, mas o servidor ainda precisa planejar compatibilidade. Estratégias de versão incluem caminhos como /v1/produtos, cabeçalhos ou negociação de mídia. Nenhuma estratégia elimina a necessidade de comunicar mudanças, manter documentação e definir um período de migração.

Coleções grandes exigem paginação. A resposta pode informar itens, limite e um cursor para a próxima página. Paginação por cursor tende a ser mais estável quando novos registros entram durante a navegação; paginação por número e deslocamento é simples, mas pode repetir ou omitir itens se a coleção mudar. Filtros e ordenação também devem possuir nomes, formatos e limites documentados para evitar consultas imprevisíveis ou excessivamente caras.

Um contrato de qualidade descreve exemplos de sucesso e de erro, autenticação, limites, paginação, idempotência e compatibilidade. Também diferencia fatos garantidos de detalhes internos que podem mudar. Em resumo, REST não se resume a usar JSON sobre HTTP. A clareza nasce da combinação entre recursos identificáveis, métodos usados conforme sua semântica, representações bem definidas, validação consistente, estados HTTP corretos e evolução controlada.`,
      },
    ],
  },
  "00000000-0000-4000-8000-000000000322": {
    objective:
      "Analisar falhas parciais entre serviços e comparar estratégias de timeout, repetição, idempotência, compensação e observabilidade.",
    prerequisites:
      "Compreender requisições HTTP, APIs, códigos de status, recursos e operações idempotentes.",
    competency:
      "Raciocinar sobre consistência e recuperação em operações distribuídas.",
    next: "Ao final, revise como decidir entre repetir, consultar, compensar ou aguardar quando o resultado de uma operação é incerto.",
    summary: [
      "Em sistemas distribuídos, ausência de resposta não comprova ausência de efeito.",
      "Timeouts limitam a espera, enquanto retries exigem limites, backoff e análise de idempotência.",
      "Chaves de idempotência e deduplicação reduzem efeitos repetidos, mas não substituem coordenação.",
      "Outbox, sagas e compensações ajudam serviços independentes a alcançar estados consistentes.",
      "Observabilidade, isolamento e reconciliação tornam falhas ambíguas detectáveis e recuperáveis.",
    ],
    steps: [
      {
        title: "Por que sistemas distribuídos falham de modo parcial",
        text: `Em uma aplicação executada por um único processo, uma falha costuma ser percebida no mesmo local em que ocorreu. Em um sistema distribuído, componentes independentes comunicam-se por uma rede. O serviço de pedidos pode registrar uma compra, o serviço de estoque pode reservar um item e o serviço de pagamentos pode autorizar uma cobrança. Cada componente possui processamento, armazenamento, disponibilidade e tempo próprios. A operação completa deixa de ser um único acontecimento indivisível.

Uma falha parcial ocorre quando algumas partes continuam funcionando e outras não. O pedido pode ter sido salvo, mas a resposta pode se perder. O pagamento pode ter sido aprovado enquanto o serviço de pedidos aguarda até seu limite. A rede pode permitir tráfego em uma direção e atrasar a direção contrária. Assim, “não recebi resposta” não equivale a “a operação não aconteceu”. Essa ambiguidade é uma das diferenças centrais entre um erro local e uma falha distribuída.

Não existe um observador com conhecimento instantâneo de todo o sistema. Relógios podem divergir, mensagens podem atrasar e processos podem reiniciar. Por isso, decisões precisam basear-se em estados persistidos, identificadores e evidências observáveis. Um desenho responsável identifica quais resultados são possíveis em cada etapa, quais transições podem ser repetidas e como estados incompletos serão descobertos. Separar serviços amplia autonomia e escalabilidade em certos contextos, mas cobra o custo de tratar coordenação, consistência e operação.`,
      },
      {
        title: "Timeouts, prazos e cancelamento",
        text: `Um timeout define quanto tempo um cliente espera por determinado evento antes de considerar que a espera terminou. Ele impede que recursos fiquem presos indefinidamente e ajuda o sistema a responder dentro de um prazo. Contudo, o timeout descreve o conhecimento do cliente, não o estado definitivo do servidor. Quando o prazo expira, a resposta é desconhecida: a solicitação pode não ter chegado, pode estar em processamento, pode ter sido concluída sem que a resposta voltasse ou pode ter falhado.

O valor do timeout precisa considerar a latência esperada, os objetivos de serviço e o orçamento total da operação. Se uma página dispõe de dois segundos para responder, três chamadas sequenciais com timeout de dois segundos não cabem nesse orçamento. Prazos devem ser propagados para serviços dependentes, permitindo que uma tarefa sem utilidade seja interrompida antes de consumir mais recursos. Cancelar a espera do cliente, entretanto, não garante que o servidor consiga desfazer uma alteração já confirmada.

Timeouts excessivamente curtos transformam lentidão tolerável em falhas e estimulam repetições. Excessivamente longos acumulam conexões, filas e memória enquanto usuários aguardam. Em sobrecarga, essa ocupação pode ampliar a própria falha. É comum combinar prazos com limites de concorrência, filas controladas e rejeição antecipada de trabalho que o sistema não consegue concluir. A escolha deve ser medida em condições reais e revisada, não copiada como um número universal.`,
      },
      {
        title: "Repetições, backoff e tempestades de tráfego",
        text: `Repetir uma chamada pode recuperar falhas transitórias, como uma conexão interrompida antes do envio. Também pode multiplicar um efeito já realizado. Antes de configurar retries, é necessário classificar a operação e o erro. Uma consulta idempotente pode tolerar repetição com mais segurança. Uma criação sem proteção pode gerar dois pedidos; uma cobrança repetida pode gerar prejuízo. Erros permanentes, como dados inválidos ou falta de autorização, não se tornam corretos por repetição.

Repetições imediatas de muitos clientes podem formar uma tempestade de tráfego justamente quando o serviço está degradado. Backoff exponencial aumenta o intervalo entre tentativas. Jitter acrescenta uma variação aleatória para evitar que todos os clientes retornem ao mesmo tempo. Também deve existir um limite de tentativas e um prazo total. Sem esses controles, cada camada pode repetir a chamada da camada seguinte e ampliar geometricamente a carga.

Uma política pode permitir nova tentativa para perda de conexão, 502, 503 ou 504, conforme o contrato, e impedir repetição automática para a maioria dos erros 4xx. Ainda assim, o código de status isolado não prova se uma alteração aconteceu. O cliente precisa saber se a operação é idempotente e como recuperar seu resultado. Métricas devem separar chamadas originais de tentativas adicionais, pois uma taxa alta de sucesso após retries pode esconder degradação e aumento significativo de latência.`,
      },
      {
        title: "Idempotência e deduplicação",
        text: `Uma operação idempotente pode ser aplicada mais de uma vez sem alterar o efeito final pretendido após a primeira aplicação. Atualizar o endereço de um pedido para um valor específico tende a ser idempotente; incrementar um saldo em dez unidades não é, pois cada execução acrescenta novamente. Em HTTP, métodos possuem semânticas esperadas, mas o sistema precisa implementá-las corretamente. Um endpoint PUT não se torna seguro apenas por receber esse nome.

Para operações como criação ou pagamento, o cliente pode enviar uma chave de idempotência única para a intenção de negócio. O servidor registra a chave junto ao resultado. Se receber novamente a mesma chave e os mesmos parâmetros, retorna o resultado associado em vez de executar o efeito outra vez. Se a chave for reutilizada com parâmetros diferentes, deve haver conflito. O registro precisa ser persistente e a verificação deve ocorrer de forma atômica em relação ao efeito protegido.

A duração do registro de deduplicação faz parte do contrato. Se a chave expira depois de um dia, uma repetição posterior pode ser tratada como nova operação. Escopo também importa: uma chave pode ser única por conta, por endpoint ou globalmente. Gerar uma chave nova em cada retry destrói a proteção, pois o servidor enxerga novas intenções. Idempotência reduz duplicações, mas não fornece uma transação automática entre vários serviços; cada efeito externo ainda exige coordenação e rastreamento.`,
      },
      {
        title: "Consistência, transações locais e padrão outbox",
        text: `Um banco relacional pode garantir uma transação atômica dentro de seu próprio limite: todas as alterações confirmam ou nenhuma confirma. Quando uma operação envolve bancos e serviços independentes, uma única transação distribuída pode não estar disponível ou ser inadequada ao ambiente. O sistema passa a aceitar períodos de consistência eventual, nos quais diferentes componentes convergem depois, desde que transições e estados intermediários sejam explícitos.

Um problema clássico aparece quando um serviço salva um pedido e depois publica um evento. Se o processo falha entre essas ações, o pedido existe sem evento. Se publica primeiro e falha antes de salvar, consumidores recebem algo que o produtor não confirmou. O padrão transactional outbox grava a alteração de negócio e uma mensagem de saída na mesma transação local. Um publicador separado lê a outbox e envia a mensagem. A publicação pode ocorrer mais de uma vez, portanto consumidores ainda precisam ser idempotentes.

Mensageria também não significa entrega exatamente uma vez em todo o efeito de negócio. Plataformas podem oferecer garantias específicas, mas aplicações precisam considerar redelivery, ordenação por chave, mensagens atrasadas e consumidores reiniciados. Identificadores de evento, versões e registros de processamento ajudam a deduplicar. O objetivo não é fingir que atrasos não existem, mas construir um fluxo que alcance um estado válido mesmo quando mensagens se repetem ou chegam depois.`,
      },
      {
        title: "Sagas e ações compensatórias",
        text: `Uma saga organiza uma operação longa como uma sequência de transações locais. Cada etapa confirma sua própria alteração e publica o resultado necessário para a próxima. Se uma etapa posterior falha, ações compensatórias podem reduzir ou reverter efeitos anteriores. Em um pedido, reservar estoque, autorizar pagamento e criar expedição são etapas distintas. Se a autorização falha de forma confirmada, liberar a reserva pode ser a compensação adequada.

Compensar não é voltar no tempo. Um e-mail enviado não pode ser apagado da caixa do destinatário; uma cotação pode ter mudado; um reembolso não é igual a nunca ter cobrado. A ação compensatória é uma nova operação de negócio, sujeita a falhas e auditoria. Ela também precisa ser idempotente, pois o coordenador pode repeti-la. Estados como PAGAMENTO_PENDENTE, CANCELAMENTO_SOLICITADO e REEMBOLSO_CONCLUÍDO tornam a situação mais fiel do que um único campo “sucesso”.

Sagas podem ser coordenadas por orquestração, com um componente decidindo os próximos comandos, ou por coreografia, com serviços reagindo a eventos. A orquestração facilita visualizar o fluxo, mas concentra lógica no coordenador. A coreografia reduz um coordenador central, porém pode ocultar dependências em uma cadeia de eventos. A escolha depende da complexidade, da governança e da capacidade operacional. Em ambos os casos, transições permitidas e responsáveis por cada compensação precisam estar documentados.`,
      },
      {
        title: "Observabilidade e diagnóstico por correlação",
        text: `Recuperar falhas exige saber o que aconteceu. Logs isolados por servidor são insuficientes quando uma solicitação atravessa muitos componentes. Um identificador de correlação acompanha o fluxo e permite reunir registros relacionados. Em rastreamento distribuído, cada operação é um span, e relações de causa formam um trace. Métricas mostram tendências agregadas, como taxa de erros, latência por percentil, saturação de filas e quantidade de retries.

Logs devem registrar eventos de domínio e decisões relevantes: identificador do pedido, chave de idempotência, estado anterior, novo estado, dependência chamada e categoria do resultado. Não devem expor senhas, tokens, dados completos de pagamento ou informações pessoais desnecessárias. Identificadores ajudam a investigar sem transformar observabilidade em vazamento. Horários precisam usar referência consistente e incluir fuso ou UTC para permitir comparação.

Alertas devem refletir impacto e ação possível. Um único timeout pode ser ruído; crescimento de timeouts, fila acumulada e queda na conclusão de pedidos indicam incidente. Dashboards precisam diferenciar falha inicial, repetição recuperada e resultado final. Sem essa separação, um sistema pode parecer saudável porque conclui operações depois de várias tentativas, enquanto usuários enfrentam lentidão e a infraestrutura opera perto do limite. Observabilidade é parte do desenho de confiabilidade, não um adorno instalado após a falha.`,
      },
      {
        title: "Isolamento de falhas e controle de sobrecarga",
        text: `Uma dependência degradada pode consumir conexões, threads e memória de todos os serviços que aguardam por ela. Se esses recursos se esgotam, uma falha inicialmente localizada se propaga. O isolamento procura limitar esse alcance. Pools separados, limites de concorrência e filas com capacidade conhecida impedem que um tipo de operação ocupe todos os recursos disponíveis. O padrão é comparado às divisões estanques de uma embarcação: um compartimento afetado não deve inundar os demais.

Um circuit breaker acompanha os resultados recentes de uma dependência. Quando as falhas ultrapassam um critério, ele abre e rejeita temporariamente novas chamadas, evitando esperas que provavelmente terminariam em erro. Depois de um intervalo, um número controlado de chamadas verifica se houve recuperação. O mecanismo não conserta a dependência e não substitui timeout. Ele reduz pressão e permite recuperação, mas seus limites precisam evitar tanto abertura por ruído quanto insistência durante uma indisponibilidade real.

Quando uma chamada é recusada, o sistema precisa definir uma resposta adequada. Dados não críticos podem vir de cache com indicação de possível desatualização. Uma solicitação pode ser colocada em fila quando o negócio aceita processamento posterior. Operações que exigem confirmação imediata devem falhar de forma explícita, sem inventar sucesso. Fallbacks precisam preservar regras do domínio; autorizar pagamento fictício ou assumir estoque disponível apenas mascara a indisponibilidade.

Controle de carga também inclui backpressure: o consumidor sinaliza ou impõe quanto trabalho consegue receber. Filas ilimitadas apenas transformam rejeição visível em atraso crescente e consumo de memória. Capacidade, prazo máximo e política de descarte precisam ser definidos. Isolamento, circuit breaker e backpressure atuam juntos para impedir efeito cascata, mas exigem métricas e testes para que o mecanismo de proteção não se torne outra origem de indisponibilidade.`,
      },
      {
        title: "Como decidir diante de um resultado desconhecido",
        text: `Quando uma chamada falha, a primeira pergunta é se o resultado é conhecido. Uma rejeição validada antes de qualquer alteração permite corrigir a entrada. Uma falha confirmada pode iniciar compensação. Um timeout depois do envio deixa o resultado desconhecido; nesse caso, repetir sem proteção é arriscado. O cliente pode consultar o estado por um identificador estável ou repetir com a mesma chave de idempotência, conforme o contrato.

O fluxo de pedido ilustra a decisão. Primeiro, o sistema cria uma intenção com identificador próprio. Depois, reserva estoque e solicita pagamento usando identificadores rastreáveis. Se o pagamento responde aprovado, o pedido avança. Se responde recusado, a reserva pode ser liberada. Se não responde dentro do prazo, o pedido permanece pendente enquanto o sistema consulta o provedor ou recebe uma notificação confiável. Tratar o desconhecido como recusado pode liberar estoque de um pedido pago; tratá-lo como aprovado pode expedir sem confirmação.

Projetos maduros definem invariantes, como “um pedido não pode ser expedido sem pagamento confirmado”, e aceitam estados intermediários necessários para preservá-las. Também estabelecem prazos de reconciliação e mecanismos que procuram operações presas. A solução combina limites claros de serviço, timeouts, retries controlados, idempotência, mensagens persistentes, compensações e observabilidade. Nenhum mecanismo isolado elimina falhas. A qualidade está em tornar resultados ambíguos visíveis, impedir efeitos duplicados e conduzir cada estado a uma resolução auditável.`,
      },
    ],
  },
};
