/* ============================================================
   PROJECTS — Featured & Secondary Case Studies + Hash-Routed Detail Pages
   Only grounded, repository-backed facts are included.
   ============================================================ */

const GITHUB_ICON = '<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>';
const EXTERNAL_ICON = '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>';

const projects = [
  // ── FEATURED (PRIMARY) CASE STUDIES ──
  {
    slug: 'cloud-siem-honeypot',
    order: '01',
    featured: true,
    domain: 'Cloud Security · SOC & Detection',
    title: 'Cloud SIEM & Honeypot',
    status: 'In progress',
    shortDesc: 'Live Cowrie SSH honeypot on AWS provisioned with Terraform, feeding an encrypted S3/Athena data lake and Wazuh SIEM with MITRE ATT&CK-mapped detections.',
    highlights: [
      '100% Terraform-provisioned AWS VPC, EC2, CloudWatch, Lambda, S3 & Athena',
      'Custom Wazuh detection rules mapped to MITRE ATT&CK techniques',
      'Real attacker telemetry streamed off-box in real time to prevent tampering',
    ],
    fullDesc: 'A live Cowrie SSH honeypot captures real attacker activity from the public internet. Every login attempt, command, and malware download is streamed to CloudWatch, then flows down two paths: a Lambda normalizer writes events into a partitioned S3 data lake queried with SQL via Athena, and a Wazuh SIEM runs custom detection rules mapped to MITRE ATT&CK. All AWS infrastructure is provisioned with Terraform, with no manual console clicks.',
    problem: 'Detection engineering is difficult to practise on simulated logs alone. I wanted real attacker telemetry while exposing an isolated machine to the public internet without putting anything else at risk.',
    flow: ['Cowrie on EC2', 'CloudWatch Agent', 'Lambda Normalizer', 'S3 Data Lake', 'Athena + Wazuh SIEM'],
    image: '/assets/images/project-cloud-soc.webp',
    screenshots: [
      { src: '/assets/images/screenshots/honeypot-terraform-state.png', caption: 'AWS resources managed via Terraform (terraform state list)' },
      { src: '/assets/images/screenshots/honeypot-s3-datalake.png', caption: 'Normalized Cowrie events landing in the partitioned S3 data lake' },
    ],
    tech: ['AWS', 'Terraform', 'EC2', 'Cowrie', 'CloudWatch', 'Lambda', 'S3', 'Athena', 'Wazuh', 'Python', 'MITRE ATT&CK'],
    categories: ['cloudsec', 'soc'],
    github: 'https://github.com/Sulakshana29/cloud-siem-honeypot',
    live: null,
    implementation: [
      'Cloud infrastructure provisioned entirely with Terraform (isolated VPC, security groups, IAM, EC2, CloudWatch, Lambda, S3, Athena)',
      'Cowrie SSH honeypot deployed on EC2 to collect real login attempts, shell commands, and download telemetry',
      'Log collection and centralisation through CloudWatch Agent streaming events off-host in real time',
      'Serverless Lambda normalizer writing structured events into a hive-partitioned, AES-256 encrypted S3 data lake',
      'SQL threat-hunting queries via Amazon Athena paired with custom Wazuh detection rules (brute force correlation, SSH key implants, cron persistence, cryptominers, malware downloads)',
    ],
    security: [
      'Least-privilege IAM per component: EC2 can only write to CloudWatch; Lambda can only PutObject to S3',
      'Isolated VPC design with administrative SSH restricted to the operator IP and Cowrie running as non-root',
      'Off-box real-time log streaming prevents attackers from modifying or clearing honeypot logs',
      'STRIDE threat model documented alongside the repository; AWS lab kept low-cost',
    ],
    lessons: [
      'Handling real internet noise vs meaningful attacker behaviour in SIEM rules requires tight time-window correlation',
      'Designing S3 partitioning early keeps Athena queries fast and predictable',
      'Planned next steps: SOAR auto-blocking via Lambda + WAF/NACL, threat-intel enrichment (AbuseIPDB, GreyNoise, VirusTotal), and tfsec + terraform validate in GitHub Actions',
    ],
  },
  {
    slug: 'cloud-policy-guard',
    order: '02',
    featured: true,
    domain: 'Cloud Security · Policy-as-Code',
    title: 'Cloud Policy Guard — IAM Least-Privilege Gate',
    status: null,
    shortDesc: 'Policy-as-Code CI gate scanning Terraform plan JSON for over-permissive AWS IAM changes and blocking risky deployments before they reach production.',
    highlights: [
      'Detects wildcard actions/resources, admin grants, sensitive IAM actions & broad trusts',
      'Deterministic risk scoring with configurable thresholds and exit code 0/1 CI blocking',
      'Runs offline on plan JSON with zero AWS credentials required',
    ],
    fullDesc: 'A CLI-first security gate that analyzes Terraform plan JSON for overly permissive AWS IAM policies, computes a deterministic risk score, and fails the pipeline when the score exceeds a configured ceiling—shifting IAM security review left from production into the pull request.',
    problem: 'Over-permissive IAM (Action "*", iam:PassRole, Principal "*") is one of the most common AWS misconfigurations, and it is often discovered only after deployment, if at all.',
    flow: ['terraform plan', 'plan.json', 'Cloud Policy Guard', 'Score & Policy Rules', 'PASS → deploy · FAIL → block'],
    image: '/assets/images/project-cloud-policy-guard.svg',
    tech: ['Terraform', 'AWS IAM', 'Python', 'Policy-as-Code', 'pytest', 'GitHub Actions'],
    categories: ['cloudsec', 'devsecops'],
    github: 'https://github.com/Sulakshana29/Least-Privilege_Gate',
    live: null,
    implementation: [
      '6 context-aware rules detecting wildcard actions/resources, admin permissions, sensitive IAM actions, service-level wildcards, and broad trust policies',
      'Deterministic risk scoring engine with configurable max-risk ceiling via .cpg.yaml',
      'Drop-in CI gate returning exit code 0/1 for GitHub Actions, GitLab CI, or Jenkins pipelines',
      'Coloured terminal output for developer feedback plus structured JSON output for CI automation',
      'Includes vulnerable vs secure Terraform examples and a pytest automated test suite',
    ],
    security: [
      'Runs completely offline against exported Terraform plan JSON—no AWS credentials required inside the scanner step',
      'Enforces least-privilege IAM guardrails before infrastructure changes are applied',
      'Prevents regression via repeatable, test-driven policy validation',
    ],
    lessons: [
      'Balancing signal vs noise in IAM rules requires context-aware scoring rather than blunt pass/fail string checks',
      'Developer-friendly terminal output matters as much as accurate detection for CI security gates to get adopted',
    ],
  },
  {
    slug: 'deal-aggregator',
    order: '03',
    featured: true,
    domain: 'DevSecOps · Cloud Infrastructure',
    title: 'Deal Aggregator',
    status: 'In progress',
    shortDesc: 'Full-stack 3-tier app taken through a DevSecOps lifecycle on AWS EC2: hardened containers, GitHub Actions CI/CD with Trivy scanning, observability stack, and Kubernetes manifests.',
    highlights: [
      'CI/CD pipeline: lint → test → build → Trivy scan → Docker Hub → AWS EC2 deploy',
      'Non-root hardened containers, API security controls & minimal public port exposure',
      'Prometheus, Grafana & Loki observability plus Kubernetes Kustomize manifests',
    ],
    fullDesc: 'Scrapes live Sri Lankan bank card promotions from mypromo.lk into a React + Express + MongoDB web application. The app serves as a practical vehicle to walk a real 3-tier workload through DevSecOps stages: containerisation, automated CI/CD on AWS EC2, vulnerability scanning, observability, hardening, and Kubernetes manifests.',
    problem: 'Card promotions are scattered across bank websites. Beyond solving that, I wanted one real multi-tier application to harden step by step the way a production service would be engineered.',
    flow: ['Scraper (every 12h)', 'MongoDB', 'Express API', 'React + Nginx', 'Prometheus · Grafana · Loki'],
    image: '/assets/images/project-deal-aggregator.webp',
    tech: ['AWS EC2', 'Docker', 'Docker Compose', 'GitHub Actions', 'Trivy', 'Kubernetes', 'Kustomize', 'Prometheus', 'Grafana', 'Loki', 'MongoDB'],
    categories: ['devsecops', 'cloudsec'],
    github: 'https://github.com/Sulakshana29/Deal_Aggregator',
    live: null,
    implementation: [
      'Automated GitHub Actions CI/CD: lint → test → Docker build → Trivy image scan → Docker Hub push → deploy to AWS EC2',
      'Multi-container Docker Compose setup and Kubernetes deployment manifests managed with Kustomize',
      'Observability stack with Prometheus + cAdvisor metrics, Grafana dashboards, and Loki + Promtail centralised logging',
      'Liveness and readiness probes with graceful SIGTERM shutdown handling',
    ],
    security: [
      'API hardening: read-only public endpoints, NoSQL-injection and ReDoS protections, per-IP rate limiting, Helmet + CSP headers',
      'Container hardening: non-root runtime users, nginx-unprivileged base image, pinned image tags, reproducible npm ci builds',
      'Minimal production attack surface: only port 80 exposed publicly; database, metrics, and log stores kept internal-only with Grafana accessed via SSH tunnel',
    ],
    lessons: [
      'Keeping observability and database ports internal reduces exposure immediately without hurting developer debugging (SSH tunnels work well)',
      'Planned next steps: Kubernetes NetworkPolicies, StatefulSet, Pod Security Admission, Ingress, HPA, blocking SAST/SBOM/image signing in CI, and Argo CD GitOps',
    ],
  },
  {
    slug: 'cyberx',
    order: '04',
    featured: true,
    domain: 'Application Security · Automation',
    title: 'CyberX — OWASP Security Scanner',
    status: null,
    shortDesc: 'Web-based OWASP Top 10 vulnerability scanner designed to automate detection of common web application flaws with remediation-focused reports.',
    highlights: [
      'Automated scanning for common OWASP Top 10 classes (injection, XSS, broken auth, misconfigs)',
      'Web interface for initiating scans and reviewing structured remediation guidance',
      'Live deployment available for ethical testing and educational exploration',
    ],
    fullDesc: 'An OWASP Top 10 vulnerability scanner designed to identify common web application security weaknesses. CyberX automates detection checks including injection attacks, broken authentication, XSS, and security misconfigurations, presenting results through a web interface with remediation guidance.',
    problem: 'Manual triage of recurring web security misconfigurations is slow when building or learning AppSec fundamentals. CyberX automates initial discovery checks into a single, accessible interface.',
    flow: ['Target URL', 'Scan Engine', 'OWASP Checks', 'Findings & Remediation Report'],
    image: '/assets/images/project-cyberx.webp',
    tech: ['Python', 'Flask', 'Docker', 'GitHub Actions', 'OWASP', 'Web Security'],
    categories: ['appsec'],
    github: 'https://github.com/Sulakshana29/CyberX',
    live: 'https://cyberx-6jjg.onrender.com/',
    implementation: [
      'Automated OWASP Top 10 check workflows covering injection, broken authentication, XSS, and security misconfigurations',
      'Web-based interface for managing scans and inspecting findings',
      'Structured vulnerability reports paired with remediation guidance',
      'Publicly hosted demo deployed on Render for educational and authorized testing',
    ],
    security: [
      'Intended strictly for authorized, educational, and ethical testing environments',
      'Emphasizes actionable remediation guidance rather than raw scan output alone',
    ],
    lessons: [
      'Building automated checks reinforces how subtle HTTP header, input handling, and configuration flaws manifest in real applications',
    ],
  },

  // ── SECONDARY PROJECTS & LABS ──
  {
    slug: 'ai-sec',
    order: '05',
    featured: false,
    domain: 'AI Application Security',
    title: 'AI-Sec — LLM Security Gateway',
    status: 'In progress',
    shortDesc: 'FastAPI reverse proxy enforcing OWASP Top 10 for LLMs guardrails: prompt-injection firewall, PII redaction, outbound secret scanning, and SIEM-ready audit logs.',
    highlights: [
      'Prompt-injection firewall blocking jailbreaks before reaching upstream LLM providers',
      'DLP PII redaction on prompts and outbound secret scanning on responses',
    ],
    fullDesc: 'A lightweight reverse proxy sitting between internal client applications and upstream LLM providers (Google Gemini / OpenAI). It inspects outbound prompts and inbound responses to block prompt injection attempts, redact sensitive data, catch leaked secrets, and keep provider API keys off client applications.',
    problem: 'Applications integrating third-party LLMs often transmit internal text without an inspection layer, exposing users to prompt injection, PII leakage, and secret disclosure risks highlighted by OWASP Top 10 for LLMs.',
    flow: ['Client App', 'Injection Firewall + PII Redaction', 'LLM Provider', 'Secret Scanning', 'JSON Audit Log → SIEM'],
    image: '/assets/images/project-ai-sec.svg',
    tech: ['Python', 'FastAPI', 'OWASP LLM Top 10', 'Docker', 'Gemini', 'OpenAI'],
    categories: ['appsec', 'cloudsec'],
    github: 'https://github.com/Sulakshana29/AI-Sec',
    live: null,
    implementation: [
      'Prompt-injection firewall inspecting prompts before forwarding to upstream LLM providers',
      'PII redaction stripping sensitive values such as email addresses and card numbers prior to leaving the network',
      'Outbound secret scanning catching responses that leak AWS keys or credentials',
      'Stateless Dockerized microservice designed to run behind container orchestrators',
    ],
    security: [
      'Upstream provider API keys remain server-side, never exposed to client apps',
      'Structured JSON audit logs formatted for ingestion into SIEM platforms such as Wazuh, Splunk, or ELK',
    ],
    lessons: [
      'Layered input/output inspection provides practical defense-in-depth without modifying downstream application logic',
    ],
  },
  {
    slug: 'taskflow',
    order: '06',
    featured: false,
    domain: 'DevSecOps · CI/CD',
    title: 'TaskFlow — CI/CD Task Scheduler',
    status: null,
    shortDesc: 'Containerized Node.js + PostgreSQL task manager shipped to AWS EC2 via a 5-stage GitHub Actions pipeline with Trivy container scanning.',
    highlights: [
      '5-stage pipeline: tests → Docker build → Trivy scan → registry push → EC2 deploy',
      'Multi-container Docker Compose with health checks and telemetry endpoints',
    ],
    fullDesc: 'A full-stack task and activity manager built with Node.js 22, Express, Prisma, and PostgreSQL, containerized with Docker Compose and deployed to AWS EC2. Every push to main runs through automated testing, container image building, vulnerability scanning, and deployment.',
    problem: 'Built to practise an end-to-end automated delivery path: moving from test suite to scanned container image to repeatable EC2 deployment.',
    flow: ['npm test', 'Docker Build', 'Trivy Scan', 'Docker Hub Push', 'SSH Deploy to EC2'],
    image: '/assets/images/project-taskflow.webp',
    tech: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Docker', 'GitHub Actions', 'Trivy', 'AWS EC2'],
    categories: ['devsecops'],
    github: 'https://github.com/Sulakshana29/cicd_1',
    live: null,
    implementation: [
      '5-stage GitHub Actions workflow: Tests → Docker Build → Trivy Scan → Registry Push → EC2 Deploy',
      'Multi-container Docker Compose stack with automatic Prisma migrations on startup',
      'Health check and telemetry endpoints exposing uptime, memory, runtime version, and DB status',
      'Multi-view UI (List, Calendar, Kanban) with CSV/JSON export',
    ],
    security: [
      'Automated Trivy image scanning integrated into the build pipeline before registry push',
    ],
    lessons: [
      'Automating schema migrations and container health checks makes EC2 deployments predictable and easier to roll back',
    ],
  },
  {
    slug: 'portswigger-labs',
    order: '07',
    featured: false,
    domain: 'Web Security · Labs',
    title: 'PortSwigger Vulnerability Labs',
    status: null,
    shortDesc: 'Structured documentation of hands-on PortSwigger Web Security Academy labs covering file upload, auth bypass, SQLi, XSS, and misconfigurations using Burp Suite.',
    highlights: [
      'Hands-on exploitation and mitigation notes across core OWASP vulnerability classes',
      'Tested using Burp Suite, Browser DevTools, and custom payloads in legal lab environments',
    ],
    fullDesc: 'Documentation of hands-on web application security labs from PortSwigger Web Security Academy. Covers file upload vulnerabilities, authentication and access control flaws, SQL injection, cross-site scripting (XSS), and security misconfigurations, tested exclusively in legal lab environments.',
    problem: 'Building strong defensive engineering judgment requires understanding how common web vulnerabilities are discovered and exploited manually.',
    flow: ['Recon & Intercept', 'Payload Crafting (Burp Suite)', 'Exploitation Verification', 'Mitigation Notes'],
    image: '/assets/images/project-portswigger.webp',
    tech: ['Burp Suite', 'OWASP', 'Web Security', 'XSS', 'SQLi'],
    categories: ['appsec'],
    github: 'https://github.com/Sulakshana29/Port-Swigger-Web-Security-Labs',
    live: null,
    implementation: [
      'File upload vulnerability exploitation and secure mitigation notes',
      'Authentication and access control bypass lab walkthroughs',
      'SQL injection patterns and parameterized query defenses',
      'Reflected, stored, and DOM-based XSS analysis',
    ],
    security: [
      'All testing conducted strictly within authorized PortSwigger lab environments',
    ],
    lessons: [
      'Manual interception with Burp Suite builds intuition that automated scanners alone miss',
    ],
  },
];

