export const messages = {
  en: {
    brand: {
      iconAlt: "PriceZ icon",
      logoAlt: "PriceZ logo"
    },
    components: {
      calculatorForm: {
        defaultTitle: "Calculator Form",
        submit: "Calculate"
      },
      calculationResult: {
        defaultTitle: "Calculation Result",
        empty: "Run a calculation to see results."
      },
      faq: {
        defaultTitle: "Frequently Asked Questions",
        empty: "No FAQ items yet."
      },
      example: {
        defaultTitle: "Example Calculation",
        scenario: "Scenario",
        inputs: "Inputs",
        expectedResult: "Expected Result"
      },
      platformInfo: {
        defaultTitle: "Platform Info"
      },
      toolLayout: {
        defaultTitle: "Calculator"
      }
    },
    nav: {
      menu: "Menu",
      calculators: "Calculators",
      about: "About",
      pages: "Pages"
    },
    language: {
      en: "EN",
      ptBr: "PT-BR"
    },
    localePrompt: {
      title: "Choose your language",
      description: "Are you in Brazil? We use Portuguese for Brazil and English everywhere else.",
      brazil: "I'm in Brazil",
      elsewhere: "I'm elsewhere"
    },
    theme: {
      enableLight: "Enable light mode",
      enableDark: "Enable dark mode",
      darkOn: "Dark mode on",
      darkOff: "Dark mode off"
    },
    footer: {
      copyright: "&copy; {year} PriceZ by Lypzis. All rights reserved.",
      about: "About",
      privacyPolicy: "Privacy Policy",
      terms: "Terms",
      contact: "Contact"
    },
    home: {
      overline: "PriceZ",
      heroTitle: "Smart pricing calculators for marketplace sellers",
      heroSubtitle:
        "Compare marketplace fees, estimate margins, and choose profitable prices before you publish listings.",
      startCalculator: "Start with a calculator",
      learnMore: "Learn more",
      whatIsTitle: "What is PriceZ?",
      whatIsDescription:
        "PriceZ is a calculator hub for marketplace sellers who need fast pricing decisions. Use one interface to estimate platform fees, check gross margin, and plan your selling price for Mercado Livre, Shopee, Amazon, Etsy, and Shopify.",
      toolsTitle: "Tools",
      toolsIntro: "Pick a calculator by platform:",
      openCalculator: "Open calculator",
      faqTitle: "FAQ",
      faqItems: [
        {
          question: "What is a marketplace pricing calculator?",
          answer:
            "It estimates selling price, fees, and profit margin so you can price products with a target profit."
        },
        {
          question: "Which marketplaces are supported by PriceZ?",
          answer: "PriceZ currently supports Mercado Livre, Shopee, Amazon, Etsy, and Shopify."
        },
        {
          question: "How do I choose the right selling price?",
          answer:
            "Use your product cost, shipping, marketplace fee, and desired profit. PriceZ computes a recommended selling price from these inputs."
        }
      ],
      meta: {
        title: "PriceZ | Smart pricing calculators for marketplace sellers",
        description:
          "PriceZ offers marketplace fee and profit calculators for Mercado Livre, Shopee, Amazon, Etsy, and Shopify.",
        keywords:
          "marketplace calculator, amazon fee calculator, shopee calculator, etsy fee calculator, shopify profit calculator, mercado livre calculator"
      }
    },
    pages: {
      about: {
        title: "About PriceZ",
        p1: "PriceZ is a practical calculator platform built for marketplace sellers.",
        p2: "Our goal is to help you estimate fees, profit margin, and recommended selling prices quickly and consistently.",
        p3: "We design tools to be fast, transparent, and easy to use, so you can make pricing decisions with confidence before publishing listings."
      },
      privacy: {
        title: "Privacy Policy",
        p1: "PriceZ does not collect personal data.",
        p2: "Anonymous usage analytics may be used to improve the service.",
        p3: "We do not sell personal information or use your calculator inputs to identify individual users.",
        p4: "If you have questions about this Privacy Policy, you may contact us at privacy@pricezapp.com."
      },
      terms: {
        title: "Terms",
        p1: "PriceZ is provided for informational purposes only.",
        p2: "You are responsible for validating marketplace fees and final pricing decisions before selling.",
        p3: "Marketplace policies and fee structures may change over time. Always verify current official platform rules before making commercial decisions.",
        p4: "For questions regarding these Terms, contact contact@pricezapp.com."
      },
      contact: {
        title: "Contact",
        p1: "If you have questions, feedback, or partnership inquiries, contact contact@pricezapp.com.",
        p2: "We welcome suggestions for new calculators, usability improvements, and marketplace coverage."
      },
      notFound: {
        title: "Oops. Nothing here...",
        goHome: "Go Home"
      }
    },
    calculator: {
      fallbackTitle: "Calculator",
      unknownPlatform: "Unknown platform: {platform}",
      pageDescription: "Calculate the ideal selling price for {platform} listings.",
      mode: {
        single: "Single",
        batch: "Batch",
        reverse: "Reverse"
      },
      reverse: {
        title: "Reverse profit calculator",
        description: "Enter the sale price to estimate actual profit after fees, cost, and shipping.",
        salePrice: "Selling price",
        netProfit: "Net profit",
        resultDescription: "Actual results from your sale inputs.",
        salePricePositive: "Selling price must be greater than 0",
        shareSummary: {
          title: "📦 {platform} reverse profit calculation",
          salePrice: "Sell price: {value}",
          profit: "Net profit: {value}",
          margin: "Margin: {value}",
          totalFees: "Total fees: {value}",
          marketplaceFee: "Marketplace fee: {value}",
          paymentFee: "Payment fee: {value}",
          adsFee: "Ads fee: {value}",
          shipping: "Shipping: {value}",
          cost: "Product cost: {value}",
          link: "🔗 {value}"
        }
      },
      form: {
        title: "Calculator tool",
        description: "Enter your values to calculate the recommended selling price.",
        includeShipping: "Include shipping",
        includePaymentFee: "Include payment fee",
        includeAdsFee: "Include ads fee",
        productCost: "Product cost",
        shipping: "Shipping",
        marketplaceFee: "Marketplace fee (%)",
        paymentFee: "Payment fee (%)",
        adsFee: "Ads fee (%)",
        desiredProfit: "Desired profit"
      },
      batch: {
        title: "Batch calculator tool",
        description:
          "Upload a CSV or spreadsheet file. Unknown columns are preserved in the output, and only known calculator headers are used for calculation.",
        fileLabel: "Batch file (.csv, .xlsx, .xls, .ods)",
        dropHint: "Drag a CSV or spreadsheet here or click to upload",
        run: "Run batch calculation",
        downloadSample: "Download sample CSV",
        download: "Download result file",
        noRows: "No valid rows found in file.",
        unsupported: "Unsupported file format. Please upload a CSV, XLSX, XLS, or ODS file.",
        invalidCsv: "Invalid file. Download the sample file and try again.",
        fixErrors: "Fix file validation errors before running the calculation.",
        processed: "Rows processed: {count}",
        done: "Done, download your result!",
        processing: "Processing batch file...",
        validationTitle: "Fix these file issues",
        previewTitle: "File preview",
        rowsDetected: "{count} rows detected",
        headersOk: "All required columns found.",
        errorEmptyFile: "The uploaded file is empty.",
        errorMissingHeader: "Missing column: {field}",
        errorRequired: "Row {row}: {field} is required",
        errorInvalidNumber: "Row {row}: {field} must be a number",
        errorNegative: "Row {row}: {field} cannot be negative",
        errorPercentRange: "Row {row}: {field} must be between 0 and 100",
        expectedHeaders: "Expected calculation headers",
        expectedList: [
          "product_cost = product cost",
          "shipping = shipping value",
          "desired_profit = desired profit",
          "marketplace_fee_percent = marketplace fee (%)",
          "payment_fee_percent = payment fee (%)",
          "ads_fee_percent = ads fee (%)"
        ],
        outputNote: "Output keeps all original columns and appends result columns."
      },
      result: {
        title: "Result",
        description: "Estimated outputs based on your inputs.",
        copyResult: "Copy result",
        copyShareLink: "Copy share link",
        fees: "Fees",
        marketplace: "Marketplace",
        payment: "Payment",
        ads: "Ads",
        totalFees: "Total fees",
        recommendedPrice: "Recommended price",
        profitMargin: "Profit margin"
      },
      example: {
        title: "Example calculation",
        scenario: "Inputs: product_cost = 20, shipping = 6, profit = 10, fee = 16% (0.16).",
        inputs: ["product_cost = 20", "shipping = 6", "profit = 10", "fee = 16% (0.16)"],
        compute: "Compute",
        line1: "SP = (20 + 6 + 10) / (1 - 0.16)",
        line2: "SP = 36 / 0.84",
        line3: "SP = 42.86",
        verify: "Verify Profit",
        feeLine: "Fee: 42.86 x 0.16 = 6.86",
        profitLine: "42.86 - 6.86 - 20 - 6 = 10",
        correct: "Correct."
      },
      exampleModes: {
        batch: {
          scenario: "Upload one spreadsheet row per product and run the batch calculation.",
          inputs: [
            "product_cost,shipping,desired_profit,marketplace_fee_percent,payment_fee_percent,ads_fee_percent",
            "20,6,10,16,0,0",
            "35,8,12,14,2,3"
          ],
          result:
            "Output keeps original columns and appends recommended_price, profit_margin_percent, expected_profit_value, fee values, and total_fees_value."
        },
        reverse: {
          scenario:
            "Inputs: selling_price = 150, product_cost = 80, shipping = 10, marketplace_fee = 14%, payment_fee = 4%, ads_fee = 8%.",
          inputs: [
            "selling_price = 150",
            "product_cost = 80",
            "shipping = 10",
            "marketplace_fee_percent = 14",
            "payment_fee_percent = 4",
            "ads_fee_percent = 8"
          ]
        }
      },
      platformInfoTitle: "Marketplace explanation",
      faqTitle: "FAQ",
      faq: {
        whatIsFee: "What is the {platform} fee?",
        defaultFeeAnswer:
          "Marketplace fee is a percentage over the final selling price and may include fixed components.",
        marginQuestion: "How do I calculate profit margin?",
        marginAnswer:
          "Profit margin (%) = ((sellingPrice - marketplaceFee - paymentFee - adsFee - cost - shipping) / sellingPrice) x 100.",
        sellPriceQuestion: "How much should I sell my product for?",
        sellPriceAnswer:
          "Use SP = (cost + shipping + desiredProfit) / (1 - (feePercent + paymentFeePercent + adsFeePercent)/100)."
      },
      fallbackHighlights: [
        "Formula: (cost + shipping + desiredProfit) / (1 - (feePercent + paymentFeePercent + adsFeePercent)/100)",
        "Marketplace fee is applied on selling price.",
        "Payment fee is optional and applied on selling price.",
        "Ads fee is optional and applied on selling price.",
        "Result includes recommended price and profit margin."
      ],
      shareSummary: {
        title: "📦 {platform} price calculation",
        sellPrice: "Sell price: {value}",
        profit: "Profit: {value}",
        margin: "Margin: {value}",
        shipping: "Shipping: {value}",
        marketplaceFee: "Marketplace fee: {value}",
        paymentFee: "Payment fee: {value}",
        adsFee: "Ads fee: {value}",
        link: "🔗 {value}"
      },
      notify: {
        done: "Done!",
        requiredField: "Please fill in: {field}",
        invalidNumberField: "{field} must be a valid non-negative number",
        totalFeeTooHigh: "Total fee percentage must be less than 100%",
        linkCopied: "Link copied!",
        resultCopied: "Result copied!",
        shareFailed: "Could not copy share link",
        resultFailed: "Could not copy result"
      },
      meta: {
        fallbackTitle: "Calculator | PriceZ",
        fallbackDescription: "Marketplace calculator."
      }
    },
    calculators: {
      mercadoLivre: {
        name: "Mercado Livre",
        toolName: "Mercado Livre Calculator",
        summary: "Estimate selling fees and margin for Mercado Livre listings.",
        marketplaceInfo: {
          description:
            "Mercado Livre fees vary by listing type, category, and product price. In Brazil, official help docs indicate different ranges for Classico and Premium listings, plus possible fixed charges depending on product value and category.",
          highlights: [
            "Classico listing fee: typically between 10% and 14% (category-dependent).",
            "Premium listing fee: typically between 15% and 19% (category-dependent).",
            "A fixed charge may apply in some price ranges and categories."
          ]
        }
      },
      shopee: {
        name: "Shopee",
        toolName: "Shopee Calculator",
        summary: "Model Shopee fees, shipping impact, and expected profit.",
        marketplaceInfo: {
          description:
            "Shopee fee rules in Brazil change frequently and depend on seller profile and programs (such as free-shipping programs). Typical market references show a base commission model with additional program and per-item charges.",
          highlights: [
            "Common baseline references show around 14% standard commission in Brazil.",
            "Joining free-shipping programs can add an extra percentage fee.",
            "A fixed fee per sold item is commonly applied and may vary by policy cycle."
          ],
          notice:
            "Confirm the exact current values in Shopee Seller Center before pricing, because the policy has frequent updates."
        }
      },
      amazon: {
        name: "Amazon",
        toolName: "Amazon Fee Calculator",
        summary: "Preview Amazon marketplace fees before publishing your product.",
        marketplaceInfo: {
          description:
            "Amazon referral fees depend on product category and are charged on total sale price (item price, shipping, and gift wrap when applicable). Many categories use percentage rates with a minimum per-item charge.",
          highlights: [
            "Referral fee percentages vary by category, often around 8% to 15%.",
            "Some categories use tiered percentages by price band.",
            "Many categories include a minimum referral fee of $0.30 per item."
          ]
        }
      },
      etsy: {
        name: "Etsy",
        toolName: "Etsy Fee Calculator",
        summary: "Calculate Etsy transaction and listing costs in advance.",
        marketplaceInfo: {
          description:
            "Etsy charges both listing and transaction fees. Current policy documentation states a listing fee per item and a transaction percentage that also applies to shipping and gift wrapping.",
          highlights: [
            "Listing fee: $0.20 per listing (renewed under Etsy rules).",
            "Transaction fee: 6.5% of order amount, including shipping/gift wrap.",
            "Payment processing and Offsite Ads fees may apply depending on location and program."
          ]
        }
      },
      shopify: {
        name: "Shopify",
        toolName: "Shopify Profit Calculator",
        summary: "Understand net profit after payment and operating costs on Shopify.",
        marketplaceInfo: {
          description:
            "Shopify is not a marketplace referral-fee model, but your effective selling cost depends on plan subscription and payment processing setup.",
          highlights: [
            "US online card rates on Shopify plans are typically in the 2.5% to 2.9% + $0.30 range.",
            "Third-party payment provider fees typically vary by plan (for example, around 0.6% to 2%).",
            "Using Shopify Payments can reduce or remove many third-party transaction fees."
          ]
        }
      }
    }
  },
  "pt-BR": {
    brand: {
      iconAlt: "Icone do PriceZ",
      logoAlt: "Logo do PriceZ"
    },
    components: {
      calculatorForm: {
        defaultTitle: "Formulário da Calculadora",
        submit: "Calcular"
      },
      calculationResult: {
        defaultTitle: "Resultado do Cálculo",
        empty: "Execute um cálculo para ver os resultados."
      },
      faq: {
        defaultTitle: "Perguntas Frequentes",
        empty: "Ainda não há itens no FAQ."
      },
      example: {
        defaultTitle: "Exemplo de Cálculo",
        scenario: "Cenário",
        inputs: "Entradas",
        expectedResult: "Resultado Esperado"
      },
      platformInfo: {
        defaultTitle: "Informações da Plataforma"
      },
      toolLayout: {
        defaultTitle: "Calculadora"
      }
    },
    nav: {
      menu: "Menu",
      calculators: "Calculadoras",
      about: "Sobre",
      pages: "Páginas"
    },
    language: {
      en: "EN",
      ptBr: "PT-BR"
    },
    localePrompt: {
      title: "Escolha seu idioma",
      description: "Você está no Brasil? Usamos português para o Brasil e inglês para qualquer outro lugar.",
      brazil: "Estou no Brasil",
      elsewhere: "Estou em outro lugar"
    },
    theme: {
      enableLight: "Ativar modo claro",
      enableDark: "Ativar modo escuro",
      darkOn: "Modo escuro ativado",
      darkOff: "Modo escuro desativado"
    },
    footer: {
      copyright: "&copy; {year} PriceZ by Lypzis. Todos os direitos reservados.",
      about: "Sobre",
      privacyPolicy: "Política de Privacidade",
      terms: "Termos",
      contact: "Contato"
    },
    home: {
      overline: "PriceZ",
      heroTitle: "Calculadoras inteligentes de precificação para vendedores de marketplace",
      heroSubtitle:
        "Compare taxas de marketplace, estime margens e escolha preços lucrativos antes de publicar seus anúncios.",
      startCalculator: "Começar com uma calculadora",
      learnMore: "Saiba mais",
      whatIsTitle: "O que é o PriceZ?",
      whatIsDescription:
        "PriceZ é um hub de calculadoras para vendedores que precisam tomar decisões rápidas de preço. Use uma interface para estimar taxas da plataforma, conferir margem e planejar seu preço de venda para Mercado Livre, Shopee, Amazon, Etsy e Shopify.",
      toolsTitle: "Ferramentas",
      toolsIntro: "Escolha uma calculadora por plataforma:",
      openCalculator: "Abrir calculadora",
      faqTitle: "FAQ",
      faqItems: [
        {
          question: "O que é uma calculadora de precificação para marketplace?",
          answer:
            "Ela estima preço de venda, taxas e margem de lucro para você precificar produtos com uma meta de lucro."
        },
        {
          question: "Quais marketplaces o PriceZ suporta?",
          answer: "O PriceZ atualmente suporta Mercado Livre, Shopee, Amazon, Etsy e Shopify."
        },
        {
          question: "Como escolho o preço de venda ideal?",
          answer:
            "Use custo do produto, frete, taxa do marketplace e lucro desejado. O PriceZ calcula um preço de venda recomendado."
        }
      ],
      meta: {
        title: "PriceZ | Calculadoras inteligentes de precificação para marketplaces",
        description:
          "PriceZ oferece calculadoras de taxa e lucro para Mercado Livre, Shopee, Amazon, Etsy e Shopify.",
        keywords:
          "calculadora marketplace, calculadora amazon, calculadora shopee, calculadora etsy, calculadora shopify, calculadora mercado livre"
      }
    },
    pages: {
      about: {
        title: "Sobre o PriceZ",
        p1: "PriceZ é uma plataforma prática de calculadoras para vendedores de marketplace.",
        p2: "Nosso objetivo é ajudar você a estimar taxas, margem de lucro e preço recomendado com rapidez e consistência.",
        p3: "Criamos ferramentas para serem rápidas, transparentes e fáceis de usar, para que você tome decisões de preço com mais confiança antes de publicar anúncios."
      },
      privacy: {
        title: "Política de Privacidade",
        p1: "O PriceZ não coleta dados pessoais.",
        p2: "Análises de uso anônimas podem ser usadas para melhorar o serviço.",
        p3: "Não vendemos informações pessoais nem usamos os dados da calculadora para identificar usuários individualmente.",
        p4: "Se você tiver dúvidas sobre esta Política de Privacidade, pode entrar em contato em privacy@pricezapp.com."
      },
      terms: {
        title: "Termos",
        p1: "O PriceZ é fornecido apenas para fins informativos.",
        p2: "Você é responsável por validar taxas e decisões finais de precificação antes de vender.",
        p3: "As políticas e estruturas de taxa dos marketplaces podem mudar ao longo do tempo. Sempre confirme as regras oficiais atuais da plataforma antes de tomar decisões comerciais.",
        p4: "Para dúvidas sobre estes Termos, entre em contato em contact@pricezapp.com."
      },
      contact: {
        title: "Contato",
        p1: "Se você tiver dúvidas, feedback ou interesse em parceria, entre em contato em contact@pricezapp.com.",
        p2: "Também recebemos sugestões de novas calculadoras, melhorias de usabilidade e cobertura de marketplaces."
      },
      notFound: {
        title: "Ops. Nada por aqui...",
        goHome: "Voltar para início"
      }
    },
    calculator: {
      fallbackTitle: "Calculadora",
      unknownPlatform: "Plataforma desconhecida: {platform}",
      pageDescription: "Calcule o preço de venda ideal para anúncios em {platform}.",
      mode: {
        single: "Individual",
        batch: "Lote",
        reverse: "Reverso"
      },
      reverse: {
        title: "Calculadora reversa de lucro",
        description: "Informe o preço de venda para estimar o lucro real após taxas, custo e frete.",
        salePrice: "Preço de venda",
        netProfit: "Lucro líquido",
        resultDescription: "Resultado real com base nos dados da venda.",
        salePricePositive: "O preço de venda deve ser maior que 0",
        shareSummary: {
          title: "📦 Cálculo reverso de lucro - {platform}",
          salePrice: "Preço de venda: {value}",
          profit: "Lucro líquido: {value}",
          margin: "Margem: {value}",
          totalFees: "Taxas totais: {value}",
          marketplaceFee: "Taxa do marketplace: {value}",
          paymentFee: "Taxa de pagamento: {value}",
          adsFee: "Taxa de anúncios: {value}",
          shipping: "Frete: {value}",
          cost: "Custo do produto: {value}",
          link: "🔗 {value}"
        }
      },
      form: {
        title: "Ferramenta de cálculo",
        description: "Preencha os valores para calcular o preço de venda recomendado.",
        includeShipping: "Incluir frete",
        includePaymentFee: "Incluir taxa de pagamento",
        includeAdsFee: "Incluir taxa de anúncios",
        productCost: "Custo do produto",
        shipping: "Frete",
        marketplaceFee: "Taxa do marketplace (%)",
        paymentFee: "Taxa de pagamento (%)",
        adsFee: "Taxa de anúncios (%)",
        desiredProfit: "Lucro desejado"
      },
      batch: {
        title: "Ferramenta de cálculo em lote",
        description:
          "Envie um arquivo CSV ou planilha. Colunas desconhecidas são preservadas no resultado, e apenas os cabeçalhos conhecidos são usados no cálculo.",
        fileLabel: "Arquivo em lote (.csv, .xlsx, .xls, .ods)",
        dropHint: "Arraste um CSV ou planilha aqui, ou clique para enviar",
        run: "Executar cálculo em lote",
        downloadSample: "Baixar CSV de exemplo",
        download: "Baixar arquivo de resultado",
        noRows: "Nenhuma linha válida encontrada no arquivo.",
        unsupported: "Formato de arquivo não suportado. Envie um arquivo CSV, XLSX, XLS ou ODS.",
        invalidCsv: "Arquivo inválido. Baixe o arquivo de exemplo e tente novamente.",
        fixErrors: "Corrija os erros de validação do arquivo antes de executar o cálculo.",
        processed: "Linhas processadas: {count}",
        done: "Concluído, baixe seu resultado!",
        processing: "Processando arquivo em lote...",
        validationTitle: "Corrija estes problemas no arquivo",
        previewTitle: "Prévia do arquivo",
        rowsDetected: "{count} linhas detectadas",
        headersOk: "Todos os cabeçalhos obrigatórios foram encontrados.",
        errorEmptyFile: "O arquivo enviado está vazio.",
        errorMissingHeader: "Coluna ausente: {field}",
        errorRequired: "Linha {row}: {field} é obrigatório",
        errorInvalidNumber: "Linha {row}: {field} deve ser um número",
        errorNegative: "Linha {row}: {field} não pode ser negativo",
        errorPercentRange: "Linha {row}: {field} deve estar entre 0 e 100",
        expectedHeaders: "Cabeçalhos esperados para cálculo",
        expectedList: [
          "product_cost = preço do produto",
          "shipping = valor de frete",
          "desired_profit = lucro desejado",
          "marketplace_fee_percent = taxa do marketplace (%)",
          "payment_fee_percent = taxa de pagamento (%)",
          "ads_fee_percent = taxa de anúncios (%)"
        ],
        outputNote: "A saída mantém todas as colunas originais e adiciona colunas de resultado."
      },
      result: {
        title: "Resultado",
        description: "Resultados estimados com base nos seus dados.",
        copyResult: "Copiar resultado",
        copyShareLink: "Copiar link",
        fees: "Taxas",
        marketplace: "Plataforma",
        payment: "Pagamento",
        ads: "Anúncios",
        totalFees: "Taxas totais",
        recommendedPrice: "Preço recomendado",
        profitMargin: "Margem de lucro"
      },
      example: {
        title: "Exemplo de cálculo",
        scenario: "Entradas: custo_produto = 20, frete = 6, lucro = 10, taxa = 16% (0.16).",
        inputs: ["custo_produto = 20", "frete = 6", "lucro = 10", "taxa = 16% (0.16)"],
        compute: "Cálculo",
        line1: "PV = (20 + 6 + 10) / (1 - 0.16)",
        line2: "PV = 36 / 0.84",
        line3: "PV = 42.86",
        verify: "Verificação do lucro",
        feeLine: "Taxa: 42.86 x 0.16 = 6.86",
        profitLine: "42.86 - 6.86 - 20 - 6 = 10",
        correct: "Correto."
      },
      exampleModes: {
        batch: {
          scenario: "Envie uma linha por produto na planilha e execute o cálculo em lote.",
          inputs: [
            "product_cost,shipping,desired_profit,marketplace_fee_percent,payment_fee_percent,ads_fee_percent",
            "20,6,10,16,0,0",
            "35,8,12,14,2,3"
          ],
          result:
            "A saída mantém as colunas originais e adiciona recommended_price, profit_margin_percent, expected_profit_value, valores de taxas e total_fees_value."
        },
        reverse: {
          scenario:
            "Entradas: preco_venda = 150, custo_produto = 80, frete = 10, taxa_marketplace = 14%, taxa_pagamento = 4%, taxa_anuncios = 8%.",
          inputs: [
            "selling_price = 150",
            "product_cost = 80",
            "shipping = 10",
            "marketplace_fee_percent = 14",
            "payment_fee_percent = 4",
            "ads_fee_percent = 8"
          ]
        }
      },
      platformInfoTitle: "Explicação do marketplace",
      faqTitle: "Perguntas frequentes",
      faq: {
        whatIsFee: "Qual é a taxa de {platform}?",
        defaultFeeAnswer:
          "A taxa do marketplace é um percentual sobre o preço final de venda e pode incluir componentes fixos.",
        marginQuestion: "Como calcular margem de lucro?",
        marginAnswer:
          "Margem de lucro (%) = ((precoVenda - taxaMarketplace - taxaPagamento - taxaAnuncios - custo - frete) / precoVenda) x 100.",
        sellPriceQuestion: "Por quanto devo vender meu produto?",
        sellPriceAnswer:
          "Use PV = (custo + frete + lucroDesejado) / (1 - (taxaMarketplace + taxaPagamento + taxaAnuncios)/100)."
      },
      fallbackHighlights: [
        "Fórmula: (custo + frete + lucroDesejado) / (1 - (taxaMarketplace + taxaPagamento + taxaAnuncios)/100)",
        "A taxa de marketplace é aplicada sobre o preço de venda.",
        "A taxa de pagamento é opcional e aplicada sobre o preço de venda.",
        "A taxa de anúncios é opcional e aplicada sobre o preço de venda.",
        "O resultado inclui preço recomendado e margem de lucro."
      ],
      shareSummary: {
        title: "📦 Cálculo de preço - {platform}",
        sellPrice: "Preço de venda: {value}",
        profit: "Lucro: {value}",
        margin: "Margem: {value}",
        shipping: "Frete: {value}",
        marketplaceFee: "Taxa do marketplace: {value}",
        paymentFee: "Taxa de pagamento: {value}",
        adsFee: "Taxa de anúncios: {value}",
        link: "🔗 {value}"
      },
      notify: {
        done: "Concluído!",
        requiredField: "Preencha o campo: {field}",
        invalidNumberField: "{field} deve ser um número válido e não negativo",
        totalFeeTooHigh: "A soma das taxas deve ser menor que 100%",
        linkCopied: "Link copiado!",
        resultCopied: "Resultado copiado!",
        shareFailed: "Não foi possível copiar o link",
        resultFailed: "Não foi possível copiar o resultado"
      },
      meta: {
        fallbackTitle: "Calculadora | PriceZ",
        fallbackDescription: "Calculadora de marketplace."
      }
    },
    calculators: {
      mercadoLivre: {
        name: "Mercado Livre",
        toolName: "Calculadora Mercado Livre",
        summary: "Estime taxas de venda e margem para anúncios no Mercado Livre.",
        marketplaceInfo: {
          description:
            "As taxas do Mercado Livre variam por tipo de anúncio, categoria e valor do produto. No Brasil, as páginas oficiais indicam faixas diferentes para Clássico e Premium, além de possíveis custos fixos conforme faixa de preço e categoria.",
          highlights: [
            "Taxa Clássico: normalmente entre 10% e 14% (dependendo da categoria).",
            "Taxa Premium: normalmente entre 15% e 19% (dependendo da categoria).",
            "Pode haver cobrança fixa em algumas faixas de preço e categorias."
          ]
        }
      },
      shopee: {
        name: "Shopee",
        toolName: "Calculadora Shopee",
        summary: "Modele taxas da Shopee, impacto do frete e lucro esperado.",
        marketplaceInfo: {
          description:
            "As regras de taxa da Shopee no Brasil mudam com frequência e dependem do perfil do vendedor e dos programas ativos (como frete grátis). Referências de mercado indicam comissão base com taxas adicionais de programas e cobranças por item.",
          highlights: [
            "Referências comuns mostram cerca de 14% de comissão padrão no Brasil.",
            "Participar de programas de frete grátis pode adicionar taxa percentual extra.",
            "Uma taxa fixa por item vendido costuma ser aplicada e pode variar por ciclo."
          ],
          notice:
            "Confirme os valores atualizados no Seller Center da Shopee antes de precificar, pois a política muda com frequência."
        }
      },
      amazon: {
        name: "Amazon",
        toolName: "Calculadora de Taxa Amazon",
        summary: "Simule taxas da Amazon antes de publicar seu produto.",
        marketplaceInfo: {
          description:
            "As taxas de comissão da Amazon dependem da categoria e são cobradas sobre o valor total da venda (produto, frete e embrulho quando aplicável). Muitas categorias usam percentual com valor mínimo por item.",
          highlights: [
            "Percentuais de comissão variam por categoria, muitas vezes entre 8% e 15%.",
            "Algumas categorias usam percentuais por faixa de preço.",
            "Muitas categorias possuem comissão mínima de US$ 0,30 por item."
          ]
        }
      },
      etsy: {
        name: "Etsy",
        toolName: "Calculadora Etsy",
        summary: "Calcule custos de listagem e transação no Etsy com antecedência.",
        marketplaceInfo: {
          description:
            "O Etsy cobra taxa de listagem e taxa de transação. A política atual indica taxa por anúncio e percentual sobre pedido, incluindo frete e embrulho para presente.",
          highlights: [
            "Taxa de listagem: US$ 0,20 por anúncio (renovado conforme regras do Etsy).",
            "Taxa de transação: 6,5% do pedido, incluindo frete/embrulho.",
            "Taxas de processamento de pagamento e Offsite Ads podem ser aplicadas."
          ]
        }
      },
      shopify: {
        name: "Shopify",
        toolName: "Calculadora de Lucro Shopify",
        summary: "Entenda o lucro líquido após custos de pagamento e operação no Shopify.",
        marketplaceInfo: {
          description:
            "Shopify não usa modelo de comissão de marketplace, mas seu custo efetivo de venda depende do plano e da configuração de pagamentos.",
          highlights: [
            "Taxas de cartão online nos EUA normalmente ficam entre 2,5% e 2,9% + US$ 0,30.",
            "Taxas de provedores terceiros variam por plano (por exemplo, de 0,6% a 2%).",
            "Usar Shopify Payments pode reduzir ou eliminar várias taxas de terceiros."
          ]
        }
      }
    }
  }
}
