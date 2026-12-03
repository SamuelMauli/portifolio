// Textos do CV por idioma. Fatos extraídos de index.html e assets/js/i18n.js.
// Código por idioma: pt, en, es, fr, de, it, ja, zh. Seleção via ?lang=xx.
(function (g) {
  const common = {
    name: "Samuel Mauli",
    contact: {
      email: "samuel.mauli@gmail.com",
      phone: "+55 (47) 99277-0701",
      linkedin: "linkedin.com/in/samuelmauli",
      github: "github.com/SamuelMauli",
      site: "samuelmauli.github.io/portifolio"
    },
    periods: { ow: "2026", dt: "2024", gnp: "2025", mei: "2024 — 2025", early: "2022 — 2023" },
    stack: [
      ["Go · Python · TypeScript · Java · PHP · Dart"],
      ["Flutter · React Native · Expo"],
      ["NestJS · Next.js · Spring Boot · Laravel · FastAPI"],
      ["vLLM · ONNX · RAG · XGBoost · pgvector"],
      ["PostgreSQL · PostGIS · MySQL"],
      ["AWS (EC2, S3, KMS, SES) · Docker · Caddy · Prometheus · Grafana · OIDC/SSO"]
    ],
    school: "Universidade Positivo · 2022 — 2026"
  };

  const L = {
    pt: {
      lang: "pt-BR", title: "Tech Lead & Arquiteto de Software", loc: "Curitiba, PR — Brasil",
      summary: "Transformo regra de negócio complicada em sistema que roda em produção — pagamentos, compliance, jurídico, energia e saúde. Lidero o time, desenho a arquitetura e respondo pelo que vai ao ar: apps nas lojas, IA dentro do perímetro do cliente e infraestrutura com restore provado.",
      h: { exp: "Experiência", proj: "Projetos-chave", stack: "Stack", edu: "Formação", lang: "Idiomas", contact: "Contato" },
      present: "Presente",
      exp: [
        ["Tech Lead", "One Way", "Priorizo o backlog, defino a arquitetura e respondo pela entrega em produção. Conduzi a remediação de segurança do parque (acesso só por VPN, SSO por OIDC) e o disaster recovery com RPO/RTO definidos e restore de backup provado."],
        ["Cofundador & Líder de Tecnologia", "Doublethree", "Lidero a equipe e os projetos de ponta a ponta, da conversa com o cliente à produção: setor público, jurídico, saúde, energia, pagamentos e ESG. Apps nas lojas e infraestrutura própria com PITR provado (RTO medido de 38 min)."],
        ["Desenvolvedor Pleno", "Grupo Negócios Públicos (Vanlink)", "Plataforma integrada de SGI e CRM e dois apps Flutter na App Store e Google Play (responsáveis e condutores). Extração documental com LLM: de 8 minutos para 10 segundos por documento."],
        ["Java & PHP Developer", "Meisters Solutions", "APIs REST com Java (Spring Boot) e PHP (Laravel); liderança técnica em Python e ML para pipelines ETL/ELT no setor farmacêutico."]
      ],
      early: "Início de carreira: Suporte N1 na Prefeitura de Curitiba (ICI) · Consultoria Oracle Cloud (TRI CS) · Suporte técnico (Positivo)",
      proj: [
        ["Terra-fy", "Laudo de desmatamento manual, caro e lento", "cruzo o CAR com nove bases federais em PostGIS e emito certificado assinado (ICP-Brasil A1) em minutos."],
        ["Licitaqui", "Horas lendo editais impossíveis de ganhar", "agente com RAG filtra pelo que a empresa cumpre e cita o trecho literal de cada risco."],
        ["PaymentsHub", "Lote rejeitado, pagamento duplicado, aprovação sem rastro", "orquestrador em Go com aprovação RBAC, PIX/CNAB 240 idempotente e trilha imutável."],
        ["Lexis", "Provisionar processos sem mandar dado sigiloso a IA externa", "XGBoost com SHAP e LLMs via vLLM on-premise: nenhum token sai do perímetro."],
        ["OnMe", "Risco psicossocial (NR-01) que ninguém responde se uma IA de terceiro lê", "ML próprio com embeddings ONNX dentro do processo, sem chamada a IA externa."],
        ["Infraestrutura", "Oito negócios e ~20 processos exigem deploy e backup confiáveis", "AWS (EC2, S3, KMS, SES) e servidor dedicado, Caddy, Prometheus e PITR com restore em 38 min."]
      ],
      stackLabels: ["Linguagens", "Mobile", "Back/Front", "IA / ML", "Dados", "Cloud / SRE"],
      degree: "Bacharelado em Ciência da Computação",
      langs: [["Português", "Nativo"], ["Inglês", "C1"], ["Espanhol", "B2"]]
    },
    en: {
      lang: "en", title: "Tech Lead & Software Architect", loc: "Curitiba, PR — Brazil",
      summary: "I turn tangled business rules into systems that run in production — payments, compliance, legal, energy and health. I lead the team, design the architecture and own what ships: store apps, AI inside the client perimeter and infrastructure with a proven restore.",
      h: { exp: "Experience", proj: "Key projects", stack: "Stack", edu: "Education", lang: "Languages", contact: "Contact" },
      present: "Present",
      exp: [
        ["Tech Lead", "One Way", "I prioritize the backlog, set the architecture and own delivery in production. Led the estate's security remediation (VPN-only access, OIDC SSO) and disaster recovery with defined RPO/RTO and a proven backup restore."],
        ["Co-founder & Head of Technology", "Doublethree", "I lead the team and projects end to end, from the client conversation to production: public sector, legal, health, energy, payments and ESG. Store apps and in-house infrastructure with proven PITR (38 min measured RTO)."],
        ["Mid-level Developer", "Grupo Negócios Públicos (Vanlink)", "Integrated SGI and CRM platform plus two Flutter apps on the App Store and Google Play (guardians and drivers). LLM document extraction: from 8 minutes down to 10 seconds per document."],
        ["Java & PHP Developer", "Meisters Solutions", "REST APIs with Java (Spring Boot) and PHP (Laravel); technical lead on Python and ML for ETL/ELT pipelines in pharma."]
      ],
      early: "Early career: L1 Support at Curitiba City Hall (ICI) · Oracle Cloud Consulting (TRI CS) · Technical Support (Positivo)",
      proj: [
        ["Terra-fy", "Deforestation reports are manual, costly and slow", "I cross the CAR against nine federal datasets in PostGIS and issue a signed certificate (ICP-Brasil A1) in minutes."],
        ["Licitaqui", "Hours spent reading tenders the company cannot win", "a RAG agent filters by what the company can meet and quotes the exact passage behind each risk."],
        ["PaymentsHub", "Rejected batches, duplicate payments, approvals with no trail", "Go orchestrator with RBAC approval, idempotent PIX/CNAB 240 and an immutable audit trail."],
        ["Lexis", "Provisioning lawsuits without sending privileged data to external AI", "XGBoost with SHAP and on-premise vLLM LLMs: no token leaves the client perimeter."],
        ["OnMe", "Psychosocial risk (NR-01) that nobody answers if a third-party AI reads it", "in-house ML with ONNX embeddings inside the process, no external AI call."],
        ["Infrastructure", "Eight businesses and ~20 processes need reliable deploy and backup", "AWS (EC2, S3, KMS, SES) and a dedicated server, Caddy, Prometheus and PITR restored in 38 min."]
      ],
      stackLabels: ["Languages", "Mobile", "Back/Front", "AI / ML", "Data", "Cloud / SRE"],
      degree: "B.Sc. in Computer Science",
      langs: [["Portuguese", "Native"], ["English", "C1"], ["Spanish", "B2"]]
    },
    es: {
      lang: "es", title: "Tech Lead y Arquitecto de Software", loc: "Curitiba, PR — Brasil",
      summary: "Convierto reglas de negocio enredadas en sistemas que corren en producción: pagos, compliance, jurídico, energía y salud. Lidero el equipo, diseño la arquitectura y respondo por lo que sale al aire: apps en las tiendas, IA dentro del perímetro del cliente e infraestructura con restore probado.",
      h: { exp: "Experiencia", proj: "Proyectos clave", stack: "Stack", edu: "Formación", lang: "Idiomas", contact: "Contacto" },
      present: "Presente",
      exp: [
        ["Tech Lead", "One Way", "Priorizo el backlog, defino la arquitectura y respondo por la entrega en producción. Conduje la remediación de seguridad del parque (acceso solo por VPN, SSO con OIDC) y el disaster recovery con RPO/RTO definidos y restore de backup probado."],
        ["Cofundador y Líder de Tecnología", "Doublethree", "Lidero el equipo y los proyectos de punta a punta, desde la conversación con el cliente hasta producción: sector público, jurídico, salud, energía, pagos y ESG. Apps en las tiendas e infraestructura propia con PITR probado (RTO medido de 38 min)."],
        ["Desarrollador Pleno", "Grupo Negócios Públicos (Vanlink)", "Plataforma integrada de SGI y CRM y dos apps Flutter en App Store y Google Play (responsables y conductores). Extracción documental con LLM: de 8 minutos a 10 segundos por documento."],
        ["Java & PHP Developer", "Meisters Solutions", "APIs REST con Java (Spring Boot) y PHP (Laravel); liderazgo técnico en Python y ML para pipelines ETL/ELT en el sector farmacéutico."]
      ],
      early: "Inicio de carrera: Soporte N1 en la Prefeitura de Curitiba (ICI) · Consultoría Oracle Cloud (TRI CS) · Soporte técnico (Positivo)",
      proj: [
        ["Terra-fy", "El informe de deforestación es manual, caro y lento", "cruzo el CAR con nueve bases federales en PostGIS y emito un certificado firmado (ICP-Brasil A1) en minutos."],
        ["Licitaqui", "Horas leyendo licitaciones imposibles de ganar", "un agente con RAG filtra lo que la empresa cumple y cita el pasaje literal de cada riesgo."],
        ["PaymentsHub", "Lote rechazado, pago duplicado, aprobación sin rastro", "orquestador en Go con aprobación RBAC, PIX/CNAB 240 idempotente y trazabilidad inmutable."],
        ["Lexis", "Provisionar procesos sin enviar datos sigilosos a una IA externa", "XGBoost con SHAP y LLMs con vLLM on-premise: ningún token sale del perímetro."],
        ["OnMe", "Riesgo psicosocial (NR-01) que nadie responde si una IA de terceros lo lee", "ML propio con embeddings ONNX dentro del proceso, sin llamadas a IA externa."],
        ["Infraestructura", "Ocho negocios y ~20 procesos exigen deploy y backup confiables", "AWS (EC2, S3, KMS, SES) y servidor dedicado, Caddy, Prometheus y PITR restaurado en 38 min."]
      ],
      stackLabels: ["Lenguajes", "Mobile", "Back/Front", "IA / ML", "Datos", "Cloud / SRE"],
      degree: "Licenciatura en Ciencias de la Computación",
      langs: [["Portugués", "Nativo"], ["Inglés", "C1"], ["Español", "B2"]]
    },
    fr: {
      lang: "fr", title: "Tech Lead & Architecte logiciel", loc: "Curitiba, PR — Brésil",
      summary: "Je transforme des règles métier complexes en systèmes qui tournent en production : paiements, conformité, juridique, énergie et santé. Je dirige l'équipe, conçois l'architecture et réponds de ce qui est mis en ligne : apps sur les stores, IA dans le périmètre du client et infrastructure à restauration prouvée.",
      h: { exp: "Expérience", proj: "Projets clés", stack: "Stack", edu: "Formation", lang: "Langues", contact: "Contact" },
      present: "Présent",
      exp: [
        ["Tech Lead", "One Way", "Je priorise le backlog, définis l'architecture et réponds de la livraison en production. J'ai mené la remédiation de sécurité du parc (accès VPN uniquement, SSO OIDC) et le plan de reprise d'activité avec RPO/RTO définis et restauration de sauvegarde prouvée."],
        ["Cofondateur & Responsable technologie", "Doublethree", "Je dirige l'équipe et les projets de bout en bout, de l'échange avec le client à la production : secteur public, juridique, santé, énergie, paiements et ESG. Apps sur les stores et infrastructure interne avec PITR prouvé (RTO mesuré de 38 min)."],
        ["Développeur confirmé", "Grupo Negócios Públicos (Vanlink)", "Plateforme intégrée SGI et CRM et deux apps Flutter sur l'App Store et Google Play (parents et conducteurs). Extraction documentaire par LLM : de 8 minutes à 10 secondes par document."],
        ["Java & PHP Developer", "Meisters Solutions", "API REST en Java (Spring Boot) et PHP (Laravel) ; direction technique Python et ML pour des pipelines ETL/ELT dans le secteur pharmaceutique."]
      ],
      early: "Début de carrière : support N1 à la mairie de Curitiba (ICI) · conseil Oracle Cloud (TRI CS) · support technique (Positivo)",
      proj: [
        ["Terra-fy", "Le rapport de déforestation est manuel, coûteux et lent", "je croise le CAR avec neuf bases fédérales dans PostGIS et émets un certificat signé (ICP-Brasil A1) en quelques minutes."],
        ["Licitaqui", "Des heures à lire des appels d'offres impossibles à gagner", "un agent RAG filtre selon ce que l'entreprise peut remplir et cite le passage exact de chaque risque."],
        ["PaymentsHub", "Lot rejeté, paiement en double, validation sans trace", "orchestrateur Go avec validation RBAC, PIX/CNAB 240 idempotent et piste d'audit immuable."],
        ["Lexis", "Provisionner les litiges sans envoyer de données sensibles à une IA externe", "XGBoost avec SHAP et LLM vLLM on-premise : aucun token ne quitte le périmètre."],
        ["OnMe", "Risque psychosocial (NR-01) auquel personne ne répond si une IA tierce lit", "ML interne avec embeddings ONNX dans le process, sans appel à une IA externe."],
        ["Infrastructure", "Huit activités et ~20 processus exigent déploiement et sauvegarde fiables", "AWS (EC2, S3, KMS, SES) et serveur dédié, Caddy, Prometheus et PITR restauré en 38 min."]
      ],
      stackLabels: ["Langages", "Mobile", "Back/Front", "IA / ML", "Données", "Cloud / SRE"],
      degree: "Licence en informatique",
      langs: [["Portugais", "Natif"], ["Anglais", "C1"], ["Espagnol", "B2"]]
    },
    de: {
      lang: "de", title: "Tech Lead & Softwarearchitekt", loc: "Curitiba, PR — Brasilien",
      summary: "Ich mache aus verzwickten Geschäftsregeln Systeme, die in Produktion laufen: Zahlungen, Compliance, Recht, Energie und Gesundheit. Ich führe das Team, entwerfe die Architektur und verantworte, was live geht: Store-Apps, KI im Perimeter des Kunden und Infrastruktur mit nachgewiesenem Restore.",
      h: { exp: "Erfahrung", proj: "Schlüsselprojekte", stack: "Stack", edu: "Ausbildung", lang: "Sprachen", contact: "Kontakt" },
      present: "heute",
      exp: [
        ["Tech Lead", "One Way", "Ich priorisiere das Backlog, lege die Architektur fest und verantworte die Lieferung in Produktion. Ich habe die Sicherheitssanierung der Landschaft (Zugang nur per VPN, OIDC-SSO) und das Disaster Recovery mit definierten RPO/RTO und nachgewiesenem Backup-Restore geleitet."],
        ["Mitgründer & Technologieleiter", "Doublethree", "Ich leite Team und Projekte durchgängig, vom Kundengespräch bis zur Produktion: öffentlicher Sektor, Recht, Gesundheit, Energie, Zahlungen und ESG. Store-Apps und eigene Infrastruktur mit nachgewiesenem PITR (gemessene RTO 38 Min.)."],
        ["Entwickler (Mid-Level)", "Grupo Negócios Públicos (Vanlink)", "Integrierte SGI- und CRM-Plattform und zwei Flutter-Apps im App Store und bei Google Play (Eltern und Fahrer). Dokumentenextraktion per LLM: von 8 Minuten auf 10 Sekunden pro Dokument."],
        ["Java & PHP Developer", "Meisters Solutions", "REST-APIs mit Java (Spring Boot) und PHP (Laravel); technische Leitung bei Python und ML für ETL/ELT-Pipelines im Pharmabereich."]
      ],
      early: "Berufseinstieg: First-Level-Support bei der Stadt Curitiba (ICI) · Oracle-Cloud-Beratung (TRI CS) · Technischer Support (Positivo)",
      proj: [
        ["Terra-fy", "Entwaldungsnachweise sind manuell, teuer und langsam", "ich verschneide das CAR mit neun Bundesdatenbanken in PostGIS und stelle in Minuten ein signiertes Zertifikat (ICP-Brasil A1) aus."],
        ["Licitaqui", "Stunden für Ausschreibungen, die nicht zu gewinnen sind", "ein RAG-Agent filtert nach dem, was die Firma erfüllt, und zitiert die Textstelle zu jedem Risiko."],
        ["PaymentsHub", "Abgelehnte Batches, doppelte Zahlungen, Freigaben ohne Spur", "Go-Orchestrator mit RBAC-Freigabe, idempotentem PIX/CNAB 240 und unveränderlichem Audit-Trail."],
        ["Lexis", "Rückstellungen für Verfahren, ohne vertrauliche Daten an externe KI zu senden", "XGBoost mit SHAP und On-Premise-LLMs per vLLM: kein Token verlässt den Perimeter."],
        ["OnMe", "Psychosoziales Risiko (NR-01), das niemand beantwortet, wenn Fremd-KI mitliest", "eigenes ML mit ONNX-Embeddings im Prozess, ohne Aufruf externer KI."],
        ["Infrastruktur", "Acht Geschäfte und ~20 Prozesse brauchen verlässliches Deploy und Backup", "AWS (EC2, S3, KMS, SES) und dedizierter Server, Caddy, Prometheus und PITR-Restore in 38 Min."]
      ],
      stackLabels: ["Sprachen", "Mobile", "Back/Front", "KI / ML", "Daten", "Cloud / SRE"],
      degree: "Bachelor in Informatik",
      langs: [["Portugiesisch", "Muttersprache"], ["Englisch", "C1"], ["Spanisch", "B2"]]
    },
    it: {
      lang: "it", title: "Tech Lead & Architetto software", loc: "Curitiba, PR — Brasile",
      summary: "Trasformo regole di business intricate in sistemi che girano in produzione: pagamenti, compliance, legale, energia e sanità. Guido il team, progetto l'architettura e rispondo di ciò che va online: app sugli store, IA dentro il perimetro del cliente e infrastruttura con restore provato.",
      h: { exp: "Esperienza", proj: "Progetti chiave", stack: "Stack", edu: "Formazione", lang: "Lingue", contact: "Contatti" },
      present: "Presente",
      exp: [
        ["Tech Lead", "One Way", "Do priorità al backlog, definisco l'architettura e rispondo della consegna in produzione. Ho condotto la remediation di sicurezza del parco (accesso solo via VPN, SSO OIDC) e il disaster recovery con RPO/RTO definiti e restore del backup provato."],
        ["Cofondatore & Responsabile tecnologia", "Doublethree", "Guido team e progetti end to end, dal confronto con il cliente alla produzione: settore pubblico, legale, sanità, energia, pagamenti ed ESG. App sugli store e infrastruttura propria con PITR provato (RTO misurato di 38 min)."],
        ["Sviluppatore (livello medio)", "Grupo Negócios Públicos (Vanlink)", "Piattaforma integrata SGI e CRM e due app Flutter su App Store e Google Play (genitori e autisti). Estrazione documentale con LLM: da 8 minuti a 10 secondi per documento."],
        ["Java & PHP Developer", "Meisters Solutions", "API REST con Java (Spring Boot) e PHP (Laravel); guida tecnica su Python e ML per pipeline ETL/ELT nel settore farmaceutico."]
      ],
      early: "Inizio carriera: supporto N1 al Comune di Curitiba (ICI) · consulenza Oracle Cloud (TRI CS) · supporto tecnico (Positivo)",
      proj: [
        ["Terra-fy", "La perizia sulla deforestazione è manuale, costosa e lenta", "incrocio il CAR con nove basi federali in PostGIS ed emetto in minuti un certificato firmato (ICP-Brasil A1)."],
        ["Licitaqui", "Ore a leggere bandi impossibili da vincere", "un agente RAG filtra ciò che l'azienda può soddisfare e cita il passo esatto di ogni rischio."],
        ["PaymentsHub", "Lotto respinto, pagamento doppio, approvazione senza traccia", "orchestratore Go con approvazione RBAC, PIX/CNAB 240 idempotente e audit trail immutabile."],
        ["Lexis", "Accantonare per le cause senza inviare dati riservati a IA esterne", "XGBoost con SHAP e LLM on-premise via vLLM: nessun token esce dal perimetro."],
        ["OnMe", "Rischio psicosociale (NR-01) a cui nessuno risponde se lo legge una IA di terzi", "ML interno con embedding ONNX nel processo, senza chiamate a IA esterne."],
        ["Infrastruttura", "Otto attività e ~20 processi richiedono deploy e backup affidabili", "AWS (EC2, S3, KMS, SES) e server dedicato, Caddy, Prometheus e PITR ripristinato in 38 min."]
      ],
      stackLabels: ["Linguaggi", "Mobile", "Back/Front", "IA / ML", "Dati", "Cloud / SRE"],
      degree: "Laurea in Informatica",
      langs: [["Portoghese", "Madrelingua"], ["Inglese", "C1"], ["Spagnolo", "B2"]]
    },
    ja: {
      lang: "ja", title: "テックリード / ソフトウェアアーキテクト", loc: "ブラジル、クリチバ（PR）",
      summary: "複雑な業務ルールを、本番で動くシステムに変えます。決済、コンプライアンス、法務、エネルギー、医療が領域です。チームを率い、アーキテクチャを設計し、リリースしたものに責任を持ちます。ストアのアプリ、顧客の境界内で動くAI、復元を実証済みのインフラを手がけています。",
      h: { exp: "職務経歴", proj: "主なプロジェクト", stack: "スタック", edu: "学歴", lang: "言語", contact: "連絡先" },
      present: "現在",
      exp: [
        ["テックリード", "One Way", "バックログの優先順位付け、アーキテクチャ設計、本番デリバリーに責任を持つ。環境全体のセキュリティ是正（VPN限定アクセス、OIDCによるSSO）と、RPO/RTOを定めバックアップ復元を実証した災害復旧を主導。"],
        ["共同創業者 / 技術責任者", "Doublethree", "顧客との対話から本番まで、チームとプロジェクトを一気通貫で率いる。公共、法務、医療、エネルギー、決済、ESGが対象。ストアのアプリと、PITRを実証した自社インフラ（RTO実測38分）。"],
        ["ミッドレベル開発者", "Grupo Negócios Públicos (Vanlink)", "SGI/CRM統合プラットフォームと、App StoreおよびGoogle Playの2つのFlutterアプリ（保護者向け・運転手向け）。LLMによる文書抽出を1文書あたり8分から10秒に短縮。"],
        ["Java & PHP 開発者", "Meisters Solutions", "Java（Spring Boot）とPHP（Laravel）によるREST API。製薬分野のETL/ELTパイプラインでPythonとMLの技術リード。"]
      ],
      early: "キャリア初期：クリチバ市役所 N1サポート（ICI）· Oracle Cloudコンサルティング（TRI CS）· テクニカルサポート（Positivo）",
      proj: [
        ["Terra-fy", "森林破壊の報告書が手作業で高コスト・低速", "CARを連邦9データベースとPostGISで突き合わせ、署名付き証明書（ICP-Brasil A1）を数分で発行。"],
        ["Licitaqui", "勝てない入札公告の確認に何時間も費やす", "RAGエージェントが自社の充足可能な案件に絞り、各リスクの根拠条文を引用。"],
        ["PaymentsHub", "バッチ差し戻し、二重支払い、承認の記録欠如", "Go製オーケストレーター。RBAC承認、冪等なPIX/CNAB 240、改ざん不能な監査証跡。"],
        ["Lexis", "機密データを外部AIに送らず訴訟引当を算定したい", "XGBoostとSHAP、vLLMのオンプレミスLLM。トークンは境界の外に出ない。"],
        ["OnMe", "第三者のAIが読むなら誰も答えない心理社会リスク（NR-01）", "ONNX埋め込みをプロセス内で実行する自社ML。外部AI呼び出しなし。"],
        ["インフラ", "8事業・約20プロセスに信頼できるデプロイとバックアップが必要", "AWS（EC2、S3、KMS、SES）と専用サーバー、Caddy、Prometheus。PITRを38分で復元。"]
      ],
      stackLabels: ["言語", "モバイル", "バック/フロント", "AI / ML", "データ", "クラウド / SRE"],
      degree: "コンピュータサイエンス学士",
      langs: [["ポルトガル語", "母語"], ["英語", "C1"], ["スペイン語", "B2"]]
    },
    zh: {
      lang: "zh-CN", title: "技术负责人 & 软件架构师", loc: "巴西 库里蒂巴（PR）",
      summary: "我把复杂的业务规则变成在生产环境稳定运行的系统，覆盖支付、合规、法务、能源与医疗。我带领团队、设计架构，并对上线的一切负责：应用商店中的 App、在客户边界内运行的 AI，以及经过实际恢复验证的基础设施。",
      h: { exp: "工作经历", proj: "重点项目", stack: "技术栈", edu: "教育背景", lang: "语言", contact: "联系方式" },
      present: "至今",
      exp: [
        ["技术负责人", "One Way", "负责排定待办优先级、确定架构，并对生产交付负责。主导整体环境的安全整改（仅限 VPN 访问、OIDC 单点登录），以及设定 RPO/RTO 并验证备份恢复的灾难恢复方案。"],
        ["联合创始人 & 技术负责人", "Doublethree", "从客户沟通到上线，端到端带领团队与项目，涉及公共部门、法务、医疗、能源、支付与 ESG。应用商店 App，以及已验证 PITR 的自建基础设施（实测 RTO 38 分钟）。"],
        ["中级开发工程师", "Grupo Negócios Públicos (Vanlink)", "SGI 与 CRM 集成平台，以及在 App Store 和 Google Play 上架的两款 Flutter 应用（家长端与司机端）。基于 LLM 的文档提取，单份文档从 8 分钟降至 10 秒。"],
        ["Java & PHP 开发工程师", "Meisters Solutions", "使用 Java（Spring Boot）和 PHP（Laravel）开发 REST API；在制药行业 ETL/ELT 管道中担任 Python 与机器学习技术负责人。"]
      ],
      early: "职业早期：库里蒂巴市政府一线支持（ICI）· Oracle Cloud 咨询（TRI CS）· 技术支持（Positivo）",
      proj: [
        ["Terra-fy", "毁林报告靠人工，昂贵且缓慢", "用 PostGIS 将 CAR 与九个联邦数据库交叉比对，几分钟内签发带签名的证书（ICP-Brasil A1）。"],
        ["Licitaqui", "花数小时阅读根本赢不了的招标", "RAG 智能体按企业可满足的条件筛选，并引用支撑每项风险的原文。"],
        ["PaymentsHub", "批次被拒、重复付款、审批无记录", "Go 编排器：RBAC 审批、幂等的 PIX/CNAB 240、不可篡改的审计轨迹。"],
        ["Lexis", "为诉讼计提准备金，又不能把机密数据交给外部 AI", "XGBoost 加 SHAP，以及 vLLM 本地部署的 LLM：任何 token 都不离开客户边界。"],
        ["OnMe", "若由第三方 AI 读取，没人会如实回答心理社会风险（NR-01）", "自研 ML，ONNX 嵌入在进程内运行，不调用外部 AI。"],
        ["基础设施", "八项业务、约 20 个进程需要可靠的部署与备份", "AWS（EC2、S3、KMS、SES）与专用服务器、Caddy、Prometheus；PITR 38 分钟恢复。"]
      ],
      stackLabels: ["语言", "移动端", "前后端", "AI / ML", "数据", "云 / SRE"],
      degree: "计算机科学学士",
      langs: [["葡萄牙语", "母语"], ["英语", "C1"], ["西班牙语", "B2"]]
    }
  };
  g.CV_COMMON = common;
  g.CV_I18N = L;
})(window);