const filters = [
  { key: 'all', label: 'All Projects' },
  { key: 'cloudsec', label: 'Cloud Security' },
  { key: 'devsecops', label: 'DevSecOps & CI/CD' },
  { key: 'soc', label: 'SOC & Detection' },
  { key: 'appsec', label: 'AppSec & AI' },
];

let activeFilter = 'all';
let lastTrigger = null;

export function initProjects() {
  renderFilters();
  renderProjects();
  initDetailRouting();
}

function renderFilters() {
  const container = document.getElementById('project-filters');
  if (!container) return;

  container.innerHTML = filters.map(f =>
    `<button type="button" class="filter-btn ${f.key === activeFilter ? 'active' : ''}" data-filter="${f.key}" id="filter-${f.key}" role="tab" aria-selected="${f.key === activeFilter}">${f.label}</button>`
  ).join('');

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    container.querySelectorAll('.filter-btn').forEach(b => {
      const isActive = b === btn;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', String(isActive));
    });
    renderProjects();
  });
}

function matchesFilter(project) {
  return activeFilter === 'all' || project.categories.includes(activeFilter);
}

function renderCard(project, compact = false) {
  return `
    <article class="glass-card project-card ${compact ? 'project-card-compact' : ''} reveal visible" data-project-slug="${project.slug}" tabindex="0" role="button" aria-label="Open technical case study for ${project.title}">
      <div class="project-card-image">
        <span class="project-index">${project.order}</span>
        ${project.status ? `<span class="project-status">${project.status}</span>` : ''}
        <img src="${project.image}" alt="${project.title}" loading="lazy" />
      </div>
      <div class="project-card-body">
        <span class="project-card-domain">${project.domain}</span>
        <h3 class="project-card-title">${project.title}</h3>
        <p class="project-card-desc">${project.shortDesc}</p>
        ${!compact ? `
        <ul class="project-card-highlights">
          ${project.highlights.map(h => `<li>${h}</li>`).join('')}
        </ul>` : ''}
        <div class="project-card-tags">
          ${project.tech.slice(0, compact ? 4 : 6).map(t => `<span class="tag">${t}</span>`).join('')}
          ${project.tech.length > (compact ? 4 : 6) ? `<span class="tag tag-muted">+${project.tech.length - (compact ? 4 : 6)}</span>` : ''}
        </div>
        <div class="project-card-footer">
          <span class="project-card-cta">Case Study →</span>
          <div class="project-card-ext-links">
            ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-icon-link" onclick="event.stopPropagation()" aria-label="View ${project.title} on GitHub">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${GITHUB_ICON}</svg>
              Code
            </a>` : ''}
            ${project.live ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="project-icon-link" onclick="event.stopPropagation()" aria-label="Open live demo for ${project.title}">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${EXTERNAL_ICON}</svg>
              Demo
            </a>` : ''}
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderProjects() {
  const featuredWrap = document.getElementById('projects-featured-wrap');
  const secondaryWrap = document.getElementById('projects-secondary-wrap');
  const featuredGrid = document.getElementById('projects-grid');
  const secondaryGrid = document.getElementById('projects-secondary-grid');
  if (!featuredGrid || !secondaryGrid) return;

  const featured = projects.filter(p => p.featured && matchesFilter(p));
  const secondary = projects.filter(p => !p.featured && matchesFilter(p));

  featuredGrid.innerHTML = featured.map(p => renderCard(p, false)).join('');
  secondaryGrid.innerHTML = secondary.map(p => renderCard(p, true)).join('');

  if (featuredWrap) featuredWrap.hidden = featured.length === 0;
  if (secondaryWrap) secondaryWrap.hidden = secondary.length === 0;
}

function initDetailRouting() {
  const overlay = document.getElementById('project-detail-overlay');
  const backBtn = document.getElementById('project-detail-back');
  if (!overlay || !backBtn) return;

  // Delegate clicks from project cards and skill "Applied in" buttons
  document.addEventListener('click', (e) => {
    const skillBtn = e.target.closest('[data-open-project]');
    if (skillBtn) {
      openProject(skillBtn.dataset.openProject);
      return;
    }

    const card = e.target.closest('.project-card');
    if (!card || e.target.closest('a')) return;
    openProject(card.dataset.projectSlug);
  });

  // Keyboard support on cards
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closeProject(true);
      return;
    }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.project-card');
    if (!card || e.target !== card) return;
    e.preventDefault();
    openProject(card.dataset.projectSlug);
  });

  backBtn.addEventListener('click', () => closeProject(true));

  // Sync with browser hash (supports shareable URLs & Back button)
  const syncFromHash = () => {
    const match = window.location.hash.match(/^#project\/([a-z0-9-]+)$/i);
    if (match) {
      openProject(match[1], false);
    } else if (overlay.classList.contains('active')) {
      closeProject(false);
    }
  };

  window.addEventListener('hashchange', syncFromHash);
  syncFromHash();
}

function openProject(slug, updateHash = true) {
  const project = projects.find(p => p.slug === slug);
  if (!project) return;

  const overlay = document.getElementById('project-detail-overlay');
  const actions = document.getElementById('project-detail-topbar-actions');
  const content = document.getElementById('project-detail-content');

  actions.innerHTML = `
    ${project.live ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${EXTERNAL_ICON}</svg>
      <span>Live Demo</span>
    </a>` : ''}
    ${project.github ? `<a href="${project.github}#readme" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${GITHUB_ICON}</svg>
      <span>GitHub Repo</span>
    </a>` : ''}
  `;

  content.innerHTML = `
    <div class="project-detail-meta">
      <span>PROJECT ${project.order}</span>
      <span>·</span>
      <span>${project.domain}</span>
      ${project.status ? `<span class="project-status project-status-inline">${project.status}</span>` : ''}
    </div>

    <h2 class="project-detail-title" id="project-detail-title">${project.title}</h2>
    <p class="project-detail-lead">${project.fullDesc}</p>

    <div class="project-detail-hero-img">
      <img src="${project.image}" alt="${project.title}" />
    </div>

    <div class="detail-section">
      <h3>Problem Statement</h3>
      <p>${project.problem}</p>
    </div>

    <div class="detail-section">
      <h3>Architecture Flow</h3>
      <div class="arch-flow" role="list" aria-label="Architecture pipeline flow">
        ${project.flow.map((step, i) => `
          <div class="arch-node" role="listitem">
            <span class="arch-node-num">${i + 1}</span>
            <span>${step}</span>
          </div>
          ${i < project.flow.length - 1 ? '<span class="arch-arrow" aria-hidden="true">→</span>' : ''}
        `).join('')}
      </div>
    </div>

    <div class="detail-two-col">
      <div class="detail-panel">
        <h3>Implementation Details</h3>
        <ul class="detail-list">
          ${project.implementation.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
      <div class="detail-panel">
        <h3>Security Considerations</h3>
        <ul class="detail-list">
          ${project.security.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    </div>

    ${project.screenshots ? `
    <div class="detail-section">
      <h3>Screenshots</h3>
      <div class="project-screenshots">
        ${project.screenshots.map(s => `
        <figure>
          <a href="${s.src}" target="_blank" rel="noopener noreferrer">
            <img src="${s.src}" alt="${s.caption}" loading="lazy" />
          </a>
          <figcaption>${s.caption}</figcaption>
        </figure>`).join('')}
      </div>
    </div>` : ''}

    <div class="detail-section">
      <h3>Challenges &amp; Lessons Learned</h3>
      <ul class="detail-list">
        ${project.lessons.map(item => `<li>${item}</li>`).join('')}
      </ul>
    </div>

    <div class="detail-section">
      <h3>Technology Stack</h3>
      <div class="skill-tags">
        ${project.tech.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
    </div>

    <div class="detail-bottom-nav">
      <button type="button" class="project-back-btn" id="project-detail-back-bottom">← Back to Portfolio</button>
      <div class="project-detail-topbar-actions">
        ${project.live ? `<a href="${project.live}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Live Demo ↗</a>` : ''}
        ${project.github ? `<a href="${project.github}#readme" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">Full README &amp; Code ↗</a>` : ''}
      </div>
    </div>
  `;

  content.querySelector('#project-detail-back-bottom')?.addEventListener('click', () => closeProject(true));

  if (!overlay.classList.contains('active')) {
    lastTrigger = document.activeElement;
  }

  overlay.hidden = false;
  overlay.scrollTop = 0;
  requestAnimationFrame(() => overlay.classList.add('active'));
  document.body.style.overflow = 'hidden';

  if (updateHash) {
    history.pushState({ project: slug }, '', `#project/${slug}`);
  }

  document.getElementById('project-detail-back').focus();
}

function closeProject(updateHash = true) {
  const overlay = document.getElementById('project-detail-overlay');
  if (!overlay || !overlay.classList.contains('active')) return;

  overlay.classList.remove('active');
  document.body.style.overflow = '';

  setTimeout(() => {
    if (!overlay.classList.contains('active')) overlay.hidden = true;
  }, 260);

  if (updateHash && /^#project\//.test(window.location.hash)) {
    history.pushState(null, '', '#projects');
  }

  if (lastTrigger && typeof lastTrigger.focus === 'function') {
    lastTrigger.focus();
  }
}
