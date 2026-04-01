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
      primary: "Primary navigation",
      calculators: "Calculators",
      compare: "Compare",
      bundle: "Bundle",
      adSpend: "ROAS",
      feeAssumptions: "Fee assumptions",
      discount: "Discount",
      about: "About",
      pages: "Pages"
    },
    language: {
      selector: "Language selector",
      en: "EN",
      ptBr: "PT-BR"
    },
    localePrompt: {
      title: "Choose your language",
      description: "Choose your language.",
      english: "🌎 English",
      portugueseBrazil: "🇧🇷 Português (Brasil)"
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
      learnMore: "About PriceZ",
      openBreakEvenCalculatorFor: "Open break-even calculator",
      whatIsTitle: "What is PriceZ?",
      whatIsDescription:
        "PriceZ is a calculator hub for marketplace sellers who need fast pricing decisions. Use one interface to estimate platform fees, check gross margin, find break-even price, model discount impact, price bundles, plan ad spend, and set selling prices for Mercado Livre, Shopee, Amazon, Etsy, and Shopify.",
      toolsTitle: "Tools",
      toolsIntro: "Pick a marketplace calculator or one of the broader pricing tools for comparison, discounts, bundles, and ad spend:",
      compareToolTitle: "Marketplace Comparison Calculator",
      compareToolSummary:
        "Compare profit, margin, and fee impact across supported marketplaces with one shared product scenario.",
      openComparisonTool: "Compare marketplaces",
      bundleToolTitle: "Bundle Pricing Calculator",
      bundleToolSummary:
        "Build kits and multi-item offers with shared shipping, then estimate the selling price needed to hit your profit target.",
      openBundleTool: "Price a bundle",
      adSpendToolTitle: "Ad Spend / ROAS Calculator",
      adSpendToolSummary:
        "Estimate how much you can spend to acquire a sale, what ROAS you need, and whether your current ad spend still protects profit.",
      openAdSpendTool: "Plan ad spend",
      feeAssumptionsToolTitle: "Fee Assumption Tracker",
      feeAssumptionsToolSummary:
        "Review the current preset fee assumptions by marketplace, see when they were last reviewed, and jump into the matching calculators.",
      openFeeAssumptionsTool: "Review fee assumptions",
      discountToolTitle: "Discount Impact Calculator",
      discountToolSummary:
        "Estimate how a planned campaign price or discount changes profit, fees, and margin before you launch it.",
      openDiscountTool: "Analyze discount impact",
      openCalculator: "Open calculator",
      openCalculatorFor: "Open calculator",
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
        },
        {
          question: "Can PriceZ help me find my break-even price?",
          answer:
            "Yes. In single calculator mode, set desired profit to zero to turn the calculator into a break-even price finder for each marketplace."
        }
      ],
      meta: {
        title: "PriceZ | Smart pricing calculators for marketplace sellers",
        description:
          "PriceZ offers marketplace fee, profit, break-even, comparison, discount impact, bundle pricing, and ad spend / ROAS calculators for Mercado Livre, Shopee, Amazon, Etsy, and Shopify.",
        keywords:
          "marketplace calculator, amazon fee calculator, break-even calculator, discount impact calculator, bundle pricing calculator, ad spend calculator, roas calculator, shopee calculator, etsy fee calculator, shopify profit calculator, mercado livre calculator"
      }
    },
    comparison: {
      pageTitle: "Marketplace Comparison Calculator",
      pageDescription:
        "Compare marketplace fees, profit, and margin side by side for Amazon, Etsy, Shopee, Mercado Livre, and Shopify.",
      introTitle: "Compare marketplaces with one scenario",
      introDescription:
        "Enter one sale price, product cost, and shipping value to see which marketplace keeps the strongest profit.",
      formTitle: "Comparison inputs",
      formDescription:
        "Use the same product scenario across all marketplaces, then choose the fee preset you want to compare for each platform.",
      salePrice: "Selling price",
      productCost: "Product cost",
      shipping: "Shipping",
      copyShareLink: "Copy share link",
      copyResult: "Copy result",
      sliderTitle: "Price simulator",
      sliderHint: "Move the slider to simulate price changes across every marketplace instantly.",
      sliderRange: "Range: {min} to {max}",
      presetLabel: "{platform} preset",
      sortLabel: "Sort results by",
      sortOptions: {
        profit: "Highest profit",
        margin: "Highest margin",
        fees: "Lowest fees"
      },
      submit: "Compare marketplaces",
      resultTitle: "Comparison results",
      resultDescription: "Estimated profit after marketplace, payment, and ads fees.",
      empty: "Run the comparison to see which marketplace performs best.",
      baselineTitle: "Baseline (no marketplace)",
      baselineDescription: "This shows the product economics before marketplace fees are applied.",
      baselineRevenue: "Revenue",
      baselineCosts: "Costs",
      baselineProfit: "Profit before fees",
      baselineMargin: "Margin before fees",
      bestProfit: "Best profit",
      openPreset: "Open {platform} preset calculator",
      totalFees: "Total fees",
      netProfit: "Net profit",
      profitMargin: "Profit margin",
      platformFee: "Marketplace fee",
      paymentFee: "Payment fee",
      adsFee: "Ads fee",
      summaryTitle: "How this comparison helps",
      summary:
        "This tool gives sellers a quick answer to a common question: which marketplace keeps the best profit for the same product scenario?",
      highlights: [
        "Uses the saved fee presets for each marketplace.",
        "Lets you compare one sale price across all supported platforms.",
        "Highlights the best profit result instantly."
      ],
      exampleTitle: "Example comparison",
      exampleScenario:
        "Compare a product sold for 50 with product cost 20 and shipping 5 across all supported marketplaces.",
      faqTitle: "Comparison FAQ",
      faqItems: [
        {
          question: "What does the marketplace comparison calculator do?",
          answer:
            "It applies a shared product scenario to multiple marketplace fee presets so you can compare total fees, net profit, and profit margin in one view."
        },
        {
          question: "Can I compare different presets for each marketplace?",
          answer:
            "Yes. Each marketplace has its own preset selector, so you can compare, for example, Amazon Electronics against Etsy Offsite Ads or Mercado Livre Premium."
        },
        {
          question: "Does this replace the platform-specific calculators?",
          answer:
            "No. The comparison tool is for fast ranking and scenario screening. Use the platform calculator pages when you want deeper adjustments and shareable results."
        }
      ],
      shareSummary: {
        title: "📦 PriceZ marketplace comparison",
        salePrice: "Selling price: {value}",
        productCost: "Product cost: {value}",
        shipping: "Shipping: {value}",
        sortBy: "Sorted by: {value}",
        bestPlatform: "🏆 Best platform: {platform} ({preset})",
        bestProfit: "Profit: {profit}",
        bestMargin: "Margin: {margin}",
        platformLine: "{platform} ({preset}) -> Profit: {profit} | Margin: {margin} | Fees: {fees}",
        link: "🔗 {value}"
      },
      notify: {
        done: "Done!",
        requiredField: "Please fill in: {field}",
        invalidField: "{field} must be a valid non-negative number",
        salePricePositive: "Selling price must be greater than 0",
        linkCopied: "Link copied!",
        resultCopied: "Result copied!",
        shareFailed: "Could not copy share link",
        resultFailed: "Could not copy result"
      }
    },
    discount: {
      pageTitle: "Discount Impact Calculator",
      pageDescription:
        "Estimate profit, fees, and margin before and after a planned discount or campaign price change.",
      formTitle: "Discount scenario inputs",
      formDescription:
        "Choose a marketplace preset or enter your own fee mix, then compare the original price against the discounted scenario.",
      platformLabel: "Marketplace",
      presetLabel: "Fee preset",
      salePrice: "Original selling price",
      discountModeLabel: "Discount mode",
      discountModes: {
        percent: "Percentage",
        amount: "Fixed amount"
      },
      discountPercent: "Discount (%)",
      discountAmountInput: "Discount amount",
      quickDiscounts: "Quick discounts",
      quickDiscountHint: "Apply a common discount percentage with one tap.",
      submit: "Analyze discount impact",
      resultTitle: "Discount impact results",
      resultDescription: "Compare the original scenario against the discounted selling price.",
      empty: "Run the calculator to compare the original and discounted outcomes.",
      summaryTitle: "Price change summary",
      summaryDescription: "This highlights the selling-price change before you compare the deeper profit impact.",
      originalPrice: "Original price",
      discountedPrice: "Discounted price",
      discountAmount: "Discount amount",
      effectiveDiscount: "Effective discount",
      breakEvenPrice: "Break-even price",
      breakEvenDiscount: "Break-even discount",
      beforeTitle: "Before discount",
      beforeDescription: "Estimated result at the original selling price.",
      afterTitle: "After discount",
      afterDescription: "Estimated result after the planned campaign price change.",
      impactTitle: "What changed",
      impactDescription: "Use these deltas to see what the discount costs in profit and margin.",
      totalFees: "Total fees",
      netProfit: "Net profit",
      profitMargin: "Profit margin",
      marketplaceFee: "Marketplace fee",
      paymentFee: "Payment fee",
      adsFee: "Ads fee",
      feeDelta: "Fee change",
      profitDelta: "Profit change",
      marginDelta: "Margin change",
      warningTitle: "This discount makes the listing unprofitable.",
      warningDescription: "Increase the selling price, reduce the discount, or lower costs before running this campaign.",
      copyShareLink: "Copy share link",
      copyResult: "Copy result",
      summaryTitleInfo: "How this calculator helps",
      summary:
        "Use this tool to pressure-test discounts before a sale, campaign, or seasonal promotion changes your margin.",
      highlights: [
        "Reuses the same marketplace fee presets already available in the platform calculators.",
        "Shows before and after profit, margin, and fee totals in one view.",
        "Helps catch discounts that erase profit before you launch a promotion."
      ],
      exampleTitle: "Example discount analysis",
      exampleScenario:
        "Analyze an Amazon listing priced at 100 with product cost 45, shipping 5, and a planned 15% discount.",
      faqTitle: "Discount impact FAQ",
      faqItems: [
        {
          question: "What does the discount impact calculator do?",
          answer:
            "It compares the original selling price against a discounted scenario so you can see the before and after values for fees, net profit, and profit margin."
        },
        {
          question: "Can I use marketplace presets and still edit the fees manually?",
          answer:
            "Yes. Choose a preset to load a common fee mix, then edit the marketplace, payment, or ads percentages if your scenario is different."
        },
        {
          question: "Does this tool support percentage discounts and fixed-amount discounts?",
          answer:
            "Yes. You can model either a percentage discount or a fixed amount off the original selling price."
        }
      ],
      shareSummary: {
        title: "🏷️ PriceZ discount impact",
        platform: "Marketplace: {value}",
        preset: "Preset: {value}",
        originalPrice: "Original price: {value}",
        discountedPrice: "Discounted price: {value}",
        discountAmount: "Discount amount: {value}",
        breakEvenDiscount: "Break-even discount: {value}",
        originalProfit: "Profit before discount: {value}",
        discountedProfit: "Profit after discount: {value}",
        originalMargin: "Margin before discount: {value}",
        discountedMargin: "Margin after discount: {value}",
        link: "🔗 {value}"
      },
      notify: {
        done: "Done!",
        requiredField: "Please fill in: {field}",
        invalidField: "{field} must be a valid non-negative number",
        salePricePositive: "Original selling price must be greater than 0",
        discountPercentRange: "Percentage discount must be below 100%",
        discountAmountRange: "Discount amount must be lower than the original selling price",
        discountedPricePositive: "Discounted price must be greater than 0",
        totalFeeRange: "Combined fee percentages must stay below 100%",
        linkCopied: "Link copied!",
        resultCopied: "Result copied!",
        shareFailed: "Could not copy share link",
        resultFailed: "Could not copy result"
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
        p1: "PriceZ does not require personal accounts and does not use your calculator inputs to identify individual users.",
        p2: "We use Google Analytics to measure page views and understand anonymous usage patterns that help improve the service.",
        p3: "This analytics data may include technical information such as pages visited, browser or device details, and approximate location derived from IP address.",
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
        description: "This page does not exist or may have moved.",
        goHome: "Go Home"
      }
    },
    bundle: {
      pageTitle: "Bundle Pricing Calculator",
      pageDescription:
        "Build a bundle with multiple items, shared shipping, and marketplace fees to estimate the selling price, total fees, and expected profit.",
      formTitle: "Bundle pricing inputs",
      formDescription:
        "Choose a marketplace preset, add the items inside your bundle, then estimate the selling price needed to keep your desired profit.",
      platformLabel: "Marketplace",
      presetLabel: "Fee preset",
      itemsTitle: "Bundle items",
      itemsHint: "Add every item included in the kit with its unit cost and quantity.",
      addItem: "Add item",
      removeItem: "Remove item",
      itemName: "Item name",
      unitCost: "Unit cost",
      quantity: "Quantity",
      lineCost: "Line cost",
      unnamedItem: "Bundle item",
      itemSummary: "{quantity} x {unitCost}",
      sharedShipping: "Shared shipping",
      desiredProfit: "Desired profit",
      submit: "Calculate bundle price",
      resultTitle: "Bundle pricing result",
      resultDescription: "Estimated selling price and profitability for the complete bundle.",
      empty: "Run the calculator to see the bundle price recommendation.",
      breakdownTitle: "Bundle breakdown",
      breakdownDescription: "This shows the cost composition of the items inside the offer before shipping and fees.",
      summaryTitle: "Bundle pricing summary",
      summaryDescription: "Use this result to price a kit or multi-unit offer with one shared shipping value.",
      bundleSubtotalCost: "Bundle subtotal cost",
      totalUnits: "Total units",
      totalCostWithShipping: "Total cost with shipping",
      effectiveUnitPrice: "Effective price per included unit",
      copyShareLink: "Copy share link",
      copyResult: "Copy result",
      summaryTitleInfo: "How this bundle calculator helps",
      summary:
        "This tool helps sellers price kits and grouped offers without manually adding line-item cost, shared shipping, and marketplace fees every time.",
      highlights: [
        "Aggregates multiple item lines into one bundle subtotal before applying fees.",
        "Reuses marketplace presets so the pricing model stays consistent with the rest of PriceZ.",
        "Shows an effective price per included unit for quick bundle sanity checks."
      ],
      exampleTitle: "Example bundle",
      exampleScenario:
        "Build a two-item bundle, add shared shipping, and estimate the recommended selling price with a marketplace preset.",
      exampleInputs: [
        "Item A = 12 x 2",
        "Item B = 8 x 1",
        "Shared shipping = 5",
        "Desired profit = 10",
        "Marketplace fee = 15%"
      ],
      exampleResult:
        "Bundle subtotal: $ 32.00 | Recommended price: $ 55.29 | Profit margin: 18.09%",
      faqTitle: "Bundle FAQ",
      faqItems: [
        {
          question: "What does the bundle pricing calculator do?",
          answer:
            "It adds the cost of every item in the bundle, includes shared shipping, applies marketplace fees, and returns the selling price needed for your profit target."
        },
        {
          question: "Can I use marketplace presets with bundles?",
          answer:
            "Yes. You can choose the same saved presets used in the platform calculators, then fine-tune the fee fields if your bundle has different assumptions."
        },
        {
          question: "Why show effective price per included unit?",
          answer:
            "It helps you sanity-check whether the bundle still feels competitive when the final selling price is spread across the total quantity included."
        }
      ],
      shareSummary: {
        title: "📦 {platform} bundle pricing",
        item: "{name}: {quantity} x {unitCost} = {total}",
        shipping: "Shared shipping: {value}",
        profitTarget: "Desired profit: {value}",
        requiredPrice: "Recommended price: {value}",
        totalFees: "Total fees: {value}",
        profit: "Expected profit: {value}",
        margin: "Profit margin: {value}",
        perUnit: "Effective unit price: {value}",
        link: "🔗 {value}"
      },
      notify: {
        done: "Done!",
        addAtLeastOneItem: "Add at least one bundle item.",
        invalidItem: "Each bundle item needs a name, a valid unit cost, and a quantity greater than 0.",
        linkCopied: "Link copied!",
        resultCopied: "Result copied!",
        shareFailed: "Could not copy share link",
        resultFailed: "Could not copy result"
      }
    },
    feeAssumptions: {
      pageTitle: "Fee Assumption Tracker",
      pageDescription:
        "Review the current fee assumptions PriceZ uses for each marketplace preset, including last reviewed dates and links to the matching calculators.",
      referenceTitle: "How to use this page",
      referenceDescription:
        "Use this reference page to understand the fee percentages behind each preset before running a calculator. These values are planning assumptions, not official marketplace guarantees.",
      methodologyTitle: "Methodology",
      methodologySummary:
        "PriceZ uses a small set of practical preset fee mixes to help sellers estimate price, margin, and profit faster. Each preset is reviewed manually and may simplify marketplace policies.",
      methodologyHighlights: [
        "Preset percentages are references used for planning, not legal or official platform quotes.",
        "Marketplace fee policies change over time, so always verify current platform rules before selling.",
        "Preset calculator links let you start from the same assumption shown on this page."
      ],
      lastReviewed: "Last reviewed: {date}",
      marketplaceFee: "Marketplace fee",
      paymentFee: "Payment fee",
      adsFee: "Ads fee",
      totalFees: "Combined fees",
      openPresetCalculator: "Open preset calculator",
      faqTitle: "Fee assumption FAQ",
      faqItems: [
        {
          question: "What does the fee assumption tracker show?",
          answer:
            "It lists the fee percentages PriceZ currently uses for each saved preset, along with assumption notes and the last reviewed date."
        },
        {
          question: "Are these values official marketplace fees?",
          answer:
            "No. These are planning assumptions used inside PriceZ presets. They are useful starting points, but marketplace rules may change and should always be verified before selling."
        },
        {
          question: "Why link each assumption to a calculator page?",
          answer:
            "This lets you move directly from the reference assumptions into a calculator that is already preloaded with the same fee mix."
        }
      ],
      platforms: {
        mercadoLivre: {
          summary:
            "Mercado Livre presets separate common Classico and Premium listing assumptions, with an optional ad-boost version for promoted visibility scenarios."
        },
        shopee: {
          summary:
            "Shopee presets model a standard fee mix, a higher-fee free-shipping participation scenario, and a simple ads-boost assumption."
        },
        amazon: {
          summary:
            "Amazon presets reflect a lower electronics referral-fee baseline, a broader general-category assumption, and a general-plus-ads scenario."
        },
        etsy: {
          summary:
            "Etsy presets combine transaction and payment-processing assumptions, with a separate version for sellers affected by Offsite Ads."
        },
        shopify: {
          summary:
            "Shopify presets focus on payment-processing differences across plan tiers instead of a marketplace referral-fee model."
        }
      }
    },
    adSpend: {
      pageTitle: "Ad Spend / ROAS Calculator",
      pageDescription:
        "Estimate maximum ad spend, required ROAS, and post-ad profitability for marketplace listings.",
      formTitle: "Ad spend inputs",
      formDescription:
        "Choose a marketplace preset or enter your own fee mix, then calculate how much you can spend to acquire a sale while protecting your target profit.",
      platformLabel: "Marketplace",
      presetLabel: "Fee preset",
      salePrice: "Selling price",
      targetProfit: "Target profit",
      actualAdSpend: "Actual ad spend per sale",
      marketplaceAdsFee: "Marketplace ads fee (%)",
      submit: "Analyze ad spend",
      resultTitle: "Ad spend result",
      resultDescription:
        "See the allowable ad spend threshold first, then compare it against your current ad spend scenario.",
      empty: "Run the calculator to see your allowable ad spend and required ROAS.",
      thresholdTitle: "Ad spend threshold",
      thresholdDescription:
        "This is the maximum acquisition cost you can tolerate before profit falls below your target.",
      actualScenarioTitle: "Actual ad spend scenario",
      actualScenarioDescription:
        "Use this card to check whether your current ad spend still preserves your target profit.",
      feeContextTitle: "Marketplace fee context",
      feeContextDescription:
        "These marketplace-side fees are applied before external ad spend is subtracted from profit.",
      profitBeforeAdSpend: "Profit before ad spend",
      maxAdSpend: "Max ad spend",
      requiredRoas: "Required ROAS",
      breakEvenRoas: "Break-even ROAS",
      actualRoas: "Actual ROAS",
      profitAfterAdSpend: "Profit after ad spend",
      marginAfterAdSpend: "Margin after ad spend",
      targetProfitGap: "Profit vs target",
      totalPlatformFees: "Total platform fees",
      marketplaceFee: "Marketplace fee",
      paymentFee: "Payment fee",
      marketplaceAdsFeeValue: "Marketplace ads fee",
      copyShareLink: "Copy share link",
      copyResult: "Copy result",
      notAvailable: "Not available",
      warningNoBudgetTitle: "This listing does not support extra ad spend at your target profit.",
      warningNoBudgetDescription:
        "Raise the selling price, reduce costs, or lower the target profit before adding external ad spend.",
      warningSpendTooHighTitle: "Your current ad spend is above the safe threshold.",
      warningSpendTooHighDescription:
        "Reduce ad spend or improve pricing before running this campaign if you want to keep the target profit.",
      summaryTitleInfo: "How this calculator helps",
      summary:
        "This tool helps sellers translate listing economics into a clear ad-spend ceiling and ROAS threshold before they scale campaigns.",
      highlights: [
        "Separates marketplace-side ads fees from external ad spend per sale.",
        "Shows the maximum ad spend that still preserves your target profit.",
        "Calculates required ROAS and checks whether your current spend is still safe."
      ],
      exampleTitle: "Example ad-spend analysis",
      exampleScenario:
        "Analyze a listing sold for 100 with product cost 40, shipping 10, total platform fees of 15%, target profit 10, and actual ad spend of 15.",
      exampleInputs: [
        "Selling price = 100",
        "Product cost = 40",
        "Shipping = 10",
        "Marketplace fee = 10%",
        "Payment fee = 3%",
        "Marketplace ads fee = 2%",
        "Target profit = 10",
        "Actual ad spend = 15"
      ],
      exampleResult:
        "Profit before ad spend: $ 35.00 | Max ad spend: $ 25.00 | Required ROAS: 4.00x | Profit after ad spend: $ 20.00",
      faqTitle: "Ad spend FAQ",
      faqItems: [
        {
          question: "What does the ad spend / ROAS calculator do?",
          answer:
            "It estimates how much you can spend to acquire a sale, what ROAS you need, and whether a real ad spend scenario still protects your target profit."
        },
        {
          question: "Does marketplace ads fee mean the same thing as ad spend per sale?",
          answer:
            "No. Marketplace ads fee is the percentage-based fee already charged on the sale by the platform. Ad spend per sale is the extra acquisition cost you want to test on top of that."
        },
        {
          question: "What happens when max ad spend is zero?",
          answer:
            "It means the listing economics already fail to preserve your target profit before any extra external ad spend is added."
        }
      ],
      shareSummary: {
        title: "📣 {platform} ad spend / ROAS",
        salePrice: "Selling price: {value}",
        targetProfit: "Target profit: {value}",
        profitBeforeAdSpend: "Profit before ad spend: {value}",
        maxAdSpend: "Max ad spend: {value}",
        requiredRoas: "Required ROAS: {value}",
        actualAdSpend: "Actual ad spend: {value}",
        actualProfit: "Profit after ad spend: {value}",
        actualMargin: "Margin after ad spend: {value}",
        link: "🔗 {value}"
      },
      notify: {
        done: "Done!",
        salePricePositive: "Selling price must be greater than 0",
        linkCopied: "Link copied!",
        resultCopied: "Result copied!",
        shareFailed: "Could not copy share link",
        resultFailed: "Could not copy result"
      }
    },
    calculator: {
      fallbackTitle: "Calculator",
      unknownPlatform: "Unknown platform: {platform}",
      unknownPreset: "Unknown preset: {preset} for {platform}",
      pageDescription:
        "Calculate selling price, fees, target margin, profit margin, and break-even price for {platform} listings.",
      mode: {
        selector: "Calculator mode selector",
        single: "Single",
        targetMargin: "Target margin",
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
        breakEvenDescription: "Use the same calculator with desired profit set to zero to find your break-even selling price.",
        includeShipping: "Include shipping",
        includePaymentFee: "Include payment fee",
        includeAdsFee: "Include ads fee",
        productCost: "Product cost",
        shipping: "Shipping",
        marketplaceFee: "Marketplace fee (%)",
        paymentFee: "Payment fee (%)",
        adsFee: "Ads fee (%)",
        desiredProfit: "Desired profit",
        breakEvenHint: "Set desired profit to zero to switch this calculator into break-even mode.",
        breakEvenCta: "Set break-even target"
      },
      targetMargin: {
        title: "Target margin calculator",
        description: "Enter a target margin percentage to calculate the selling price required after fees, cost, and shipping.",
        targetMargin: "Target margin (%)",
        resultDescription: "Required selling price to keep your target margin after fees, cost, and shipping.",
        shareSummary: {
          title: "📦 {platform} target margin calculation",
          requiredPrice: "Required price: {value}",
          targetMargin: "Target margin: {value}",
          profit: "Expected profit: {value}",
          shipping: "Shipping: {value}",
          marketplaceFee: "Marketplace fee: {value}",
          paymentFee: "Payment fee: {value}",
          adsFee: "Ads fee: {value}",
          link: "🔗 {value}"
        },
        example: {
          scenario: "Inputs: product_cost = 20, shipping = 6, target_margin = 20, fee = 16%.",
          inputs: [
            "product_cost = 20",
            "shipping = 6",
            "target_margin = 20",
            "marketplace_fee_percent = 16"
          ]
        }
      },
      preset: {
        label: "Fee preset",
        hint: "Choose a starting preset, then adjust if needed.",
        custom: "Custom",
        customDescription: "Using your own fee mix instead of a saved platform preset.",
        customNote: "Manual setup. No preset assumptions are applied.",
        defaultNote: "Reference preset only. Verify current marketplace fees before pricing."
      },
      batch: {
        title: "Batch calculator tool",
        description:
          "Upload a CSV or spreadsheet file. Unknown columns are preserved in the output, and only known calculator headers are used for calculation.",
        fileLabel: "Batch file (.csv, .xlsx, .xls, .ods)",
        dropHint: "Drag a CSV or spreadsheet here or click to upload",
        run: "Run batch calculation",
        downloadSample: "Download sample CSV",
        downloadErrors: "Download error report",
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
        summaryTitle: "File summary",
        columnsDetected: "Columns detected: {count}",
        mappedTitle: "Mapped required fields",
        mappingTitle: "Match your columns",
        mappingDescription: "If your file uses different column names, map them to the required calculator fields before running.",
        mappingSelect: "Use column for {field}",
        mappingApplied: "{field} <- {column}",
        rowsDetected: "{count} rows detected",
        headersOk: "All required columns found.",
        errorEmptyFile: "The uploaded file is empty.",
        errorMissingHeader: "Missing column: {field}",
        errorRequired: "Row {row}: {field} is required",
        errorInvalidNumber: "Row {row}: {field} must be a number",
        errorNegative: "Row {row}: {field} cannot be negative",
        errorPercentRange: "Row {row}: {field} must be between 0 and 100",
        errorDuplicateMapping: "Column mapped more than once: {field}",
        fieldLabels: {
          product_cost: "Product cost",
          shipping: "Shipping",
          desired_profit: "Desired profit",
          marketplace_fee_percent: "Marketplace fee (%)",
          payment_fee_percent: "Payment fee (%)",
          ads_fee_percent: "Ads fee (%)"
        },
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
        breakEvenDescription: "Minimum selling price to avoid losing money after fees, cost, and shipping.",
        breakEvenHelper: "Sell below this price and you lose money. Sell at this price and you break even. Sell above it and you start making profit.",
        copyResult: "Copy result",
        copyShareLink: "Copy share link",
        fees: "Fees",
        marketplace: "Marketplace",
        payment: "Payment",
        ads: "Ads",
        totalFees: "Total fees",
        recommendedPrice: "Recommended price",
        requiredPrice: "Required selling price",
        breakEvenPrice: "Break-even price",
        expectedProfit: "Expected profit",
        targetMargin: "Target margin",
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
          "Use SP = (cost + shipping + desiredProfit) / (1 - (feePercent + paymentFeePercent + adsFeePercent)/100).",
        targetMarginQuestion: "How do I price for a target margin?",
        targetMarginAnswer:
          "Use the target margin mode to solve for the minimum selling price that preserves your chosen margin after marketplace, payment, and ads fees.",
        breakEvenQuestion: "How do I find the {platform} break-even price?",
        breakEvenAnswer:
          "Set desired profit to zero in single calculator mode. That turns the calculator into a {platform} break-even calculator and returns the minimum price that covers fees, cost, and shipping."
      },
      fallbackHighlights: [
        "Formula: (cost + shipping + desiredProfit) / (1 - (feePercent + paymentFeePercent + adsFeePercent)/100)",
        "Target margin mode solves for the minimum selling price needed to preserve your chosen margin after fees.",
        "Marketplace fee is applied on selling price.",
        "Payment fee is optional and applied on selling price.",
        "Ads fee is optional and applied on selling price.",
        "Result includes recommended price, target-margin price, break-even price when profit target is zero, and profit margin."
      ],
      breakEvenLinks: {
        title: "Break-even shortcut",
        description: "This calculator can also work as a {platform} break-even calculator.",
        openPlatform: "{platform} break-even calculator",
        openPreset: "{platform} {preset} break-even calculator"
      },
      shareSummary: {
        title: "📦 {platform} price calculation",
        sellPrice: "Sell price: {value}",
        breakEvenPrice: "Break-even price: {value}",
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
        targetMarginTooHigh: "Target margin plus total fees must be less than 100%",
        linkCopied: "Link copied!",
        resultCopied: "Result copied!",
        shareFailed: "Could not copy share link",
        resultFailed: "Could not copy result"
      },
      presetHub: {
        title: "Preset-based calculators",
        description: "Start with a fee mix that matches a common {platform} selling scenario."
      },
      presetPage: {
        title: "{platform} {preset} Fee Calculator",
        description:
          "Estimate selling price, fees, profit, target margin, and break-even price for {platform} with the {preset} preset. {presetDescription}",
        summary:
          "This page preloads the {preset} setup for {platform}. It is a useful starting point when you want to model {presetDescription}",
        intro:
          "The {preset} preset starts from a saved fee mix for {platform}, so you can test prices quickly before fine-tuning individual values.",
        recommendation:
          "Use this page when you want a faster baseline for {platform} pricing with about {totalFee} in combined percentage fees before manual edits.",
        snapshotTitle: "Preset snapshot",
        fitTitle: "When this preset fits",
        whenToUseTitle: "Use this preset if",
        chooseInsteadTitle: "Choose another preset instead if",
        relatedTitle: "Related calculators",
        marketplaceBreakdown: "{value} marketplace fee",
        paymentBreakdown: "{value} payment fee",
        adsBreakdown: "{value} ads fee",
        totalBreakdown: "{value} combined percentage fees",
        marketplaceHighlight: "Marketplace fee baseline: {value}.",
        paymentHighlight: "Payment fee baseline: {value}.",
        adsHighlight: "Ads fee baseline: {value}.",
        totalHighlight: "Combined percentage fees in this preset: {value}.",
        faqIncludedQuestion: "What fees are included in the {platform} {preset} preset?",
        faqIncludedAnswer: "It starts with {breakdown}. {note}",
        faqUseQuestion: "When should I use the {platform} {preset} calculator?",
        faqAdjustQuestion: "Can I change the preset values?",
        faqAdjustAnswer:
          "Yes. The preset only pre-fills the calculator. You can edit any fee, shipping, cost, or profit target after the page loads.",
        exampleScenario:
          "Example for {platform} {preset}: product cost {productCost}, shipping {shipping}, desired profit {desiredProfit}.",
        exampleLine1:
          "Recommended price = ({productCost} + {shipping} + {desiredProfit}) / (1 - {totalFee})",
        exampleLine2: "Recommended price = {numerator} / {denominator}",
        exampleLine3: "Recommended price = {recommendedPrice}",
        feeLine: "Total percentage fees on the sale = {totalFees}",
        profitLine:
          "{recommendedPrice} - {totalFees} - {productCost} - {shipping} = {desiredProfit}"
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
        summary: "Estimate selling fees, margin, and break-even price for Mercado Livre listings.",
        presets: {
          classico: "Classico",
          premium: "Premium",
          premiumAds: "Premium + Ads"
        },
        presetDescriptions: {
          classico: "Lower marketplace-fee starting point for standard Mercado Livre listings.",
          premium: "Higher-fee preset for premium exposure and stronger listing placement.",
          premiumAds: "Premium listing plus an extra ad spend percentage for promoted visibility."
        },
        presetNotes: {
          classico: "Assumes a standard listing plan and excludes category-specific fixed charges.",
          premium: "Assumes a premium listing plan and excludes any extra fixed charges by price range.",
          premiumAds: "Adds a simple ad allowance on top of the premium plan as a planning assumption."
        },
        presetPageContent: {
          classico: {
            scenario:
              "This page works best when you want a lighter Mercado Livre fee baseline for standard listings and do not need premium exposure or extra ad spend in the first estimate.",
            whenToUse: [
              "You want a starting point closer to the lower Classico fee band.",
              "You need a simpler baseline for standard listings before checking category-specific charges.",
              "You are not modeling promoted visibility yet."
            ],
            chooseInstead: [
              {
                preset: "premium",
                reason: "you need a higher-fee baseline for stronger listing placement"
              },
              {
                preset: "premiumAds",
                reason: "you want premium exposure plus a separate ads allowance"
              }
            ],
            faq: [
              {
                question: "When should I use Mercado Livre Classico instead of Premium?",
                answer:
                  "Use Classico when you want a lower-fee planning baseline for standard listings and do not need the stronger exposure assumptions of Premium."
              },
              {
                question: "Does the Mercado Livre Classico preset include fixed category charges?",
                answer:
                  "No. It is only a percentage-fee planning baseline, so any fixed charges by price range or category still need separate confirmation."
              }
            ]
          },
          premium: {
            scenario:
              "This preset is the stronger-exposure Mercado Livre baseline and is useful when you want pricing closer to premium listing economics without adding a separate ads allowance yet.",
            whenToUse: [
              "You want to price with a higher Mercado Livre fee band than Classico.",
              "You need a baseline for stronger listing placement or premium exposure.",
              "You do not need a separate ad-spend assumption on top of the premium fee yet."
            ],
            chooseInstead: [
              {
                preset: "classico",
                reason: "you want the lower standard-listing fee baseline"
              },
              {
                preset: "premiumAds",
                reason: "you also want to model promoted visibility costs on top of premium"
              }
            ],
            faq: [
              {
                question: "What changes between Mercado Livre Premium and Classico in PriceZ?",
                answer:
                  "Premium starts from a higher marketplace-fee assumption, which usually pushes the recommended price and break-even price above the Classico preset."
              },
              {
                question: "Does Mercado Livre Premium already include ad spend?",
                answer:
                  "No. Premium models the higher premium listing fee baseline only. If you also want ad pressure, use the Premium + Ads preset instead."
              }
            ]
          },
          premiumAds: {
            scenario:
              "Use this preset when you want the premium Mercado Livre baseline plus a separate promoted-visibility allowance, making it the most conservative preset in this group.",
            whenToUse: [
              "You want to price for premium exposure and also reserve part of the sale for ads.",
              "You need a stricter baseline than Premium alone.",
              "You want to compare premium listings with and without a simple ads assumption."
            ],
            chooseInstead: [
              {
                preset: "premium",
                reason: "you want the premium listing baseline without the extra ads allowance"
              },
              {
                preset: "classico",
                reason: "you want the lightest Mercado Livre fee starting point"
              }
            ],
            faq: [
              {
                question: "What is different in Mercado Livre Premium + Ads?",
                answer:
                  "PriceZ keeps the higher Premium listing fee baseline and adds an extra ads percentage, so the preset shows a more conservative profitability scenario."
              },
              {
                question: "Is Mercado Livre Premium + Ads an official Mercado Livre advertising rate?",
                answer:
                  "No. It is a planning assumption meant to show how promoted visibility can affect your margin and break-even price."
              }
            ]
          }
        },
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
        summary: "Model Shopee fees, shipping impact, expected profit, and break-even price.",
        presets: {
          standard: "Standard",
          freeShipping: "Free Shipping Program",
          adsBoost: "Ads Boost"
        },
        presetDescriptions: {
          standard: "Baseline Shopee commission without extra ad spend.",
          freeShipping: "Higher-fee preset to reflect free-shipping program participation.",
          adsBoost: "Standard commission plus a separate ads percentage for campaign spend."
        },
        presetNotes: {
          standard: "Reference starting point for a common Shopee commission setup.",
          freeShipping: "Assumes participation in a fee-adding program such as free-shipping support.",
          adsBoost: "Uses a small ad allocation as a planning assumption, not an official rate."
        },
        presetPageContent: {
          standard: {
            scenario:
              "This is the plain Shopee baseline for sellers who want to start from the standard commission model before layering free-shipping or ads assumptions on top.",
            whenToUse: [
              "You want the simplest Shopee fee baseline first.",
              "You are not modeling free-shipping program costs yet.",
              "You do not want ad spend pressure in the initial estimate."
            ],
            chooseInstead: [
              {
                preset: "freeShipping",
                reason: "you participate in a fee-adding free-shipping program"
              },
              {
                preset: "adsBoost",
                reason: "you want to include a simple ads allowance in the scenario"
              }
            ],
            faq: [
              {
                question: "When should I use Shopee Standard instead of Free Shipping Program?",
                answer:
                  "Use Standard when you want the base Shopee commission model without adding the extra fee pressure of a free-shipping program."
              },
              {
                question: "Does the Shopee Standard preset include fixed per-item charges?",
                answer:
                  "No. It only presets the percentage-based baseline used in PriceZ. If fixed item charges matter, check them separately before pricing."
              }
            ]
          },
          freeShipping: {
            scenario:
              "This preset is meant for Shopee sellers who expect the extra fee pressure that often comes with participating in a free-shipping support program.",
            whenToUse: [
              "You already use a Shopee free-shipping support program.",
              "You want to compare the base commission model against a higher-fee shipping-incentive scenario.",
              "You need a more conservative Shopee pricing baseline than Standard."
            ],
            chooseInstead: [
              {
                preset: "standard",
                reason: "you want the base Shopee commission baseline without extra program fees"
              },
              {
                preset: "adsBoost",
                reason: "you want to model advertising spend instead of the free-shipping program uplift"
              }
            ],
            faq: [
              {
                question: "What does the Shopee Free Shipping Program preset change?",
                answer:
                  "It raises the total percentage-fee baseline so you can estimate prices and margins under a more expensive Shopee program scenario."
              },
              {
                question: "Does the Free Shipping Program preset also include ads?",
                answer:
                  "No. It only reflects the higher free-shipping-program fee assumption. If you want ad pressure too, you need to adjust the calculator manually after loading the preset."
              }
            ]
          },
          adsBoost: {
            scenario:
              "This preset fits Shopee sellers who want to include a small ads budget on top of the standard commission model, making it useful for campaign-driven pricing tests.",
            whenToUse: [
              "You expect to pay for Shopee promotions or campaign traffic.",
              "You want a more conservative baseline than Standard without using the Free Shipping Program scenario.",
              "You want to compare a no-ads Shopee price against an ad-assisted one."
            ],
            chooseInstead: [
              {
                preset: "standard",
                reason: "you want the same Shopee baseline without the ads allowance"
              },
              {
                preset: "freeShipping",
                reason: "your main extra cost is a shipping-support program rather than ads"
              }
            ],
            faq: [
              {
                question: "What is included in the Shopee Ads Boost preset beyond Standard?",
                answer:
                  "PriceZ keeps the baseline Shopee commission and adds a small ads percentage so you can see how campaign spend changes profit and break-even pricing."
              },
              {
                question: "Is the Shopee Ads Boost percentage an official Shopee ads rate?",
                answer:
                  "No. It is only a planning allowance used to simulate the effect of advertising on your pricing decisions."
              }
            ]
          }
        },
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
        summary: "Preview Amazon marketplace fees, profit, and break-even price before publishing your product.",
        presets: {
          electronics: "Electronics",
          general: "General Category",
          adsBoost: "General + Ads"
        },
        presetDescriptions: {
          electronics: "Lower referral-fee starting point commonly used for electronics categories.",
          general: "General referral-fee preset for many standard Amazon categories.",
          adsBoost: "General category referral fee plus a small advertising budget."
        },
        presetNotes: {
          electronics: "Category rules vary. Use this as a quick planning baseline for electronics.",
          general: "Assumes a common referral-fee band and excludes storage or fulfillment costs.",
          adsBoost: "Adds a small ad budget for planning, separate from Amazon category fees."
        },
        presetPageContent: {
          electronics: {
            scenario:
              "This page is best when you want an Amazon pricing baseline that starts below the general-category referral fee assumption and is closer to common electronics fee ranges.",
            whenToUse: [
              "You sell in an electronics-adjacent category and want a lower referral-fee planning baseline.",
              "You need a faster first-pass estimate before checking the exact Amazon category rule.",
              "You do not want to blend advertising spend into the preset yet."
            ],
            chooseInstead: [
              {
                preset: "general",
                reason: "you need a broader baseline for standard categories outside electronics"
              },
              {
                preset: "adsBoost",
                reason: "you also want to model ad pressure on top of the general referral fee assumption"
              }
            ],
            faq: [
              {
                question: "How is the Amazon Electronics preset different from General Category?",
                answer:
                  "It starts from a lower marketplace-fee assumption, so the recommended price and break-even price will usually come out lower than the General Category preset."
              },
              {
                question: "Does the Amazon Electronics preset include FBA or storage costs?",
                answer:
                  "No. It only presets the percentage-based marketplace fee baseline used by PriceZ. Fulfillment, storage, and other Amazon-specific overhead still need to be modeled separately."
              }
            ]
          },
          general: {
            scenario:
              "This page is the broadest Amazon preset and works best when you want a standard referral-fee planning baseline for categories that do not need a lower electronics-style assumption.",
            whenToUse: [
              "You want a general Amazon pricing baseline before checking a category-specific table.",
              "You need a safer middle-ground assumption than the lower Electronics preset.",
              "You are not modeling separate ad pressure yet."
            ],
            chooseInstead: [
              {
                preset: "electronics",
                reason: "your category usually sits closer to lower electronics-style referral fees"
              },
              {
                preset: "adsBoost",
                reason: "you want to layer a small advertising budget on top of the general referral fee baseline"
              }
            ],
            faq: [
              {
                question: "When should I use Amazon General Category instead of Electronics?",
                answer:
                  "Use General Category when you need a broader referral-fee baseline for standard Amazon categories and do not want to start from the lower electronics assumption."
              },
              {
                question: "Does the Amazon General Category preset include advertising or fulfillment costs?",
                answer:
                  "No. It models the general referral-fee assumption only. Ads, FBA, storage, and other operational costs need to be added separately if they matter for your listing."
              }
            ]
          },
          adsBoost: {
            scenario:
              "This preset is for Amazon sellers who want to price with a small advertising budget already included, so the calculator reflects both the general referral-fee baseline and campaign pressure.",
            whenToUse: [
              "You expect to spend on ads and want that pressure visible in profit and break-even calculations.",
              "You need a more conservative planning price than the plain General Category preset.",
              "You want to compare a no-ads baseline versus an ad-assisted Amazon scenario."
            ],
            chooseInstead: [
              {
                preset: "general",
                reason: "you want the same category baseline without adding ad spend pressure"
              },
              {
                preset: "electronics",
                reason: "your listing is closer to lower electronics-style referral fees and you are not modeling ads"
              }
            ],
            faq: [
              {
                question: "What changes when I use the Amazon General + Ads preset?",
                answer:
                  "PriceZ adds a small ads percentage on top of the general Amazon referral-fee baseline, which raises the required sale price and lowers projected profit compared with the plain General Category preset."
              },
              {
                question: "Is the Amazon General + Ads preset an official Amazon ads rate?",
                answer:
                  "No. It is only a planning assumption for sellers who want to see how a modest ad budget changes pricing and break-even calculations."
              }
            ]
          }
        },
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
        summary: "Calculate Etsy transaction costs, margin, and break-even price in advance.",
        presets: {
          standard: "Standard",
          offsiteAds: "Offsite Ads"
        },
        presetDescriptions: {
          standard: "Transaction plus payment-processing fee baseline for typical Etsy orders.",
          offsiteAds: "Adds an offsite ads percentage on top of the standard Etsy fee mix."
        },
        presetNotes: {
          standard: "Reference mix only and does not include listing renewals or special cases.",
          offsiteAds: "Assumes offsite ads are active and modeled as a simple extra percentage."
        },
        presetPageContent: {
          standard: {
            scenario:
              "This preset is the default Etsy pricing baseline for sellers who want the standard transaction and payment-processing mix without adding Offsite Ads pressure.",
            whenToUse: [
              "You want a clean Etsy starting point before adding Offsite Ads.",
              "You need to price typical Etsy orders using the standard fee mix.",
              "You want to compare the default Etsy fee stack against an offsite-ads scenario."
            ],
            chooseInstead: [
              {
                preset: "offsiteAds",
                reason: "you expect Offsite Ads to take an extra percentage from the sale"
              }
            ],
            faq: [
              {
                question: "When should I use Etsy Standard instead of Offsite Ads?",
                answer:
                  "Use Standard when you want Etsy transaction and payment-processing fees without adding the extra percentage impact of Offsite Ads."
              },
              {
                question: "Does the Etsy Standard preset include listing renewals or optional extras?",
                answer:
                  "No. It is a simplified planning mix focused on the common percentage fees. Listing renewals and special cases still need separate consideration."
              }
            ]
          },
          offsiteAds: {
            scenario:
              "This preset is for Etsy sellers who want to see how Offsite Ads changes their pricing, margin, and break-even point relative to the standard Etsy fee mix.",
            whenToUse: [
              "You participate in Offsite Ads or want to model that possibility conservatively.",
              "You need to compare standard Etsy pricing against an ad-affected scenario.",
              "You want to see how much the extra Etsy ad percentage changes your floor price."
            ],
            chooseInstead: [
              {
                preset: "standard",
                reason: "you want the default Etsy fee stack without the added Offsite Ads percentage"
              }
            ],
            faq: [
              {
                question: "What changes when I switch from Etsy Standard to Offsite Ads?",
                answer:
                  "PriceZ adds the Offsite Ads percentage on top of the standard Etsy fee mix, which usually raises the recommended price and lowers projected profit."
              },
              {
                question: "Is the Etsy Offsite Ads preset guaranteed to match every order?",
                answer:
                  "No. It is a planning scenario. The preset is useful for testing how an additional Etsy ad percentage can affect your pricing before you confirm the exact program rules."
              }
            ]
          }
        },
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
        summary: "Understand net profit, fees, and break-even price after payment and operating costs on Shopify.",
        presets: {
          basic: "Basic",
          grow: "Grow",
          advanced: "Advanced"
        },
        presetDescriptions: {
          basic: "Entry Shopify plan with a higher payment-processing rate.",
          grow: "Mid-tier Shopify plan with slightly lower card processing.",
          advanced: "Lower payment-processing preset aligned with higher Shopify plans."
        },
        presetNotes: {
          basic: "Focuses on payment processing only and excludes subscription or app costs.",
          grow: "Assumes a mid-tier plan with reduced card fees but no extra operating costs.",
          advanced: "Uses a lower processing rate and still excludes fixed platform overhead."
        },
        presetPageContent: {
          basic: {
            scenario:
              "This page is the Shopify entry-plan baseline and is best when you want to model payment-processing costs without assuming lower card rates from higher plans.",
            whenToUse: [
              "You want the highest of the saved Shopify processing presets as a starting point.",
              "You are pricing as if you are still on the entry Shopify plan.",
              "You want to compare the entry plan against Grow or Advanced before changing platforms."
            ],
            chooseInstead: [
              {
                preset: "grow",
                reason: "you already use a mid-tier Shopify plan with a lower card rate"
              },
              {
                preset: "advanced",
                reason: "you want the lowest saved Shopify processing assumption"
              }
            ],
            faq: [
              {
                question: "When should I use Shopify Basic instead of Grow or Advanced?",
                answer:
                  "Use Basic when you want the entry-plan processing baseline and do not want to assume the lower card fees of the higher Shopify plans."
              },
              {
                question: "Does the Shopify Basic preset include subscription or app costs?",
                answer:
                  "No. It only presets the payment-processing percentage. Subscription, app, and operating costs still need to be added separately if they matter to your pricing."
              }
            ]
          },
          grow: {
            scenario:
              "This preset fits sellers who want a Shopify mid-tier processing baseline that sits between the Basic and Advanced saved card-fee assumptions.",
            whenToUse: [
              "You want a lower payment-processing assumption than Basic.",
              "You need a midpoint baseline between entry and advanced Shopify pricing.",
              "You want to compare whether the lower card rate changes your profit floor meaningfully."
            ],
            chooseInstead: [
              {
                preset: "basic",
                reason: "you want to stay with the higher entry-plan processing baseline"
              },
              {
                preset: "advanced",
                reason: "you want the lowest saved Shopify processing assumption"
              }
            ],
            faq: [
              {
                question: "How is Shopify Grow different from Basic in PriceZ?",
                answer:
                  "Grow uses a slightly lower payment-processing percentage, so the recommended price and break-even point normally come out a bit lower than the Basic preset."
              },
              {
                question: "Does Shopify Grow include non-payment operating costs?",
                answer:
                  "No. It only adjusts the saved payment-processing rate. Subscription and app overhead still need separate treatment."
              }
            ]
          },
          advanced: {
            scenario:
              "This is the lowest saved Shopify processing baseline in PriceZ and works best when you want to model pricing with the most favorable card-fee assumption among the built-in plans.",
            whenToUse: [
              "You want the lowest built-in Shopify processing assumption.",
              "You need to see how much margin improves under the Advanced plan baseline.",
              "You want the most optimistic saved Shopify card-fee starting point before adding other costs."
            ],
            chooseInstead: [
              {
                preset: "grow",
                reason: "you want a mid-tier card-fee baseline instead of the lowest one"
              },
              {
                preset: "basic",
                reason: "you want the entry-plan processing assumption"
              }
            ],
            faq: [
              {
                question: "What is the main effect of the Shopify Advanced preset?",
                answer:
                  "It uses the lowest saved payment-processing percentage among the Shopify presets, which usually lowers the required sale price and improves projected margin versus Basic and Grow."
              },
              {
                question: "Does Shopify Advanced remove all fixed Shopify costs from pricing?",
                answer:
                  "No. The preset only changes the processing-rate assumption. Subscription, apps, shipping tools, and other operating overhead still need to be considered separately."
              }
            ]
          }
        },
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
      primary: "Navegação principal",
      calculators: "Calculadoras",
      compare: "Comparar",
      bundle: "Kits",
      adSpend: "ROAS",
      feeAssumptions: "Premissas",
      discount: "Desconto",
      about: "Sobre",
      pages: "Páginas"
    },
    language: {
      selector: "Seletor de idioma",
      en: "EN",
      ptBr: "PT-BR"
    },
    localePrompt: {
      title: "Escolha seu idioma",
      description: "Escolha seu idioma.",
      english: "🌎 English",
      portugueseBrazil: "🇧🇷 Português (Brasil)"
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
      learnMore: "Sobre o PriceZ",
      openBreakEvenCalculatorFor: "Abrir calculadora de ponto de equilíbrio",
      whatIsTitle: "O que é o PriceZ?",
      whatIsDescription:
        "PriceZ é um hub de calculadoras para vendedores que precisam tomar decisões rápidas de preço. Use uma interface para estimar taxas da plataforma, conferir margem, encontrar o ponto de equilíbrio, modelar impacto de desconto, precificar kits, planejar gasto em anúncios e definir seu preço de venda para Mercado Livre, Shopee, Amazon, Etsy e Shopify.",
      toolsTitle: "Ferramentas",
      toolsIntro: "Escolha uma calculadora de marketplace ou uma ferramenta mais ampla para comparação, descontos, kits e anúncios:",
      compareToolTitle: "Calculadora de Comparação de Marketplaces",
      compareToolSummary:
        "Compare lucro, margem e impacto das taxas entre marketplaces com um único cenário de produto.",
      openComparisonTool: "Comparar marketplaces",
      bundleToolTitle: "Calculadora de Precificação de Kits",
      bundleToolSummary:
        "Monte kits e ofertas com vários itens, adicione frete compartilhado e estime o preço de venda necessário para atingir sua meta de lucro.",
      openBundleTool: "Precificar kit",
      adSpendToolTitle: "Calculadora de Gasto em Anúncios / ROAS",
      adSpendToolSummary:
        "Estime quanto você pode gastar para adquirir uma venda, qual ROAS precisa atingir e se seu gasto atual ainda preserva o lucro.",
      openAdSpendTool: "Planejar gasto em anúncios",
      feeAssumptionsToolTitle: "Rastreador de Premissas de Taxas",
      feeAssumptionsToolSummary:
        "Revise as premissas atuais de taxas por marketplace, veja quando foram revisadas e abra as calculadoras correspondentes.",
      openFeeAssumptionsTool: "Revisar premissas",
      discountToolTitle: "Calculadora de Impacto de Desconto",
      discountToolSummary:
        "Estime como uma campanha ou preço promocional altera lucro, taxas e margem antes de ativá-la.",
      openDiscountTool: "Analisar impacto do desconto",
      openCalculator: "Abrir calculadora",
      openCalculatorFor: "Abrir calculadora",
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
        },
        {
          question: "O PriceZ ajuda a encontrar meu ponto de equilíbrio?",
          answer:
            "Sim. No modo individual, basta definir lucro desejado como zero para transformar a calculadora em um localizador de ponto de equilíbrio para cada marketplace."
        }
      ],
      meta: {
        title: "PriceZ | Calculadoras inteligentes de precificação para marketplaces",
        description:
          "PriceZ oferece calculadoras de taxa, lucro, ponto de equilíbrio, comparação, impacto de desconto, precificação de kits e ROAS para Mercado Livre, Shopee, Amazon, Etsy e Shopify.",
        keywords:
          "calculadora marketplace, calculadora amazon, calculadora ponto de equilíbrio, calculadora impacto de desconto, calculadora de kit, calculadora de roas, calculadora gasto em anúncios, calculadora shopee, calculadora etsy, calculadora shopify, calculadora mercado livre"
      }
    },
    comparison: {
      pageTitle: "Calculadora de Comparação de Marketplaces",
      pageDescription:
        "Compare taxas, lucro e margem lado a lado para Amazon, Etsy, Shopee, Mercado Livre e Shopify.",
      introTitle: "Compare marketplaces com um único cenário",
      introDescription:
        "Informe um preço de venda, custo do produto e frete para descobrir qual marketplace preserva o melhor lucro.",
      formTitle: "Entradas da comparação",
      formDescription:
        "Use o mesmo cenário de produto em todos os marketplaces e escolha o preset de taxas desejado para cada plataforma.",
      salePrice: "Preço de venda",
      productCost: "Custo do produto",
      shipping: "Frete",
      copyShareLink: "Copiar link",
      copyResult: "Copiar resultado",
      sliderTitle: "Simulador de preço",
      sliderHint: "Mova o controle para simular mudanças de preço instantaneamente em todos os marketplaces.",
      sliderRange: "Faixa: {min} até {max}",
      presetLabel: "Preset de {platform}",
      sortLabel: "Ordenar resultados por",
      sortOptions: {
        profit: "Maior lucro",
        margin: "Maior margem",
        fees: "Menores taxas"
      },
      submit: "Comparar marketplaces",
      resultTitle: "Resultados da comparação",
      resultDescription: "Estimativa de lucro após taxas de marketplace, pagamento e anúncios.",
      empty: "Execute a comparação para ver qual marketplace performa melhor.",
      baselineTitle: "Base (sem marketplace)",
      baselineDescription: "Isto mostra a economia do produto antes da aplicação das taxas do marketplace.",
      baselineRevenue: "Receita",
      baselineCosts: "Custos",
      baselineProfit: "Lucro antes das taxas",
      baselineMargin: "Margem antes das taxas",
      bestProfit: "Melhor lucro",
      openPreset: "Abrir calculadora de preset de {platform}",
      totalFees: "Taxas totais",
      netProfit: "Lucro líquido",
      profitMargin: "Margem de lucro",
      platformFee: "Taxa do marketplace",
      paymentFee: "Taxa de pagamento",
      adsFee: "Taxa de anúncios",
      summaryTitle: "Como esta comparação ajuda",
      summary:
        "Esta ferramenta responde rapidamente a uma dúvida comum do vendedor: qual marketplace preserva o melhor lucro para o mesmo cenário de produto?",
      highlights: [
        "Usa os presets de taxas salvos para cada marketplace.",
        "Permite comparar um mesmo preço de venda em todas as plataformas suportadas.",
        "Destaca instantaneamente o melhor resultado de lucro."
      ],
      exampleTitle: "Exemplo de comparação",
      exampleScenario:
        "Compare um produto vendido por 50, com custo 20 e frete 5, em todos os marketplaces suportados.",
      faqTitle: "FAQ da comparação",
      faqItems: [
        {
          question: "O que a calculadora de comparação de marketplaces faz?",
          answer:
            "Ela aplica um mesmo cenário de produto a vários presets de taxas para que você compare taxas totais, lucro líquido e margem de lucro em uma única visão."
        },
        {
          question: "Posso comparar presets diferentes para cada marketplace?",
          answer:
            "Sim. Cada marketplace tem seu próprio seletor de preset, então você pode comparar, por exemplo, Amazon Eletrônicos com Etsy Offsite Ads ou Mercado Livre Premium."
        },
        {
          question: "Ela substitui as calculadoras específicas de cada plataforma?",
          answer:
            "Não. A comparação serve para triagem rápida e ranking de cenários. Use as páginas de cada calculadora quando quiser ajustes mais profundos e resultados compartilháveis."
        }
      ],
      shareSummary: {
        title: "📦 Comparação de marketplaces PriceZ",
        salePrice: "Preço de venda: {value}",
        productCost: "Custo do produto: {value}",
        shipping: "Frete: {value}",
        sortBy: "Ordenado por: {value}",
        bestPlatform: "🏆 Melhor plataforma: {platform} ({preset})",
        bestProfit: "Lucro: {profit}",
        bestMargin: "Margem: {margin}",
        platformLine: "{platform} ({preset}) -> Lucro: {profit} | Margem: {margin} | Taxas: {fees}",
        link: "🔗 {value}"
      },
      notify: {
        done: "Concluído!",
        requiredField: "Preencha o campo: {field}",
        invalidField: "{field} deve ser um número válido e não negativo",
        salePricePositive: "O preço de venda deve ser maior que 0",
        linkCopied: "Link copiado!",
        resultCopied: "Resultado copiado!",
        shareFailed: "Não foi possível copiar o link",
        resultFailed: "Não foi possível copiar o resultado"
      }
    },
    discount: {
      pageTitle: "Calculadora de Impacto de Desconto",
      pageDescription:
        "Estime lucro, taxas e margem antes e depois de um desconto planejado ou mudança de preço promocional.",
      formTitle: "Entradas do cenário com desconto",
      formDescription:
        "Escolha um preset de marketplace ou informe sua combinação de taxas, depois compare o preço original com o cenário descontado.",
      platformLabel: "Marketplace",
      presetLabel: "Preset de taxas",
      salePrice: "Preço de venda original",
      discountModeLabel: "Modo de desconto",
      discountModes: {
        percent: "Percentual",
        amount: "Valor fixo"
      },
      discountPercent: "Desconto (%)",
      discountAmountInput: "Valor do desconto",
      quickDiscounts: "Descontos rápidos",
      quickDiscountHint: "Aplique um percentual comum com um toque.",
      submit: "Analisar impacto do desconto",
      resultTitle: "Resultado do impacto do desconto",
      resultDescription: "Compare o cenário original com o preço de venda descontado.",
      empty: "Execute a calculadora para comparar o cenário original com o descontado.",
      summaryTitle: "Resumo da mudança de preço",
      summaryDescription: "Este bloco mostra a mudança no preço antes de comparar o impacto mais profundo no lucro.",
      originalPrice: "Preço original",
      discountedPrice: "Preço com desconto",
      discountAmount: "Valor do desconto",
      effectiveDiscount: "Desconto efetivo",
      breakEvenPrice: "Preço de equilíbrio",
      breakEvenDiscount: "Desconto de equilíbrio",
      beforeTitle: "Antes do desconto",
      beforeDescription: "Resultado estimado no preço de venda original.",
      afterTitle: "Depois do desconto",
      afterDescription: "Resultado estimado após a mudança de preço planejada.",
      impactTitle: "O que mudou",
      impactDescription: "Use estas variações para ver quanto o desconto custa em lucro e margem.",
      totalFees: "Taxas totais",
      netProfit: "Lucro líquido",
      profitMargin: "Margem de lucro",
      marketplaceFee: "Taxa do marketplace",
      paymentFee: "Taxa de pagamento",
      adsFee: "Taxa de anúncios",
      feeDelta: "Variação nas taxas",
      profitDelta: "Variação no lucro",
      marginDelta: "Variação na margem",
      warningTitle: "Este desconto deixa o anúncio sem lucro.",
      warningDescription: "Aumente o preço de venda, reduza o desconto ou baixe os custos antes de rodar esta campanha.",
      copyShareLink: "Copiar link",
      copyResult: "Copiar resultado",
      summaryTitleInfo: "Como esta calculadora ajuda",
      summary:
        "Use esta ferramenta para testar descontos antes que uma promoção, liquidação ou campanha reduza sua margem.",
      highlights: [
        "Reaproveita os mesmos presets de taxas já disponíveis nas calculadoras por plataforma.",
        "Mostra antes e depois para lucro, margem e total de taxas em uma única visão.",
        "Ajuda a identificar descontos que eliminam o lucro antes de lançar uma promoção."
      ],
      exampleTitle: "Exemplo de análise de desconto",
      exampleScenario:
        "Analise um anúncio na Amazon com preço 100, custo do produto 45, frete 5 e desconto planejado de 15%.",
      faqTitle: "FAQ sobre impacto do desconto",
      faqItems: [
        {
          question: "O que a calculadora de impacto de desconto faz?",
          answer:
            "Ela compara o preço original com um cenário descontado para mostrar o antes e depois em taxas, lucro líquido e margem de lucro."
        },
        {
          question: "Posso usar presets do marketplace e ainda editar as taxas manualmente?",
          answer:
            "Sim. Escolha um preset para carregar uma combinação comum de taxas e depois ajuste as porcentagens de marketplace, pagamento ou anúncios se o seu cenário for diferente."
        },
        {
          question: "A ferramenta aceita desconto percentual e desconto em valor fixo?",
          answer:
            "Sim. Você pode simular um desconto percentual ou um valor fixo abatido do preço de venda original."
        }
      ],
      shareSummary: {
        title: "🏷️ Impacto de desconto - PriceZ",
        platform: "Marketplace: {value}",
        preset: "Preset: {value}",
        originalPrice: "Preço original: {value}",
        discountedPrice: "Preço com desconto: {value}",
        discountAmount: "Valor do desconto: {value}",
        breakEvenDiscount: "Desconto de equilíbrio: {value}",
        originalProfit: "Lucro antes do desconto: {value}",
        discountedProfit: "Lucro depois do desconto: {value}",
        originalMargin: "Margem antes do desconto: {value}",
        discountedMargin: "Margem depois do desconto: {value}",
        link: "🔗 {value}"
      },
      notify: {
        done: "Concluído!",
        requiredField: "Preencha o campo: {field}",
        invalidField: "{field} deve ser um número válido e não negativo",
        salePricePositive: "O preço de venda original deve ser maior que 0",
        discountPercentRange: "O desconto percentual deve ser menor que 100%",
        discountAmountRange: "O valor do desconto deve ser menor que o preço de venda original",
        discountedPricePositive: "O preço com desconto deve ser maior que 0",
        totalFeeRange: "A soma das taxas percentuais deve permanecer abaixo de 100%",
        linkCopied: "Link copiado!",
        resultCopied: "Resultado copiado!",
        shareFailed: "Não foi possível copiar o link",
        resultFailed: "Não foi possível copiar o resultado"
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
        p1: "O PriceZ não exige contas pessoais e não usa os dados inseridos na calculadora para identificar usuários individualmente.",
        p2: "Usamos o Google Analytics para medir visualizações de página e entender padrões anônimos de uso que ajudam a melhorar o serviço.",
        p3: "Esses dados analíticos podem incluir informações técnicas, como páginas visitadas, detalhes do navegador ou dispositivo e localização aproximada derivada do endereço IP.",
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
        description: "Esta página não existe ou pode ter sido movida.",
        goHome: "Voltar para início"
      }
    },
    bundle: {
      pageTitle: "Calculadora de Precificação de Kits",
      pageDescription:
        "Monte um kit com vários itens, frete compartilhado e taxas de marketplace para estimar preço de venda, taxas totais e lucro esperado.",
      formTitle: "Entradas do kit",
      formDescription:
        "Escolha um preset de marketplace, adicione os itens incluídos no kit e estime o preço de venda necessário para atingir o lucro desejado.",
      platformLabel: "Marketplace",
      presetLabel: "Preset de taxas",
      itemsTitle: "Itens do kit",
      itemsHint: "Adicione cada item incluído na oferta com seu custo unitário e quantidade.",
      addItem: "Adicionar item",
      removeItem: "Remover item",
      itemName: "Nome do item",
      unitCost: "Custo unitário",
      quantity: "Quantidade",
      lineCost: "Custo da linha",
      unnamedItem: "Item do kit",
      itemSummary: "{quantity} x {unitCost}",
      sharedShipping: "Frete compartilhado",
      desiredProfit: "Lucro desejado",
      submit: "Calcular preço do kit",
      resultTitle: "Resultado do kit",
      resultDescription: "Preço de venda estimado e lucratividade do kit completo.",
      empty: "Execute a calculadora para ver a recomendação de preço do kit.",
      breakdownTitle: "Composição do kit",
      breakdownDescription: "Isto mostra a composição de custo dos itens da oferta antes do frete e das taxas.",
      summaryTitle: "Resumo da precificação do kit",
      summaryDescription: "Use este resultado para precificar kits e ofertas com vários itens usando um único valor de frete compartilhado.",
      bundleSubtotalCost: "Subtotal do kit",
      totalUnits: "Unidades totais",
      totalCostWithShipping: "Custo total com frete",
      effectiveUnitPrice: "Preço efetivo por unidade incluída",
      copyShareLink: "Copiar link",
      copyResult: "Copiar resultado",
      summaryTitleInfo: "Como esta calculadora ajuda",
      summary:
        "Esta ferramenta ajuda vendedores a precificar kits e ofertas agrupadas sem somar manualmente os custos dos itens, o frete compartilhado e as taxas do marketplace toda vez.",
      highlights: [
        "Agrupa várias linhas de item em um subtotal de kit antes de aplicar as taxas.",
        "Reutiliza presets de marketplace para manter o modelo de precificação consistente com o restante do PriceZ.",
        "Mostra um preço efetivo por unidade incluída para validar rapidamente o kit."
      ],
      exampleTitle: "Exemplo de kit",
      exampleScenario:
        "Monte um kit com dois itens, adicione frete compartilhado e estime o preço de venda recomendado com um preset de marketplace.",
      exampleInputs: [
        "Item A = 12 x 2",
        "Item B = 8 x 1",
        "Frete compartilhado = 5",
        "Lucro desejado = 10",
        "Taxa do marketplace = 15%"
      ],
      exampleResult:
        "Subtotal do kit: R$ 32,00 | Preço recomendado: R$ 55,29 | Margem de lucro: 18,09%",
      faqTitle: "FAQ do kit",
      faqItems: [
        {
          question: "O que a calculadora de kit faz?",
          answer:
            "Ela soma o custo de cada item do kit, inclui o frete compartilhado, aplica as taxas do marketplace e retorna o preço de venda necessário para sua meta de lucro."
        },
        {
          question: "Posso usar presets de marketplace com kits?",
          answer:
            "Sim. Você pode escolher os mesmos presets salvos usados nas calculadoras de plataforma e depois ajustar os campos de taxa se o seu kit tiver premissas diferentes."
        },
        {
          question: "Por que mostrar o preço efetivo por unidade incluída?",
          answer:
            "Isso ajuda a validar se o kit continua competitivo quando o preço final é distribuído pela quantidade total incluída."
        }
      ],
      shareSummary: {
        title: "📦 Precificação de kit em {platform}",
        item: "{name}: {quantity} x {unitCost} = {total}",
        shipping: "Frete compartilhado: {value}",
        profitTarget: "Lucro desejado: {value}",
        requiredPrice: "Preço recomendado: {value}",
        totalFees: "Taxas totais: {value}",
        profit: "Lucro esperado: {value}",
        margin: "Margem de lucro: {value}",
        perUnit: "Preço efetivo por unidade: {value}",
        link: "🔗 {value}"
      },
      notify: {
        done: "Concluído!",
        addAtLeastOneItem: "Adicione pelo menos um item ao kit.",
        invalidItem: "Cada item do kit precisa de nome, custo unitário válido e quantidade maior que 0.",
        linkCopied: "Link copiado!",
        resultCopied: "Resultado copiado!",
        shareFailed: "Não foi possível copiar o link",
        resultFailed: "Não foi possível copiar o resultado"
      }
    },
    feeAssumptions: {
      pageTitle: "Rastreador de Premissas de Taxas",
      pageDescription:
        "Revise as premissas atuais de taxas que o PriceZ usa em cada preset de marketplace, incluindo datas de revisão e links para as calculadoras correspondentes.",
      referenceTitle: "Como usar esta página",
      referenceDescription:
        "Use esta página de referência para entender os percentuais por trás de cada preset antes de executar uma calculadora. Esses valores são premissas de planejamento, não garantias oficiais do marketplace.",
      methodologyTitle: "Metodologia",
      methodologySummary:
        "O PriceZ usa um pequeno conjunto de combinações práticas de taxas para ajudar vendedores a estimar preço, margem e lucro com mais rapidez. Cada preset é revisado manualmente e pode simplificar regras da plataforma.",
      methodologyHighlights: [
        "Os percentuais dos presets servem como referência de planejamento, não como citação oficial ou jurídica da plataforma.",
        "As políticas de taxas mudam com o tempo, então sempre confirme as regras atuais antes de vender.",
        "Os links dos presets levam você para calculadoras já carregadas com a mesma premissa mostrada aqui."
      ],
      lastReviewed: "Última revisão: {date}",
      marketplaceFee: "Taxa do marketplace",
      paymentFee: "Taxa de pagamento",
      adsFee: "Taxa de anúncios",
      totalFees: "Taxas combinadas",
      openPresetCalculator: "Abrir calculadora do preset",
      faqTitle: "FAQ das premissas",
      faqItems: [
        {
          question: "O que o rastreador de premissas de taxas mostra?",
          answer:
            "Ele lista os percentuais de taxa que o PriceZ usa atualmente em cada preset salvo, junto com notas de premissa e a data da última revisão."
        },
        {
          question: "Esses valores são taxas oficiais dos marketplaces?",
          answer:
            "Não. Essas são premissas de planejamento usadas nos presets do PriceZ. Elas são bons pontos de partida, mas as regras da plataforma podem mudar e devem sempre ser verificadas antes de vender."
        },
        {
          question: "Por que cada premissa aponta para uma página de calculadora?",
          answer:
            "Isso permite ir direto da referência para uma calculadora já carregada com a mesma combinação de taxas."
        }
      ],
      platforms: {
        mercadoLivre: {
          summary:
            "Os presets do Mercado Livre separam premissas comuns de anúncios Clássico e Premium, com uma variação adicional para cenários com anúncios promovidos."
        },
        shopee: {
          summary:
            "Os presets da Shopee modelam uma estrutura padrão, um cenário com taxa maior para participação em frete grátis e uma premissa simples com impulso de anúncios."
        },
        amazon: {
          summary:
            "Os presets da Amazon refletem uma base menor para eletrônicos, uma premissa mais ampla para categoria geral e um cenário com categoria geral mais anúncios."
        },
        etsy: {
          summary:
            "Os presets da Etsy combinam premissas de taxa de transação e processamento de pagamento, com uma versão separada para vendedores afetados por Offsite Ads."
        },
        shopify: {
          summary:
            "Os presets da Shopify focam em diferenças de processamento de pagamento entre planos, em vez de uma taxa típica de marketplace."
        }
      }
    },
    adSpend: {
      pageTitle: "Calculadora de Gasto em Anúncios / ROAS",
      pageDescription:
        "Estime gasto máximo em anúncios, ROAS necessário e lucratividade após anúncios para anúncios de marketplace.",
      formTitle: "Entradas de anúncios",
      formDescription:
        "Escolha um preset de marketplace ou informe suas próprias taxas, depois calcule quanto você pode gastar para adquirir uma venda sem perder sua meta de lucro.",
      platformLabel: "Marketplace",
      presetLabel: "Preset de taxas",
      salePrice: "Preço de venda",
      targetProfit: "Lucro alvo",
      actualAdSpend: "Gasto real em anúncios por venda",
      marketplaceAdsFee: "Taxa de anúncios do marketplace (%)",
      submit: "Analisar gasto em anúncios",
      resultTitle: "Resultado de anúncios",
      resultDescription:
        "Veja primeiro o limite aceitável de gasto em anúncios e depois compare com o seu cenário atual.",
      empty: "Execute a calculadora para ver seu gasto máximo em anúncios e o ROAS necessário.",
      thresholdTitle: "Limite de gasto em anúncios",
      thresholdDescription:
        "Este é o custo máximo de aquisição que você pode aceitar antes que o lucro fique abaixo da meta.",
      actualScenarioTitle: "Cenário com gasto atual",
      actualScenarioDescription:
        "Use este cartão para conferir se o seu gasto atual em anúncios ainda preserva a meta de lucro.",
      feeContextTitle: "Contexto das taxas da plataforma",
      feeContextDescription:
        "Estas taxas do marketplace são aplicadas antes de subtrair o gasto externo em anúncios do lucro.",
      profitBeforeAdSpend: "Lucro antes dos anúncios",
      maxAdSpend: "Gasto máximo em anúncios",
      requiredRoas: "ROAS necessário",
      breakEvenRoas: "ROAS de equilíbrio",
      actualRoas: "ROAS atual",
      profitAfterAdSpend: "Lucro após anúncios",
      marginAfterAdSpend: "Margem após anúncios",
      targetProfitGap: "Lucro vs meta",
      totalPlatformFees: "Taxas totais da plataforma",
      marketplaceFee: "Taxa do marketplace",
      paymentFee: "Taxa de pagamento",
      marketplaceAdsFeeValue: "Taxa de anúncios do marketplace",
      copyShareLink: "Copiar link",
      copyResult: "Copiar resultado",
      notAvailable: "Indisponível",
      warningNoBudgetTitle: "Este anúncio não suporta gasto extra em anúncios com a meta atual.",
      warningNoBudgetDescription:
        "Aumente o preço de venda, reduza custos ou diminua a meta de lucro antes de adicionar gasto externo em anúncios.",
      warningSpendTooHighTitle: "Seu gasto atual em anúncios está acima do limite seguro.",
      warningSpendTooHighDescription:
        "Reduza o gasto em anúncios ou melhore a precificação antes de escalar a campanha se quiser manter a meta de lucro.",
      summaryTitleInfo: "Como esta calculadora ajuda",
      summary:
        "Esta ferramenta ajuda vendedores a transformar a economia do anúncio em um teto claro de gasto em anúncios e em uma meta de ROAS antes de escalar campanhas.",
      highlights: [
        "Separa a taxa de anúncios do marketplace do gasto externo em anúncios por venda.",
        "Mostra o gasto máximo em anúncios que ainda preserva sua meta de lucro.",
        "Calcula o ROAS necessário e verifica se o gasto atual continua seguro."
      ],
      exampleTitle: "Exemplo de análise de anúncios",
      exampleScenario:
        "Analise um anúncio vendido por 100, com custo 40, frete 10, taxas totais da plataforma de 15%, lucro alvo 10 e gasto real em anúncios de 15.",
      exampleInputs: [
        "Preço de venda = 100",
        "Custo do produto = 40",
        "Frete = 10",
        "Taxa do marketplace = 10%",
        "Taxa de pagamento = 3%",
        "Taxa de anúncios do marketplace = 2%",
        "Lucro alvo = 10",
        "Gasto real em anúncios = 15"
      ],
      exampleResult:
        "Lucro antes dos anúncios: R$ 35,00 | Gasto máximo em anúncios: R$ 25,00 | ROAS necessário: 4,00x | Lucro após anúncios: R$ 20,00",
      faqTitle: "FAQ de anúncios",
      faqItems: [
        {
          question: "O que a calculadora de gasto em anúncios / ROAS faz?",
          answer:
            "Ela estima quanto você pode gastar para adquirir uma venda, qual ROAS precisa atingir e se um cenário real de gasto em anúncios ainda preserva sua meta de lucro."
        },
        {
          question: "Taxa de anúncios do marketplace é a mesma coisa que gasto em anúncios por venda?",
          answer:
            "Não. A taxa de anúncios do marketplace é a cobrança percentual já aplicada sobre a venda pela plataforma. O gasto em anúncios por venda é o custo extra de aquisição que você quer testar por fora."
        },
        {
          question: "O que significa quando o gasto máximo em anúncios é zero?",
          answer:
            "Significa que a economia do anúncio já não sustenta a meta de lucro antes mesmo de adicionar gasto externo em anúncios."
        }
      ],
      shareSummary: {
        title: "📣 Gasto em anúncios / ROAS - {platform}",
        salePrice: "Preço de venda: {value}",
        targetProfit: "Lucro alvo: {value}",
        profitBeforeAdSpend: "Lucro antes dos anúncios: {value}",
        maxAdSpend: "Gasto máximo em anúncios: {value}",
        requiredRoas: "ROAS necessário: {value}",
        actualAdSpend: "Gasto real em anúncios: {value}",
        actualProfit: "Lucro após anúncios: {value}",
        actualMargin: "Margem após anúncios: {value}",
        link: "🔗 {value}"
      },
      notify: {
        done: "Concluído!",
        salePricePositive: "O preço de venda deve ser maior que 0",
        linkCopied: "Link copiado!",
        resultCopied: "Resultado copiado!",
        shareFailed: "Não foi possível copiar o link",
        resultFailed: "Não foi possível copiar o resultado"
      }
    },
    calculator: {
      fallbackTitle: "Calculadora",
      unknownPlatform: "Plataforma desconhecida: {platform}",
      unknownPreset: "Preset desconhecido: {preset} para {platform}",
      pageDescription:
        "Calcule preço de venda, taxas, margem alvo, margem de lucro e ponto de equilíbrio para anúncios em {platform}.",
      mode: {
        selector: "Seletor do modo da calculadora",
        single: "Individual",
        targetMargin: "Margem alvo",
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
        breakEvenDescription: "Use a mesma calculadora com lucro desejado igual a zero para encontrar seu ponto de equilíbrio.",
        includeShipping: "Incluir frete",
        includePaymentFee: "Incluir taxa de pagamento",
        includeAdsFee: "Incluir taxa de anúncios",
        productCost: "Custo do produto",
        shipping: "Frete",
        marketplaceFee: "Taxa do marketplace (%)",
        paymentFee: "Taxa de pagamento (%)",
        adsFee: "Taxa de anúncios (%)",
        desiredProfit: "Lucro desejado",
        breakEvenHint: "Defina lucro desejado como zero para usar esta calculadora em modo de ponto de equilíbrio.",
        breakEvenCta: "Definir ponto de equilíbrio"
      },
      targetMargin: {
        title: "Calculadora de margem alvo",
        description: "Informe a margem alvo para calcular o preço de venda necessário após taxas, custo e frete.",
        targetMargin: "Margem alvo (%)",
        resultDescription: "Preço de venda necessário para manter sua margem alvo após taxas, custo e frete.",
        shareSummary: {
          title: "📦 Cálculo de margem alvo - {platform}",
          requiredPrice: "Preço necessário: {value}",
          targetMargin: "Margem alvo: {value}",
          profit: "Lucro esperado: {value}",
          shipping: "Frete: {value}",
          marketplaceFee: "Taxa do marketplace: {value}",
          paymentFee: "Taxa de pagamento: {value}",
          adsFee: "Taxa de anúncios: {value}",
          link: "🔗 {value}"
        },
        example: {
          scenario: "Entradas: custo_produto = 20, frete = 6, margem_alvo = 20, taxa = 16%.",
          inputs: [
            "custo_produto = 20",
            "frete = 6",
            "margem_alvo = 20",
            "taxa_marketplace = 16"
          ]
        }
      },
      preset: {
        label: "Preset de taxas",
        hint: "Escolha um preset inicial e ajuste se precisar.",
        custom: "Personalizado",
        customDescription: "Usando sua própria combinação de taxas em vez de um preset salvo da plataforma.",
        customNote: "Configuração manual. Nenhuma suposição de preset está sendo aplicada.",
        defaultNote: "Preset de referência apenas. Verifique as taxas atuais da plataforma antes de precificar."
      },
      batch: {
        title: "Ferramenta de cálculo em lote",
        description:
          "Envie um arquivo CSV ou planilha. Colunas desconhecidas são preservadas no resultado, e apenas os cabeçalhos conhecidos são usados no cálculo.",
        fileLabel: "Arquivo em lote (.csv, .xlsx, .xls, .ods)",
        dropHint: "Arraste um CSV ou planilha aqui, ou clique para enviar",
        run: "Executar cálculo em lote",
        downloadSample: "Baixar CSV de exemplo",
        downloadErrors: "Baixar relatório de erros",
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
        summaryTitle: "Resumo do arquivo",
        columnsDetected: "Colunas detectadas: {count}",
        mappedTitle: "Campos obrigatórios mapeados",
        mappingTitle: "Associe suas colunas",
        mappingDescription: "Se o arquivo usa nomes de coluna diferentes, associe-os aos campos obrigatórios antes de executar.",
        mappingSelect: "Usar coluna para {field}",
        mappingApplied: "{field} <- {column}",
        rowsDetected: "{count} linhas detectadas",
        headersOk: "Todos os cabeçalhos obrigatórios foram encontrados.",
        errorEmptyFile: "O arquivo enviado está vazio.",
        errorMissingHeader: "Coluna ausente: {field}",
        errorRequired: "Linha {row}: {field} é obrigatório",
        errorInvalidNumber: "Linha {row}: {field} deve ser um número",
        errorNegative: "Linha {row}: {field} não pode ser negativo",
        errorPercentRange: "Linha {row}: {field} deve estar entre 0 e 100",
        errorDuplicateMapping: "Coluna mapeada mais de uma vez: {field}",
        fieldLabels: {
          product_cost: "Custo do produto",
          shipping: "Frete",
          desired_profit: "Lucro desejado",
          marketplace_fee_percent: "Taxa do marketplace (%)",
          payment_fee_percent: "Taxa de pagamento (%)",
          ads_fee_percent: "Taxa de anúncios (%)"
        },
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
        breakEvenDescription: "Preço mínimo de venda para não ter prejuízo após taxas, custo e frete.",
        breakEvenHelper: "Vendendo abaixo deste preço, você tem prejuízo. Neste preço, você empata. Acima dele, começa a lucrar.",
        copyResult: "Copiar resultado",
        copyShareLink: "Copiar link",
        fees: "Taxas",
        marketplace: "Plataforma",
        payment: "Pagamento",
        ads: "Anúncios",
        totalFees: "Taxas totais",
        recommendedPrice: "Preço recomendado",
        requiredPrice: "Preço de venda necessário",
        breakEvenPrice: "Preço de equilíbrio",
        expectedProfit: "Lucro esperado",
        targetMargin: "Margem alvo",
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
          "Use PV = (custo + frete + lucroDesejado) / (1 - (taxaMarketplace + taxaPagamento + taxaAnuncios)/100).",
        targetMarginQuestion: "Como precificar para uma margem alvo?",
        targetMarginAnswer:
          "Use o modo de margem alvo para encontrar o menor preço de venda que preserva a margem desejada após taxas de marketplace, pagamento e anúncios.",
        breakEvenQuestion: "Como encontro o ponto de equilíbrio em {platform}?",
        breakEvenAnswer:
          "Defina lucro desejado como zero no modo individual. Isso transforma a calculadora em uma calculadora de ponto de equilíbrio para {platform} e retorna o menor preço que cobre taxas, custo e frete."
      },
      fallbackHighlights: [
        "Fórmula: (custo + frete + lucroDesejado) / (1 - (taxaMarketplace + taxaPagamento + taxaAnuncios)/100)",
        "O modo de margem alvo encontra o menor preço necessário para preservar a margem desejada após taxas.",
        "A taxa de marketplace é aplicada sobre o preço de venda.",
        "A taxa de pagamento é opcional e aplicada sobre o preço de venda.",
        "A taxa de anúncios é opcional e aplicada sobre o preço de venda.",
        "O resultado inclui preço recomendado, preço para margem alvo, ponto de equilíbrio quando a meta de lucro é zero, e margem de lucro."
      ],
      breakEvenLinks: {
        title: "Atalho para ponto de equilíbrio",
        description: "Esta calculadora também funciona como uma calculadora de ponto de equilíbrio para {platform}.",
        openPlatform: "Calculadora de ponto de equilíbrio {platform}",
        openPreset: "Calculadora de ponto de equilíbrio {platform} {preset}"
      },
      shareSummary: {
        title: "📦 Cálculo de preço - {platform}",
        sellPrice: "Preço de venda: {value}",
        breakEvenPrice: "Preço de equilíbrio: {value}",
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
        targetMarginTooHigh: "A margem alvo mais a soma das taxas deve ser menor que 100%",
        linkCopied: "Link copiado!",
        resultCopied: "Resultado copiado!",
        shareFailed: "Não foi possível copiar o link",
        resultFailed: "Não foi possível copiar o resultado"
      },
      presetHub: {
        title: "Calculadoras por preset",
        description: "Comece com uma combinação de taxas que corresponde a um cenário comum de venda em {platform}."
      },
      presetPage: {
        title: "Calculadora de Taxa {platform} {preset}",
        description:
          "Estime preço de venda, taxas, lucro, margem alvo e ponto de equilíbrio para {platform} com o preset {preset}. {presetDescription}",
        summary:
          "Esta página já carrega o preset {preset} para {platform}. É um bom ponto de partida quando você quer simular {presetDescription}",
        intro:
          "O preset {preset} começa com uma combinação salva de taxas para {platform}, para você testar preços rapidamente antes de ajustar cada valor.",
        recommendation:
          "Use esta página quando quiser uma base mais rápida para precificar em {platform}, com cerca de {totalFee} em taxas percentuais combinadas antes de editar manualmente.",
        snapshotTitle: "Resumo do preset",
        fitTitle: "Quando este preset faz sentido",
        whenToUseTitle: "Use este preset se",
        chooseInsteadTitle: "Escolha outro preset se",
        relatedTitle: "Calculadoras relacionadas",
        marketplaceBreakdown: "{value} de taxa do marketplace",
        paymentBreakdown: "{value} de taxa de pagamento",
        adsBreakdown: "{value} de taxa de anúncios",
        totalBreakdown: "{value} em taxas percentuais combinadas",
        marketplaceHighlight: "Base de taxa do marketplace: {value}.",
        paymentHighlight: "Base de taxa de pagamento: {value}.",
        adsHighlight: "Base de taxa de anúncios: {value}.",
        totalHighlight: "Taxas percentuais combinadas neste preset: {value}.",
        faqIncludedQuestion: "Quais taxas estão incluídas no preset {platform} {preset}?",
        faqIncludedAnswer: "Ele começa com {breakdown}. {note}",
        faqUseQuestion: "Quando devo usar a calculadora {platform} {preset}?",
        faqAdjustQuestion: "Posso alterar os valores do preset?",
        faqAdjustAnswer:
          "Sim. O preset apenas preenche a calculadora. Você pode editar qualquer taxa, frete, custo ou meta de lucro depois que a página carregar.",
        exampleScenario:
          "Exemplo para {platform} {preset}: custo do produto {productCost}, frete {shipping}, lucro desejado {desiredProfit}.",
        exampleLine1:
          "Preço recomendado = ({productCost} + {shipping} + {desiredProfit}) / (1 - {totalFee})",
        exampleLine2: "Preço recomendado = {numerator} / {denominator}",
        exampleLine3: "Preço recomendado = {recommendedPrice}",
        feeLine: "Taxas percentuais totais sobre a venda = {totalFees}",
        profitLine:
          "{recommendedPrice} - {totalFees} - {productCost} - {shipping} = {desiredProfit}"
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
        summary: "Estime taxas de venda, margem e ponto de equilíbrio para anúncios no Mercado Livre.",
        presets: {
          classico: "Clássico",
          premium: "Premium",
          premiumAds: "Premium + Anúncios"
        },
        presetDescriptions: {
          classico: "Ponto de partida com taxa menor para anúncios padrão do Mercado Livre.",
          premium: "Preset com taxa maior para exposição premium e melhor posicionamento.",
          premiumAds: "Anúncio premium com percentual extra de anúncios para mais visibilidade."
        },
        presetNotes: {
          classico: "Supõe um plano de anúncio padrão e não inclui cobranças fixas por categoria.",
          premium: "Supõe um plano premium e não inclui cobranças fixas extras por faixa de preço.",
          premiumAds: "Adiciona uma reserva simples para anúncios sobre o plano premium como hipótese."
        },
        presetPageContent: {
          classico: {
            scenario:
              "Esta página funciona melhor quando você quer uma base mais leve de taxas do Mercado Livre para anúncios padrão e não precisa de exposição premium nem de um orçamento extra de anúncios na primeira estimativa.",
            whenToUse: [
              "Você quer um ponto de partida mais próximo da faixa menor de taxas do Clássico.",
              "Você precisa de uma base mais simples para anúncios padrão antes de conferir cobranças específicas da categoria.",
              "Você ainda não está modelando visibilidade promovida."
            ],
            chooseInstead: [
              {
                preset: "premium",
                reason: "você precisa de uma base com taxa maior para melhor posicionamento"
              },
              {
                preset: "premiumAds",
                reason: "você quer exposição premium com uma reserva separada para anúncios"
              }
            ],
            faq: [
              {
                question: "Quando devo usar Mercado Livre Clássico em vez de Premium?",
                answer:
                  "Use Clássico quando quiser uma base de taxas menor para anúncios padrão e não precisar das hipóteses de exposição mais forte do Premium."
              },
              {
                question: "O preset Mercado Livre Clássico inclui cobranças fixas por categoria?",
                answer:
                  "Não. Ele é apenas uma base percentual de planejamento. Cobranças fixas por faixa de preço ou categoria ainda precisam ser confirmadas separadamente."
              }
            ]
          },
          premium: {
            scenario:
              "Este preset é a base de maior exposição do Mercado Livre e funciona melhor quando você quer simular um cenário premium sem ainda adicionar uma reserva separada para anúncios.",
            whenToUse: [
              "Você quer precificar com uma faixa de taxa maior do que a do Clássico.",
              "Você precisa de uma base para melhor posicionamento ou exposição premium.",
              "Você ainda não precisa somar uma hipótese separada de anúncios sobre a taxa premium."
            ],
            chooseInstead: [
              {
                preset: "classico",
                reason: "você quer a base mais leve de taxa para anúncios padrão"
              },
              {
                preset: "premiumAds",
                reason: "você também quer modelar custo de visibilidade promovida sobre o Premium"
              }
            ],
            faq: [
              {
                question: "O que muda entre Mercado Livre Premium e Clássico no PriceZ?",
                answer:
                  "O Premium começa com uma hipótese maior de taxa do marketplace, então o preço recomendado e o ponto de equilíbrio normalmente ficam acima do preset Clássico."
              },
              {
                question: "Mercado Livre Premium já inclui gasto com anúncios?",
                answer:
                  "Não. Premium modela apenas a base maior de taxa do anúncio premium. Se você também quiser pressão de anúncios, use o preset Premium + Anúncios."
              }
            ]
          },
          premiumAds: {
            scenario:
              "Use este preset quando quiser a base premium do Mercado Livre somada a uma reserva separada para visibilidade promovida, tornando-o o preset mais conservador deste grupo.",
            whenToUse: [
              "Você quer precificar para exposição premium e também reservar parte da venda para anúncios.",
              "Você precisa de uma base mais rígida do que Premium sozinho.",
              "Você quer comparar anúncios premium com e sem uma hipótese simples de anúncios."
            ],
            chooseInstead: [
              {
                preset: "premium",
                reason: "você quer a base premium sem a reserva extra de anúncios"
              },
              {
                preset: "classico",
                reason: "você quer o ponto de partida mais leve do Mercado Livre"
              }
            ],
            faq: [
              {
                question: "O que muda no Mercado Livre Premium + Anúncios?",
                answer:
                  "O PriceZ mantém a base maior de taxa do Premium e adiciona um percentual extra de anúncios, criando um cenário de lucratividade mais conservador."
              },
              {
                question: "Mercado Livre Premium + Anúncios é uma taxa oficial de publicidade do Mercado Livre?",
                answer:
                  "Não. É apenas uma hipótese de planejamento para mostrar como a visibilidade promovida pode afetar margem e ponto de equilíbrio."
              }
            ]
          }
        },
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
        summary: "Modele taxas da Shopee, impacto do frete, lucro esperado e ponto de equilíbrio.",
        presets: {
          standard: "Padrão",
          freeShipping: "Programa de Frete Grátis",
          adsBoost: "Impulso de Anúncios"
        },
        presetDescriptions: {
          standard: "Comissão base da Shopee sem gasto adicional com anúncios.",
          freeShipping: "Preset com taxa maior para refletir participação no programa de frete grátis.",
          adsBoost: "Comissão padrão mais um percentual separado para investimento em anúncios."
        },
        presetNotes: {
          standard: "Ponto de partida de referência para uma configuração comum de comissão da Shopee.",
          freeShipping: "Supõe participação em um programa que adiciona taxa, como frete grátis.",
          adsBoost: "Usa uma pequena reserva de anúncios como hipótese de planejamento, não taxa oficial."
        },
        presetPageContent: {
          standard: {
            scenario:
              "Esta é a base simples da Shopee para quem quer começar pela comissão padrão antes de adicionar hipóteses de frete grátis ou anúncios.",
            whenToUse: [
              "Você quer começar pela base mais simples de taxas da Shopee.",
              "Você ainda não está modelando custos de programa de frete grátis.",
              "Você não quer incluir pressão de anúncios na estimativa inicial."
            ],
            chooseInstead: [
              {
                preset: "freeShipping",
                reason: "você participa de um programa de frete grátis que adiciona taxa"
              },
              {
                preset: "adsBoost",
                reason: "você quer incluir uma reserva simples para anúncios no cenário"
              }
            ],
            faq: [
              {
                question: "Quando devo usar Shopee Padrão em vez de Programa de Frete Grátis?",
                answer:
                  "Use Padrão quando quiser a comissão base da Shopee sem adicionar a pressão extra de taxas de um programa de frete grátis."
              },
              {
                question: "O preset Shopee Padrão inclui taxas fixas por item?",
                answer:
                  "Não. Ele apenas define a base percentual usada no PriceZ. Se taxas fixas por item forem relevantes, você ainda deve conferi-las separadamente."
              }
            ]
          },
          freeShipping: {
            scenario:
              "Este preset é voltado para vendedores da Shopee que esperam a pressão extra de taxas que costuma acompanhar programas de apoio ao frete grátis.",
            whenToUse: [
              "Você já usa algum programa de apoio ao frete grátis da Shopee.",
              "Você quer comparar a comissão base com um cenário de taxas mais altas por incentivo de frete.",
              "Você precisa de uma base mais conservadora do que o preset Padrão."
            ],
            chooseInstead: [
              {
                preset: "standard",
                reason: "você quer a base de comissão sem o acréscimo do programa de frete grátis"
              },
              {
                preset: "adsBoost",
                reason: "seu principal custo extra é anúncio, e não um programa de frete"
              }
            ],
            faq: [
              {
                question: "O que o preset Shopee Programa de Frete Grátis altera?",
                answer:
                  "Ele aumenta a base de taxas percentuais para que você estime preços e margens em um cenário mais caro de programa da Shopee."
              },
              {
                question: "O preset Programa de Frete Grátis também inclui anúncios?",
                answer:
                  "Não. Ele reflete apenas a hipótese maior de taxa do programa. Se você quiser pressão de anúncios também, terá de ajustar a calculadora manualmente depois."
              }
            ]
          },
          adsBoost: {
            scenario:
              "Este preset combina com vendedores da Shopee que querem incluir um pequeno orçamento de anúncios sobre a comissão padrão, o que o torna útil para testar preços voltados a campanhas.",
            whenToUse: [
              "Você espera pagar por promoções ou tráfego de campanha na Shopee.",
              "Você quer uma base mais conservadora do que o preset Padrão sem usar o cenário de Frete Grátis.",
              "Você quer comparar um preço sem anúncios com outro apoiado por anúncios."
            ],
            chooseInstead: [
              {
                preset: "standard",
                reason: "você quer a mesma base da Shopee sem a reserva de anúncios"
              },
              {
                preset: "freeShipping",
                reason: "seu custo extra principal vem de um programa de frete grátis, não de anúncios"
              }
            ],
            faq: [
              {
                question: "O que o preset Shopee Impulso de Anúncios inclui além do Padrão?",
                answer:
                  "O PriceZ mantém a comissão base da Shopee e soma um pequeno percentual de anúncios, para que você veja como o gasto de campanha altera lucro e ponto de equilíbrio."
              },
              {
                question: "O percentual do preset Shopee Impulso de Anúncios é uma taxa oficial da Shopee?",
                answer:
                  "Não. É apenas uma reserva de planejamento usada para simular o efeito dos anúncios nas decisões de precificação."
              }
            ]
          }
        },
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
        summary: "Simule taxas, lucro e ponto de equilíbrio da Amazon antes de publicar seu produto.",
        presets: {
          electronics: "Eletrônicos",
          general: "Categoria Geral",
          adsBoost: "Geral + Anúncios"
        },
        presetDescriptions: {
          electronics: "Ponto de partida com comissão menor, comum em categorias de eletrônicos.",
          general: "Preset de comissão geral para várias categorias padrão da Amazon.",
          adsBoost: "Comissão da categoria geral com um pequeno orçamento de anúncios."
        },
        presetNotes: {
          electronics: "As regras variam por categoria. Use como base rápida para eletrônicos.",
          general: "Supõe uma faixa comum de comissão e não inclui armazenagem ou fulfillment.",
          adsBoost: "Adiciona um pequeno orçamento de anúncios separado das taxas da categoria."
        },
        presetPageContent: {
          electronics: {
            scenario:
              "Esta página funciona melhor quando você quer uma base de precificação da Amazon abaixo da comissão da categoria geral e mais próxima de faixas comuns para eletrônicos.",
            whenToUse: [
              "Você vende em uma categoria próxima de eletrônicos e quer uma base com comissão menor.",
              "Você precisa de uma estimativa inicial rápida antes de conferir a regra exata da categoria na Amazon.",
              "Você ainda não quer incluir gasto com anúncios no preset."
            ],
            chooseInstead: [
              {
                preset: "general",
                reason: "você precisa de uma base mais ampla para categorias padrão fora de eletrônicos"
              },
              {
                preset: "adsBoost",
                reason: "você também quer simular pressão de anúncios sobre a base geral de comissão"
              }
            ],
            faq: [
              {
                question: "Qual é a diferença entre o preset Amazon Eletrônicos e Categoria Geral?",
                answer:
                  "Ele começa com uma hipótese menor de taxa do marketplace, então o preço recomendado e o ponto de equilíbrio costumam ficar abaixo do preset Categoria Geral."
              },
              {
                question: "O preset Amazon Eletrônicos inclui FBA ou custos de armazenagem?",
                answer:
                  "Não. Ele apenas define a base percentual de taxa usada pelo PriceZ. Fulfillment, armazenagem e outros custos específicos da Amazon ainda precisam ser considerados separadamente."
              }
            ]
          },
          general: {
            scenario:
              "Esta é a base mais ampla da Amazon e funciona melhor quando você quer uma referência padrão de comissão para categorias que não precisam da hipótese menor de eletrônicos.",
            whenToUse: [
              "Você quer uma base geral de precificação da Amazon antes de consultar uma tabela específica de categoria.",
              "Você precisa de uma hipótese mais conservadora do que o preset Eletrônicos.",
              "Você ainda não está modelando pressão de anúncios separadamente."
            ],
            chooseInstead: [
              {
                preset: "electronics",
                reason: "sua categoria costuma ficar mais próxima de taxas menores de eletrônicos"
              },
              {
                preset: "adsBoost",
                reason: "você quer somar um pequeno orçamento de anúncios à base geral de comissão"
              }
            ],
            faq: [
              {
                question: "Quando devo usar Amazon Categoria Geral em vez de Eletrônicos?",
                answer:
                  "Use Categoria Geral quando precisar de uma base mais ampla de comissão para categorias padrão da Amazon e não quiser começar com a hipótese menor de eletrônicos."
              },
              {
                question: "O preset Amazon Categoria Geral inclui anúncios ou fulfillment?",
                answer:
                  "Não. Ele modela apenas a hipótese geral de comissão. Anúncios, FBA, armazenagem e outros custos operacionais precisam ser adicionados separadamente se forem relevantes para seu anúncio."
              }
            ]
          },
          adsBoost: {
            scenario:
              "Este preset é para vendedores da Amazon que querem precificar já incluindo um pequeno orçamento de anúncios, para que a calculadora reflita a base geral de comissão junto com a pressão de campanha.",
            whenToUse: [
              "Você espera gastar com anúncios e quer enxergar esse impacto no lucro e no ponto de equilíbrio.",
              "Você precisa de um preço de planejamento mais conservador do que no preset Categoria Geral.",
              "Você quer comparar um cenário sem anúncios com um cenário da Amazon apoiado por anúncios."
            ],
            chooseInstead: [
              {
                preset: "general",
                reason: "você quer a mesma base de categoria sem adicionar pressão de anúncios"
              },
              {
                preset: "electronics",
                reason: "seu anúncio está mais próximo de taxas menores de eletrônicos e você não quer modelar anúncios"
              }
            ],
            faq: [
              {
                question: "O que muda ao usar o preset Amazon Geral + Anúncios?",
                answer:
                  "O PriceZ adiciona um pequeno percentual de anúncios sobre a base geral de comissão da Amazon, o que eleva o preço necessário e reduz o lucro projetado em relação ao preset Categoria Geral."
              },
              {
                question: "O preset Amazon Geral + Anúncios é uma taxa oficial de anúncios da Amazon?",
                answer:
                  "Não. É apenas uma hipótese de planejamento para vendedores que querem ver como um orçamento modesto de anúncios afeta a precificação e o ponto de equilíbrio."
              }
            ]
          }
        },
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
        summary: "Calcule custos de listagem, margem e ponto de equilíbrio no Etsy com antecedência.",
        presets: {
          standard: "Padrão",
          offsiteAds: "Offsite Ads"
        },
        presetDescriptions: {
          standard: "Base de taxa de transação com processamento de pagamento para pedidos comuns do Etsy.",
          offsiteAds: "Adiciona um percentual de Offsite Ads sobre a combinação padrão de taxas do Etsy."
        },
        presetNotes: {
          standard: "Mistura de referência que não inclui renovações de anúncio nem casos especiais.",
          offsiteAds: "Supõe Offsite Ads ativo e modelado como um percentual adicional simples."
        },
        presetPageContent: {
          standard: {
            scenario:
              "Este preset é a base padrão do Etsy para quem quer trabalhar com a combinação normal de taxa de transação e processamento, sem adicionar a pressão de Offsite Ads.",
            whenToUse: [
              "Você quer um ponto de partida limpo no Etsy antes de somar Offsite Ads.",
              "Você precisa precificar pedidos comuns usando a combinação padrão de taxas do Etsy.",
              "Você quer comparar a pilha padrão do Etsy com um cenário afetado por anúncios."
            ],
            chooseInstead: [
              {
                preset: "offsiteAds",
                reason: "você espera que Offsite Ads adicione um percentual extra sobre a venda"
              }
            ],
            faq: [
              {
                question: "Quando devo usar Etsy Padrão em vez de Offsite Ads?",
                answer:
                  "Use Padrão quando quiser as taxas de transação e processamento do Etsy sem adicionar o impacto percentual extra de Offsite Ads."
              },
              {
                question: "O preset Etsy Padrão inclui renovações de anúncio ou extras opcionais?",
                answer:
                  "Não. É uma mistura simplificada de planejamento focada nas taxas percentuais mais comuns. Renovações e casos especiais ainda precisam ser avaliados separadamente."
              }
            ]
          },
          offsiteAds: {
            scenario:
              "Este preset é para vendedores do Etsy que querem ver como Offsite Ads altera preço, margem e ponto de equilíbrio em relação à mistura padrão de taxas.",
            whenToUse: [
              "Você participa de Offsite Ads ou quer modelar essa possibilidade de forma conservadora.",
              "Você precisa comparar a precificação padrão do Etsy com um cenário afetado por anúncios.",
              "Você quer enxergar quanto o percentual extra do Etsy altera seu preço mínimo."
            ],
            chooseInstead: [
              {
                preset: "standard",
                reason: "você quer a pilha padrão de taxas do Etsy sem o percentual adicional de Offsite Ads"
              }
            ],
            faq: [
              {
                question: "O que muda quando troco Etsy Padrão por Offsite Ads?",
                answer:
                  "O PriceZ adiciona o percentual de Offsite Ads sobre a mistura padrão de taxas do Etsy, o que normalmente aumenta o preço recomendado e reduz o lucro projetado."
              },
              {
                question: "O preset Etsy Offsite Ads garante o valor exato de toda venda?",
                answer:
                  "Não. É um cenário de planejamento. Ele serve para testar como um percentual adicional de anúncios do Etsy pode afetar sua precificação antes de confirmar a regra exata do programa."
              }
            ]
          }
        },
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
        summary: "Entenda lucro líquido, taxas e ponto de equilíbrio após custos de pagamento e operação no Shopify.",
        presets: {
          basic: "Basic",
          grow: "Grow",
          advanced: "Advanced"
        },
        presetDescriptions: {
          basic: "Plano inicial do Shopify com taxa maior de processamento.",
          grow: "Plano intermediário com taxa de cartão um pouco menor.",
          advanced: "Preset com processamento menor, alinhado aos planos mais altos do Shopify."
        },
        presetNotes: {
          basic: "Foca apenas no processamento de pagamento e não inclui assinatura nem apps.",
          grow: "Supõe um plano intermediário com menor taxa de cartão, sem outros custos operacionais.",
          advanced: "Usa uma taxa menor de processamento e ainda exclui custos fixos da plataforma."
        },
        presetPageContent: {
          basic: {
            scenario:
              "Esta página é a base do plano inicial do Shopify e funciona melhor quando você quer modelar o custo de processamento sem assumir taxas menores de cartão dos planos superiores.",
            whenToUse: [
              "Você quer começar pela maior das taxas salvas de processamento do Shopify.",
              "Você está precificando como se ainda estivesse no plano inicial do Shopify.",
              "Você quer comparar o plano inicial com Grow ou Advanced antes de mudar de plano."
            ],
            chooseInstead: [
              {
                preset: "grow",
                reason: "você já usa um plano intermediário com taxa menor de cartão"
              },
              {
                preset: "advanced",
                reason: "você quer a menor hipótese salva de processamento do Shopify"
              }
            ],
            faq: [
              {
                question: "Quando devo usar Shopify Basic em vez de Grow ou Advanced?",
                answer:
                  "Use Basic quando quiser a base de processamento do plano inicial e não quiser assumir as taxas menores de cartão dos planos superiores do Shopify."
              },
              {
                question: "O preset Shopify Basic inclui assinatura ou custos de apps?",
                answer:
                  "Não. Ele apenas define o percentual de processamento. Assinatura, apps e custos operacionais ainda precisam ser adicionados separadamente se forem relevantes."
              }
            ]
          },
          grow: {
            scenario:
              "Este preset atende vendedores que querem uma base intermediária de processamento do Shopify, posicionada entre Basic e Advanced nas hipóteses salvas de taxa de cartão.",
            whenToUse: [
              "Você quer uma hipótese de processamento menor do que a do Basic.",
              "Você precisa de um ponto intermediário entre a precificação de entrada e a avançada do Shopify.",
              "Você quer avaliar se a taxa menor de cartão muda de forma relevante sua margem mínima."
            ],
            chooseInstead: [
              {
                preset: "basic",
                reason: "você quer manter a hipótese maior de processamento do plano inicial"
              },
              {
                preset: "advanced",
                reason: "você quer a menor hipótese salva de processamento do Shopify"
              }
            ],
            faq: [
              {
                question: "Como o Shopify Grow difere do Basic no PriceZ?",
                answer:
                  "Grow usa um percentual um pouco menor de processamento, então o preço recomendado e o ponto de equilíbrio normalmente ficam um pouco abaixo do preset Basic."
              },
              {
                question: "Shopify Grow inclui custos operacionais além do pagamento?",
                answer:
                  "Não. Ele apenas ajusta a taxa salva de processamento. Assinatura e overhead de apps continuam fora do preset."
              }
            ]
          },
          advanced: {
            scenario:
              "Esta é a menor base salva de processamento do Shopify no PriceZ e funciona melhor quando você quer precificar com a hipótese mais favorável de taxa de cartão entre os planos embutidos.",
            whenToUse: [
              "Você quer a menor hipótese embutida de processamento do Shopify.",
              "Você precisa ver quanto a margem melhora sob a base do plano Advanced.",
              "Você quer o ponto de partida mais otimista de taxa de cartão antes de somar outros custos."
            ],
            chooseInstead: [
              {
                preset: "grow",
                reason: "você quer uma base intermediária de taxa de cartão em vez da menor"
              },
              {
                preset: "basic",
                reason: "você quer a hipótese de processamento do plano inicial"
              }
            ],
            faq: [
              {
                question: "Qual é o principal efeito do preset Shopify Advanced?",
                answer:
                  "Ele usa o menor percentual salvo de processamento entre os presets do Shopify, o que normalmente reduz o preço necessário e melhora a margem projetada em relação a Basic e Grow."
              },
              {
                question: "Shopify Advanced elimina todos os custos fixos da operação?",
                answer:
                  "Não. O preset apenas muda a hipótese de taxa de processamento. Assinatura, apps, ferramentas de frete e outros custos ainda precisam ser considerados separadamente."
              }
            ]
          }
        },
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
