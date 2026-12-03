// Textos do CV por idioma (?lang=xx). Formato ATS: 1 coluna, experiência por vaga.
// Fatos: só o que está no site (index.html / assets/js/i18n.js) e nos CVs aprovados pelo Samuel.
// exp[i] = [cargo, empresa, [bullets]] — a ordem casa com common.periods.
window.CV = {
  common: {
    name: 'Samuel Giuseppe Mauli',
    contact: {
      email: 'samuel.mauli@gmail.com',
      phone: '+55 47 99277-0701',
      linkedin: 'linkedin.com/in/samuelmauli',
      github: 'github.com/SamuelMauli',
      site: 'samuelmauli.github.io/portifolio',
    },
    periods: ['2026 – {now}', '2024 – {now}', '2025 – {now}', '2024 – 2025'],
  },

  pt: {
    lang: 'pt-BR',
    title: 'Tech Lead · Engenheiro Full-Stack & IA',
    loc: 'Curitiba, PR, Brasil',
    present: 'Atual',
    h: { profile: 'Perfil', exp: 'Experiência', skills: 'Competências técnicas', edu: 'Formação', lang: 'Idiomas' },
    summary: 'Engenheiro full-stack e Tech Lead com mais de 3 anos colocando software em produção para pagamentos, jurídico, setor público, energia e logística. Construo de ponta a ponta — React/Next.js e Flutter, back-ends em Go, Python, Node.js e Java, integrações com ERPs, bancos e governo — e IA generativa (agentes, RAG, LLMs on-premise). Lidero o time e respondo pelo que vai ao ar.',
    exp: [
      ['Tech Lead', 'One Way', [
        'Priorizo o backlog, defino a arquitetura e respondo pela entrega do time em produção.',
        'Conduzi a remediação de segurança (acesso só por VPN, SSO via OIDC) e o disaster recovery com RPO/RTO definidos e restore testado.',
      ]],
      ['Engenheiro Full-Stack & IA · Tech Lead', 'Doublethree', [
        'Agentes de IA e RAG para setor público e jurídico: análise de editais, busca híbrida (BM25 + embeddings) em pgvector e LLMs na infraestrutura do cliente (vLLM, Ollama).',
        'Modelos explicáveis de risco jurídico (XGBoost, SHAP) com limite de confiança, revisão humana e snapshots verificáveis por hash, on-premise.',
        'Orquestração de pagamentos em Go com aprovação RBAC, PIX/CNAB 240 idempotente e auditoria; conciliação com Airflow em Kubernetes.',
        'Certificação ambiental geoespacial: geometria de imóveis rurais × bases federais, com certificado assinado (PostGIS, FastAPI).',
        'Tech Lead: arquitetura e roadmap com clientes, code review, CI/CD, observabilidade (Prometheus, Grafana, Loki) e DR com RTO medido de 38 min.',
      ]],
      ['Desenvolvedor de Software Pleno', 'Grupo Negócios Públicos (Vanlink)', [
        'Microsserviços em Go, Python e Node.js da plataforma SGI/CRM/ERP — pagamentos, cobrança e fluxos financeiros, com integrações resistentes a quedas de rede.',
        'Reestruturei a extração de documentos com LLM (modelo, chunking, validação): de 8 minutos para 10 segundos por documento.',
        'Dois apps Flutter (responsáveis e condutores) nas lojas, com rastreamento ao vivo, geocodificação, chat, push e consentimento LGPD.',
      ]],
      ['Desenvolvedor Java & PHP', 'Meisters Solutions', [
        'APIs REST (Spring Boot, Laravel) e ETL/ELT em Python para a indústria farmacêutica; gestão da qualidade com IA generativa e agente com criptografia ponta a ponta na AWS.',
      ]],
    ],
    early: ['Início de carreira (2022 – 2023)', 'suporte N1 na Prefeitura de Curitiba (ICI), consultoria Oracle Cloud (TRI CS) e suporte técnico (Positivo).'],
    skills: [
      ['Back-end', 'Go · Python/FastAPI · Node.js/NestJS · Java/Spring Boot · PHP/Laravel · REST · gRPC · SOAP'],
      ['Front e mobile', 'React · Next.js · TypeScript · Flutter · React Native'],
      ['IA e ML', 'LLMs · agentes · RAG · MCP · embeddings · busca híbrida · vLLM · Ollama · XGBoost · SHAP'],
      ['Dados', 'PostgreSQL · PostGIS · pgvector · MySQL · Redis · Airflow · ETL/ELT'],
      ['Cloud/DevOps', 'AWS · Docker · Kubernetes · Terraform · GitHub Actions · Prometheus · Grafana · OIDC'],
    ],
    edu: ['Bacharelado em Ciência da Computação', 'Universidade Positivo · 2022 – 2026'],
    langs: 'Português (nativo) · Inglês (C1) · Espanhol (B2)',
  },

  en: {
    lang: 'en',
    title: 'Tech Lead · Full-Stack & AI Engineer',
    loc: 'Curitiba, PR, Brazil',
    present: 'Present',
    h: { profile: 'Profile', exp: 'Experience', skills: 'Technical skills', edu: 'Education', lang: 'Languages' },
    summary: 'Full-stack engineer and Tech Lead with 3+ years shipping production software for payments, legal, public sector, energy and logistics. I build end to end — React/Next.js and Flutter, Go, Python, Node.js and Java back ends, integrations with ERPs, banks and government — and GenAI (agents, RAG, on-prem LLMs). I lead the team and own what goes to production.',
    exp: [
      ['Tech Lead', 'One Way', [
        'Own backlog prioritization, architecture decisions and the team’s delivery to production.',
        'Led the security remediation (VPN-only access, SSO via OIDC) and disaster recovery with defined RPO/RTO and tested restores.',
      ]],
      ['Full-Stack & AI Engineer · Tech Lead', 'Doublethree', [
        'AI agents and RAG for public-sector and legal clients: tender analysis, hybrid search (BM25 + embeddings) on pgvector, LLMs inside the client’s infrastructure (vLLM, Ollama).',
        'Explainable legal-risk models (XGBoost, SHAP) with confidence thresholds, human-in-the-loop and hash-verifiable snapshots, on-prem.',
        'Payment orchestration in Go with RBAC approvals, idempotent PIX/CNAB 240 and audit trail; reconciliation with Airflow on Kubernetes.',
        'Geospatial compliance: rural property geometries × federal environmental datasets, issuing signed certificates (PostGIS, FastAPI).',
        'Tech Lead: architecture and roadmap with clients, code review, CI/CD, observability (Prometheus, Grafana, Loki) and DR with a measured 38-min RTO.',
      ]],
      ['Mid-level Software Developer', 'Grupo Negócios Públicos (Vanlink)', [
        'Go, Python and Node.js microservices behind the SGI/CRM/ERP platform — payments, billing and financial flows, with integrations resilient to network outages.',
        'Rebuilt LLM document extraction (model choice, chunking, field validation): from 8 minutes to 10 seconds per document.',
        'Shipped two Flutter apps (parents and drivers) to both stores with live tracking, geocoding, chat, push and LGPD consent.',
      ]],
      ['Java & PHP Developer', 'Meisters Solutions', [
        'REST APIs (Spring Boot, Laravel) and Python ETL/ELT for pharma clients; GenAI quality management and an end-to-end-encrypted AI agent on AWS.',
      ]],
    ],
    early: ['Early career (2022 – 2023)', 'IT support at Curitiba City Hall (ICI), Oracle Cloud consulting (TRI CS) and technical support (Positivo).'],
    skills: [
      ['Back end', 'Go · Python/FastAPI · Node.js/NestJS · Java/Spring Boot · PHP/Laravel · REST · gRPC · SOAP'],
      ['Front end & mobile', 'React · Next.js · TypeScript · Flutter · React Native'],
      ['AI & ML', 'LLMs · agents · RAG · MCP · embeddings · hybrid search · vLLM · Ollama · XGBoost · SHAP'],
      ['Data', 'PostgreSQL · PostGIS · pgvector · MySQL · Redis · Airflow · ETL/ELT'],
      ['Cloud/DevOps', 'AWS · Docker · Kubernetes · Terraform · GitHub Actions · Prometheus · Grafana · OIDC'],
    ],
    edu: ['B.Sc. in Computer Science', 'Universidade Positivo · 2022 – 2026'],
    langs: 'Portuguese (native) · English (C1) · Spanish (B2)',
  },

  es: {
    lang: 'es',
    title: 'Tech Lead · Ingeniero Full-Stack/IA',
    loc: 'Curitiba, PR, Brasil',
    present: 'Actual',
    h: { profile: 'Perfil', exp: 'Experiencia', skills: 'Competencias', edu: 'Formación', lang: 'Idiomas' },
    summary: 'Ingeniero full-stack y Tech Lead con más de 3 años llevando software a producción en pagos, jurídico, sector público, energía y logística. Construyo de punta a punta: React/Next.js y Flutter, back ends en Go, Python, Node.js y Java, integraciones con ERPs, bancos y gobierno, e IA generativa (agentes, RAG, LLMs on-premise). Lidero el equipo y respondo por lo que sale a producción.',
    exp: [
      ['Tech Lead', 'One Way', [
        'Priorizo el backlog, defino la arquitectura y respondo por la entrega a producción.',
        'Lideré la remediación de seguridad (solo VPN, SSO vía OIDC) y el disaster recovery con RPO/RTO definidos y restore probado.',
      ]],
      ['Ingeniero Full-Stack/IA · Tech Lead', 'Doublethree', [
        'Agentes IA y RAG para sector público y jurídico: análisis de licitaciones, búsqueda híbrida (BM25 + embeddings) en pgvector, LLMs en infra del cliente (vLLM, Ollama).',
        'Modelos explicables de riesgo jurídico (XGBoost, SHAP), con umbral de confianza, revisión humana y snapshots con hash, on-premise.',
        'Orquestación de pagos en Go: aprobación RBAC, PIX/CNAB 240 idempotente y auditoría; conciliación con Airflow en Kubernetes.',
        'Certificación ambiental geoespacial: geometrías de inmuebles rurales × bases federales, con certificado firmado (PostGIS, FastAPI).',
        'Tech Lead: arquitectura y roadmap con clientes, code review, CI/CD, observabilidad (Prometheus, Grafana, Loki) y DR con RTO medido de 38 min.',
      ]],
      ['Desarrollador Software Pleno', 'Grupo Negócios Públicos (Vanlink)', [
        'Microservicios Go, Python y Node.js de la plataforma SGI/CRM/ERP: pagos, cobranza y flujos financieros, integraciones resilientes a caídas de red.',
        'Reestructuré extracción de documentos con LLM (modelo, chunking, validación): de 8 minutos a 10 segundos por documento.',
        'Dos apps Flutter (responsables y conductores) en tiendas: rastreo en vivo, geocodificación, chat, push y consentimiento LGPD.',
      ]],
      ['Desarrollador Java y PHP', 'Meisters Solutions', [
        'APIs REST (Spring Boot, Laravel) y ETL/ELT en Python para farma; calidad con IA generativa y agente cifrado E2E en AWS.',
      ]],
    ],
    early: ['Inicio (2022 – 2023)', 'soporte N1 en la Alcaldía de Curitiba (ICI), consultoría Oracle Cloud (TRI CS) y soporte técnico (Positivo).'],
    skills: [
      ['Back end', 'Go · Python/FastAPI · Node.js/NestJS · Java/Spring Boot · PHP/Laravel · REST · gRPC · SOAP'],
      ['Front end y móvil', 'React · Next.js · TypeScript · Flutter · React Native'],
      ['IA y ML', 'LLMs · agentes · RAG · MCP · embeddings · búsq. híbrida · vLLM · Ollama · XGBoost · SHAP'],
      ['Datos', 'PostgreSQL · PostGIS · pgvector · MySQL · Redis · Airflow · ETL/ELT'],
      ['Cloud/DevOps', 'AWS · Docker · Kubernetes · Terraform · GitHub Actions · Prometheus · Grafana · OIDC'],
    ],
    edu: ['Grado en Computación', 'Universidade Positivo · 2022 – 2026'],
    langs: 'Portugués (nativo) · Inglés (C1) · Español (B2)',
  },

  fr: {
    lang: 'fr',
    title: 'Tech Lead · Ingénieur Full-Stack/IA',
    loc: 'Curitiba, PR, Brésil',
    present: 'Présent',
    h: { profile: 'Profil', exp: 'Expérience', skills: 'Compétences', edu: 'Formation', lang: 'Langues' },
    summary: 'Ingénieur full-stack et Tech Lead, plus de 3 ans de logiciels en production (paiements, juridique, secteur public, énergie, logistique). De bout en bout : React/Next.js, Flutter, back ends Go, Python, Node.js, Java, intégrations ERP, banques et administration, IA générative (agents, RAG, LLM on-premise). Je dirige l’équipe et réponds de la production.',
    exp: [
      ['Tech Lead', 'One Way', [
        'Priorisation du backlog, architecture et livraison en production de l’équipe.',
        'Remédiation sécurité (accès VPN seul, SSO OIDC) et reprise après sinistre : RPO/RTO définis, restaurations testées.',
      ]],
      ['Ingénieur Full-Stack/IA · Tech Lead', 'Doublethree', [
        'Agents IA et RAG (public et juridique) : analyse d’appels d’offres, recherche hybride BM25 + embeddings sur pgvector, LLM chez le client (vLLM, Ollama).',
        'Modèles explicables de risque juridique (XGBoost, SHAP), seuil de confiance, revue humaine, snapshots hachés, on-premise.',
        'Orchestration des paiements en Go : approbations RBAC, PIX/CNAB 240 idempotent, audit ; réconciliation Airflow sur Kubernetes.',
        'Conformité géospatiale : géométries de propriétés rurales × bases fédérales, certificats signés (PostGIS, FastAPI).',
        'Tech Lead : architecture et roadmap clients, revue de code, CI/CD, observabilité (Prometheus, Grafana, Loki), PRA, RTO mesuré 38 min.',
      ]],
      ['Développeur Confirmé', 'Grupo Negócios Públicos (Vanlink)', [
        'Microservices Go, Python et Node.js de la plateforme SGI/CRM/ERP : paiements, facturation, flux financiers, intégrations résilientes aux coupures.',
        'Refonte extraction documentaire LLM (modèle, chunking, validation) : de 8 minutes à 10 secondes par document.',
        'Deux apps Flutter (responsables et chauffeurs) sur les stores : suivi en direct, géocodage, chat, push, consentement LGPD.',
      ]],
      ['Développeur Java & PHP', 'Meisters Solutions', [
        'APIs REST (Spring Boot, Laravel), ETL/ELT Python pour la pharma ; qualité par IA générative, agent chiffré E2E sur AWS.',
      ]],
    ],
    early: ['Débuts (2022 – 2023)', 'support N1 mairie de Curitiba (ICI), conseil Oracle Cloud (TRI CS), support technique (Positivo).'],
    skills: [
      ['Back end', 'Go · Python/FastAPI · Node.js/NestJS · Java/Spring Boot · PHP/Laravel · REST · gRPC · SOAP'],
      ['Front end & mobile', 'React · Next.js · TypeScript · Flutter · React Native'],
      ['IA & ML', 'LLMs · agents · RAG · MCP · embeddings · hybrid search · vLLM · Ollama · XGBoost · SHAP'],
      ['Données', 'PostgreSQL · PostGIS · pgvector · MySQL · Redis · Airflow · ETL/ELT'],
      ['Cloud/DevOps', 'AWS · Docker · Kubernetes · Terraform · GitHub Actions · Prometheus · Grafana · OIDC'],
    ],
    edu: ['Licence en informatique', 'Universidade Positivo · 2022 – 2026'],
    langs: 'Portugais (natif) · Anglais (C1) · Espagnol (B2)',
  },

  de: {
    lang: 'de',
    title: 'Tech Lead · Full-Stack/KI-Entwickler',
    loc: 'Curitiba, PR, Brasilien',
    present: 'heute',
    h: { profile: 'Profil', exp: 'Berufserfahrung', skills: 'Technische Kenntnisse', edu: 'Ausbildung', lang: 'Sprachen' },
    summary: 'Full-Stack-Ingenieur und Tech Lead, 3+ Jahre Software in Produktion (Zahlungen, Recht, öffentlicher Sektor, Energie, Logistik). End-to-End: React/Next.js, Flutter, Back Ends in Go, Python, Node.js, Java, Integrationen mit ERPs, Banken, Behörden, generative KI (Agenten, RAG, On-Prem-LLMs). Ich führe das Team und verantworte, was live geht.',
    exp: [
      ['Tech Lead', 'One Way', [
        'Backlog-Priorisierung, Architektur und Auslieferung des Teams in Produktion.',
        'Sicherheitsremediation (nur VPN, SSO via OIDC) und Disaster Recovery mit definiertem RPO/RTO und getesteten Restores.',
      ]],
      ['Full-Stack/KI-Ingenieur · Tech Lead', 'Doublethree', [
        'KI-Agenten und RAG für öffentlichen Sektor und Recht: Ausschreibungen, Hybridsuche (BM25 + Embeddings) auf pgvector, LLMs bei Kunden (vLLM, Ollama).',
        'Erklärbare Rechtsrisikomodelle (XGBoost, SHAP) mit Konfidenzschwelle, menschlicher Prüfung und hash-prüfbaren Snapshots, On-Prem.',
        'Zahlungsorchestrierung in Go mit RBAC-Freigaben, idempotentem PIX/CNAB 240 und Audit; Abgleich mit Airflow auf Kubernetes.',
        'Geospatial-Compliance: Geometrien ländlicher Grundstücke × Bundesdatensätze, signierte Zertifikate (PostGIS, FastAPI).',
        'Tech Lead: Architektur und Roadmap mit Kunden, Code Review, CI/CD, Observability (Prometheus, Grafana, Loki), DR mit gemessenem RTO von 38 Min.',
      ]],
      ['Software-Entwickler (Pleno)', 'Grupo Negócios Públicos (Vanlink)', [
        'Microservices in Go, Python und Node.js der SGI/CRM/ERP-Plattform: Zahlungen, Abrechnung, Finanzflüsse, Integrationen robust gegen Netzausfälle.',
        'LLM-Dokumentenextraktion neu aufgebaut (Modell, Chunking, Validierung): von 8 Minuten auf 10 Sekunden pro Dokument.',
        'Zwei Flutter-Apps (Eltern und Fahrer) in beiden Stores: Live-Tracking, Geocoding, Chat, Push, LGPD-Einwilligung.',
      ]],
      ['Java- & PHP-Entwickler', 'Meisters Solutions', [
        'REST-APIs (Spring Boot, Laravel), ETL/ELT in Python für Pharma; KI-Qualität, E2E-verschlüsselter Agent auf AWS.',
      ]],
    ],
    early: ['Einstieg (2022 – 2023)', 'IT-Support Stadt Curitiba (ICI), Oracle-Cloud-Beratung (TRI CS) und technischer Support (Positivo).'],
    skills: [
      ['Back End', 'Go · Python/FastAPI · Node.js/NestJS · Java/Spring Boot · PHP/Laravel · REST · gRPC · SOAP'],
      ['Front End & Mobile', 'React · Next.js · TypeScript · Flutter · React Native'],
      ['KI & ML', 'LLMs · Agents · RAG · MCP · Embeddings · Hybridsuche · vLLM · Ollama · XGBoost · SHAP'],
      ['Daten', 'PostgreSQL · PostGIS · pgvector · MySQL · Redis · Airflow · ETL/ELT'],
      ['Cloud/DevOps', 'AWS · Docker · Kubernetes · Terraform · GitHub Actions · Prometheus · Grafana · OIDC'],
    ],
    edu: ['Bachelor in Informatik', 'Universidade Positivo · 2022 – 2026'],
    langs: 'Portugiesisch (Muttersprache) · Englisch (C1) · Spanisch (B2)',
  },

  it: {
    lang: 'it',
    title: 'Tech Lead · Ingegnere Full-Stack/IA',
    loc: 'Curitiba, PR, Brasile',
    present: 'Presente',
    h: { profile: 'Profilo', exp: 'Esperienza', skills: 'Competenze', edu: 'Formazione', lang: 'Lingue' },
    summary: 'Ingegnere full-stack e Tech Lead, 3+ anni di software in produzione (pagamenti, legale, PA, energia, logistica). End to end: React/Next.js, Flutter, back end in Go, Python, Node.js, Java, integrazioni con ERP, banche, enti pubblici, IA generativa (agenti, RAG, LLM on-premise). Guido il team e rispondo di ciò che va in produzione.',
    exp: [
      ['Tech Lead', 'One Way', [
        'Priorità del backlog, decisioni architetturali e consegna in produzione del team.',
        'Remediation di sicurezza (solo VPN, SSO via OIDC) e disaster recovery con RPO/RTO definiti e restore testati.',
      ]],
      ['Ingegnere Full-Stack/IA · Tech Lead', 'Doublethree', [
        'Agenti IA e RAG per PA e legale: analisi di bandi, ricerca ibrida (BM25 + embeddings) su pgvector, LLM nell’infrastruttura del cliente (vLLM, Ollama).',
        'Modelli spiegabili di rischio legale (XGBoost, SHAP), soglia di confidenza, revisione umana, snapshot con hash, on-premise.',
        'Orchestrazione pagamenti in Go: approvazioni RBAC, PIX/CNAB 240 idempotente, audit; riconciliazione Airflow su Kubernetes.',
        'Certificazione geospaziale: geometrie di immobili rurali × banche dati federali, certificati firmati (PostGIS, FastAPI).',
        'Tech Lead: architettura e roadmap con i clienti, code review, CI/CD, osservabilità (Prometheus, Grafana, Loki) e DR con RTO misurato di 38 min.',
      ]],
      ['Sviluppatore Software Pleno', 'Grupo Negócios Públicos (Vanlink)', [
        'Microservizi Go, Python e Node.js della piattaforma SGI/CRM/ERP: pagamenti, fatturazione, flussi finanziari, integrazioni resilienti.',
        'Riprogettata l’estrazione documenti con LLM (modello, chunking, validazione): da 8 minuti a 10 secondi per documento.',
        'Due app Flutter (genitori e autisti) sugli store: tracking live, geocoding, chat, push e consenso LGPD.',
      ]],
      ['Sviluppatore Java & PHP', 'Meisters Solutions', [
        'API REST (Spring Boot, Laravel) e ETL/ELT Python per farmaceutica; qualità con IA generativa e agente E2E su AWS.',
      ]],
    ],
    early: ['Esordio (2022 – 2023)', 'supporto N1 al Comune di Curitiba (ICI), consulenza Oracle Cloud (TRI CS) e supporto tecnico (Positivo).'],
    skills: [
      ['Back end', 'Go · Python/FastAPI · Node.js/NestJS · Java/Spring Boot · PHP/Laravel · REST · gRPC · SOAP'],
      ['Front end & mobile', 'React · Next.js · TypeScript · Flutter · React Native'],
      ['IA e ML', 'LLM · agenti · RAG · MCP · embeddings · hybrid search · vLLM · Ollama · XGBoost · SHAP'],
      ['Dati', 'PostgreSQL · PostGIS · pgvector · MySQL · Redis · Airflow · ETL/ELT'],
      ['Cloud/DevOps', 'AWS · Docker · Kubernetes · Terraform · GitHub Actions · Prometheus · Grafana · OIDC'],
    ],
    edu: ['Laurea in Informatica', 'Universidade Positivo · 2022 – 2026'],
    langs: 'Portoghese (nativo) · Inglese (C1) · Spagnolo (B2)',
  },

  ja: {
    lang: 'ja',
    title: 'Tech Lead · フルスタック＆AIエンジニア',
    loc: 'ブラジル・パラナ州クリチバ',
    present: '現在',
    h: { profile: '概要', exp: '職歴', skills: '技術スキル', edu: '学歴', lang: '言語' },
    summary: '3年以上、決済・法務・公共・エネルギー・物流分野で本番ソフトウェアを提供してきたフルスタックエンジニア兼Tech Lead。React/Next.js・Flutter、Go・Python・Node.js・Javaによるバックエンド、ERP・銀行・行政との連携、生成AI（エージェント、RAG、オンプレミスLLM）まで一貫して構築。チームを率い、本番リリースに責任を持つ。',
    exp: [
      ['Tech Lead', 'One Way', [
        'バックログの優先順位付け、アーキテクチャ決定、チームの本番デリバリーに責任を持つ。',
        'セキュリティ是正（VPNのみのアクセス、OIDCによるSSO）と、RPO/RTOを定義し復旧テストを実施した災害復旧を主導。',
      ]],
      ['フルスタック＆AIエンジニア · Tech Lead', 'Doublethree', [
        'RAGとAIエージェントを公共・法務向けに提供：入札書類の分析、pgvector上のハイブリッド検索（BM25 + embeddings）、顧客基盤でのLLM（vLLM、Ollama）。',
        '説明可能な法務リスクモデル（XGBoost、SHAP）。信頼度しきい値、人による確認、ハッシュ検証可能なスナップショットをオンプレミスで実装。',
        'Goによる決済オーケストレーション：RBAC承認、冪等なPIX/CNAB 240、監査証跡。Kubernetes上のAirflowで照合。',
        '地理空間コンプライアンス：農村地所の形状×連邦環境データ、署名付き証明書の発行（PostGIS、FastAPI）。',
        'Tech Lead：顧客とのアーキテクチャ・ロードマップ策定、コードレビュー、CI/CD、可観測性（Prometheus、Grafana、Loki）、計測済みRTO 38分のDR。',
      ]],
      ['ソフトウェア開発者（中堅）', 'Grupo Negócios Públicos (Vanlink)', [
        'SGI/CRM/ERPプラットフォームを支えるGo・Python・Node.jsのマイクロサービス：決済、請求、財務フロー。ネットワーク障害に強い連携。',
        'LLMによる文書抽出を再構築（モデル選定、チャンキング、検証）：1文書あたり8分から10秒へ短縮。',
        'Flutterアプリ2本（保護者・ドライバー）をストアに公開：リアルタイム追跡、ジオコーディング、チャット、プッシュ、LGPD同意管理。',
      ]],
      ['Java・PHP開発者', 'Meisters Solutions', [
        'REST API（Spring Boot、Laravel）とPythonによるETL/ELT（製薬業界向け）。生成AIによる品質管理と、AWS上のエンドツーエンド暗号化AIエージェント。',
      ]],
    ],
    early: ['キャリア初期（2022～2023）', 'Curitiba市役所（ICI）でのN1サポート、Oracle Cloudコンサルティング（TRI CS）、技術サポート（Positivo）。'],
    skills: [
      ['バックエンド', 'Go · Python/FastAPI · Node.js/NestJS · Java/Spring Boot · PHP/Laravel · REST · gRPC · SOAP'],
      ['フロント・モバイル', 'React · Next.js · TypeScript · Flutter · React Native'],
      ['AI・ML', 'LLMs · エージェント · RAG · MCP · embeddings · ハイブリッド検索 · vLLM · Ollama · XGBoost · SHAP'],
      ['データ', 'PostgreSQL · PostGIS · pgvector · MySQL · Redis · Airflow · ETL/ELT'],
      ['クラウド/DevOps', 'AWS · Docker · Kubernetes · Terraform · GitHub Actions · Prometheus · Grafana · OIDC'],
    ],
    edu: ['学士（コンピュータサイエンス）', 'Universidade Positivo · 2022 – 2026'],
    langs: 'ポルトガル語（母語） · 英語（C1） · スペイン語（B2）',
  },

  zh: {
    lang: 'zh-CN',
    title: 'Tech Lead · 全栈与AI工程师',
    loc: '巴西巴拉那州库里蒂巴',
    present: '至今',
    h: { profile: '个人简介', exp: '工作经历', skills: '专业技能', edu: '教育背景', lang: '语言' },
    summary: '全栈工程师兼 Tech Lead，3年以上为支付、法律、公共部门、能源和物流行业交付生产级软件。端到端构建：React/Next.js 与 Flutter，Go、Python、Node.js 和 Java 后端，与 ERP、银行及政府系统集成，以及生成式 AI（智能体、RAG、本地部署 LLM）。带领团队，对上线产品负责。',
    exp: [
      ['Tech Lead', 'One Way', [
        '负责需求优先级、架构决策及团队的生产交付。',
        '主导安全整改（仅限 VPN 访问、基于 OIDC 的 SSO）及灾备体系，明确 RPO/RTO 并完成恢复测试。',
      ]],
      ['全栈与 AI 工程师 · Tech Lead', 'Doublethree', [
        '面向公共部门和法律客户的 AI 智能体与 RAG：招标文件分析、pgvector 上的混合检索（BM25 + embeddings），以及客户基础设施内的 LLM（vLLM、Ollama）。',
        '可解释的法律风险模型（XGBoost、SHAP），含置信度阈值、人工复核及可按哈希校验的快照，本地部署。',
        'Go 支付编排：RBAC 审批、幂等的 PIX/CNAB 240 与审计；基于 Kubernetes 上的 Airflow 对账。',
        '地理空间合规：农村地产几何数据与联邦环境数据库比对，签发带签名的证书（PostGIS、FastAPI）。',
        'Tech Lead：与客户共同制定架构与路线图，代码评审，CI/CD，可观测性（Prometheus、Grafana、Loki），以及实测 RTO 为 38 分钟的灾备。',
      ]],
      ['中级软件开发工程师', 'Grupo Negócios Públicos (Vanlink)', [
        'SGI/CRM/ERP 平台背后的 Go、Python 和 Node.js 微服务：支付、计费和财务流程，集成可抵御网络中断。',
        '重构 LLM 文档提取（模型、分块、校验）：每份文档从 8 分钟降至 10 秒。',
        '两款 Flutter 应用（家长与司机）上架两大商店：实时追踪、地理编码、聊天、推送及 LGPD 同意。',
      ]],
      ['Java 与 PHP 开发工程师', 'Meisters Solutions', [
        'Spring Boot、Laravel 的 REST API，以及面向制药客户的 Python ETL/ELT；生成式 AI 质量管理，以及 AWS 上端到端加密的 AI 智能体。',
      ]],
    ],
    early: ['职业起步（2022 – 2023）', '库里蒂巴市政厅（ICI）N1 技术支持、Oracle Cloud 咨询（TRI CS）及技术支持（Positivo）。'],
    skills: [
      ['后端', 'Go · Python/FastAPI · Node.js/NestJS · Java/Spring Boot · PHP/Laravel · REST · gRPC · SOAP'],
      ['前端与移动端', 'React · Next.js · TypeScript · Flutter · React Native'],
      ['AI 与 ML', 'LLMs · 智能体 · RAG · MCP · embeddings · 混合检索 · vLLM · Ollama · XGBoost · SHAP'],
      ['数据', 'PostgreSQL · PostGIS · pgvector · MySQL · Redis · Airflow · ETL/ELT'],
      ['云/DevOps', 'AWS · Docker · Kubernetes · Terraform · GitHub Actions · Prometheus · Grafana · OIDC'],
    ],
    edu: ['计算机科学学士', 'Universidade Positivo · 2022 – 2026'],
    langs: '葡萄牙语（母语） · 英语（C1） · 西班牙语（B2）',
  },
};
