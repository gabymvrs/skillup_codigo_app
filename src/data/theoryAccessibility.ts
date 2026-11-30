export interface TheoryReadingBlockConfig {
  title: string;
  take: number;
  keywords: string[];
  comparison?: { caption: string; columns: string[]; rows: string[][] };
  flow?: { label: string; items: string[] };
}

export const theoryAccessibility: Record<string, TheoryReadingBlockConfig[]> = {
  "00000000-0000-4000-8000-000000003030": [
    {
      title: "Circuito e transferência de energia",
      take: 1,
      keywords: ["circuito fechado", "fonte", "carga elétrica", "energia"],
      flow: {
        label: "Caminho conceitual da energia em um circuito simples",
        items: [
          "A fonte estabelece a tensão",
          "O circuito fechado permite corrente",
          "Os componentes transformam energia",
          "O caminho retorna à fonte",
        ],
      },
    },
    {
      title: "Tensão e diferença de potencial",
      take: 1,
      keywords: ["tensão", "diferença de potencial", "volt", "voltímetro"],
    },
    {
      title: "Corrente e movimento de cargas",
      take: 1,
      keywords: ["corrente elétrica", "ampere", "miliampere", "amperímetro"],
    },
    {
      title: "Resistência e relação entre as grandezas",
      take: 2,
      keywords: ["resistência", "ohm", "lei de Ohm", "potência", "segurança"],
      comparison: {
        caption: "Comparação entre as três grandezas elétricas",
        columns: ["Grandeza", "Símbolo", "Unidade", "Como é observada"],
        rows: [
          ["Tensão", "V", "volt (V)", "Entre dois pontos"],
          ["Corrente", "I", "ampere (A)", "Através de um caminho"],
          ["Resistência", "R", "ohm (Ω)", "Como oposição à corrente"],
        ],
      },
    },
  ],
  "00000000-0000-4000-8000-000000000321": [
    {
      title: "API, contrato e estilo REST",
      take: 1,
      keywords: ["API", "REST", "contrato", "recurso", "representação"],
    },
    {
      title: "Recursos e métodos HTTP",
      take: 1,
      keywords: ["método HTTP", "recurso", "GET", "POST", "idempotência"],
      comparison: {
        caption: "Métodos HTTP em um recurso de produtos",
        columns: ["Requisição", "Intenção", "Idempotente"],
        rows: [
          ["GET /produtos", "Consultar a coleção", "Sim"],
          ["POST /produtos", "Solicitar uma criação", "Não por padrão"],
          ["PUT /produtos/42", "Substituir o recurso 42", "Sim"],
          ["DELETE /produtos/42", "Remover o recurso 42", "Sim"],
        ],
      },
    },
    {
      title: "Dados, validação e segurança",
      take: 2,
      keywords: [
        "JSON",
        "Content-Type",
        "validação",
        "autenticação",
        "autorização",
      ],
      flow: {
        label: "Etapas de tratamento de uma requisição",
        items: [
          "Interpretar o formato",
          "Validar estrutura e regras",
          "Autenticar a identidade",
          "Verificar a autorização",
          "Executar a operação",
        ],
      },
    },
    {
      title: "Respostas, erros e evolução",
      take: 2,
      keywords: [
        "código de status",
        "erro 4xx",
        "erro 5xx",
        "versionamento",
        "paginação",
      ],
      comparison: {
        caption: "Categorias frequentes de resposta HTTP",
        columns: ["Faixa", "Significado geral", "Exemplos"],
        rows: [
          ["2xx", "Operação processada", "200, 201, 204"],
          ["4xx", "Problema na solicitação ou permissão", "400, 401, 403, 404"],
          ["5xx", "Falha ao processar no servidor", "500, 502, 503, 504"],
        ],
      },
    },
  ],
  "00000000-0000-4000-8000-000000000322": [
    {
      title: "Falhas parciais e limites de espera",
      take: 2,
      keywords: [
        "falha parcial",
        "timeout",
        "prazo",
        "resultado desconhecido",
        "cancelamento",
      ],
      flow: {
        label: "Possibilidades após o cliente deixar de receber uma resposta",
        items: [
          "A solicitação pode não ter chegado",
          "Pode continuar em processamento",
          "Pode ter sido concluída",
          "A resposta pode ter se perdido",
        ],
      },
    },
    {
      title: "Repetição segura e idempotência",
      take: 2,
      keywords: [
        "retry",
        "backoff",
        "jitter",
        "chave de idempotência",
        "deduplicação",
      ],
      comparison: {
        caption: "Decisão inicial sobre repetição",
        columns: ["Situação", "Risco", "Tratamento"],
        rows: [
          [
            "Consulta idempotente",
            "Carga adicional",
            "Retry limitado com backoff",
          ],
          ["Entrada inválida", "Repetição inútil", "Corrigir a solicitação"],
          [
            "Pagamento sem proteção",
            "Cobrança duplicada",
            "Consultar antes de repetir",
          ],
        ],
      },
    },
    {
      title: "Consistência e compensação",
      take: 2,
      keywords: [
        "consistência eventual",
        "transactional outbox",
        "saga",
        "compensação",
        "estado intermediário",
      ],
      flow: {
        label: "Exemplo de uma saga de pedido",
        items: [
          "Registrar o pedido",
          "Reservar o estoque",
          "Solicitar o pagamento",
          "Confirmar ou compensar",
        ],
      },
    },
    {
      title: "Observabilidade e diagnóstico",
      take: 1,
      keywords: ["observabilidade", "correlação", "logs", "métricas", "traces"],
    },
    {
      title: "Isolamento e decisão final",
      take: 2,
      keywords: [
        "circuit breaker",
        "backpressure",
        "isolamento",
        "resultado desconhecido",
        "reconciliação",
      ],
      comparison: {
        caption: "Resposta conforme o conhecimento disponível",
        columns: [
          "Resultado observado",
          "Interpretação",
          "Próxima ação segura",
        ],
        rows: [
          [
            "Falha confirmada",
            "A operação não concluiu",
            "Compensar quando necessário",
          ],
          ["Sucesso confirmado", "O efeito foi registrado", "Avançar o fluxo"],
          [
            "Timeout",
            "O resultado é desconhecido",
            "Consultar ou repetir com a mesma chave",
          ],
        ],
      },
    },
  ],
};
