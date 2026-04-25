/**
 * Build Engine — Rewrite Module (Step 4)
 *
 * Dynamic prompt improvement engine using keyword-based
 * template selection and structured output generation.
 *
 * Each template produces a prompt with clear sections:
 *   Objective → Functional Requirements → Constraints →
 *   Edge Cases → Expected Output
 *
 * No API calls — pure local rule-based transformation.
 */

const PromptRewriter = (() => {

  // ── Template definitions ──────────────────────────────────────
  // Each template targets a prompt category and builds a
  // structured improvement with domain-specific detail.

  const TEMPLATES = [
    {
      name: "dashboard",
      keywords: ["dashboard", "admin panel", "analytics", "saas"],
      build: (ctx) => structured(ctx, {
        objective: `Build a ${ctx.techHint || "modern"} dashboard application that provides ${ctx.purposeHint || "real-time analytics, data visualization, and user management"} capabilities.`,
        requirements: [
          "User authentication with secure login/logout flow",
          "Role-based access control (admin, editor, viewer)",
          "Interactive data visualization with charts and graphs",
          "Responsive layout that works on desktop and tablet",
          "Data filtering, sorting, and export functionality",
          "Notification system for alerts and updates",
        ],
        constraints: [
          "Must load initial dashboard view within 2 seconds",
          "Support at least 10,000 data rows without performance degradation",
          "Follow WCAG 2.1 accessibility guidelines",
          "Use a component-based architecture for maintainability",
        ],
        edgeCases: [
          "Empty data states with helpful placeholder messages",
          "API failure fallbacks with retry mechanisms",
          "Session expiry handling with graceful re-authentication",
          "Concurrent user edits and data conflict resolution",
        ],
        output: "A fully functional dashboard with clean code, folder structure, and deployment-ready configuration.",
      }),
    },
    {
      name: "ecommerce",
      keywords: ["ecommerce", "e-commerce", "shop", "store", "marketplace", "cart", "checkout"],
      build: (ctx) => structured(ctx, {
        objective: `Create a ${ctx.techHint || "full-stack"} e-commerce platform with product browsing, shopping cart, and secure checkout flow.`,
        requirements: [
          "Product catalog with categories, search, and filtering",
          "Shopping cart with add, remove, and quantity management",
          "Secure checkout with payment gateway integration",
          "User accounts with order history and wishlists",
          "Inventory management and stock tracking",
          "Product reviews and ratings system",
        ],
        constraints: [
          "PCI-DSS compliant payment handling",
          "Mobile-first responsive design",
          "SEO-optimized product pages with structured data",
          "Support for multiple currencies and tax calculations",
        ],
        edgeCases: [
          "Out-of-stock items during checkout",
          "Payment failure and retry handling",
          "Cart persistence across sessions and devices",
          "Concurrent purchase of last-in-stock item",
        ],
        output: "A production-ready e-commerce application with clean architecture, test coverage, and deployment instructions.",
      }),
    },
    {
      name: "website",
      keywords: ["website", "landing page", "landing", "portfolio", "blog"],
      build: (ctx) => structured(ctx, {
        objective: `Design and build a ${ctx.techHint || "modern, responsive"} website with compelling visual design and optimized performance.`,
        requirements: [
          "Responsive layout with mobile-first approach",
          "Clear navigation with intuitive information architecture",
          "Hero section with strong call-to-action",
          "Content sections with consistent typography and spacing",
          "Contact form with validation and submission handling",
          "Footer with links, social media, and legal pages",
        ],
        constraints: [
          "Page load time under 3 seconds on 3G connections",
          "Score 90+ on Lighthouse for performance and accessibility",
          "Cross-browser compatibility (Chrome, Firefox, Safari, Edge)",
          "SEO-optimized with proper meta tags and structured data",
        ],
        edgeCases: [
          "Form submission failures with user-friendly error messages",
          "Image loading fallbacks and lazy loading",
          "Broken link handling with custom 404 page",
          "Cookie consent and privacy compliance",
        ],
        output: "A fully designed website with clean semantic HTML, modular CSS, optimized assets, and hosting configuration.",
      }),
    },
    {
      name: "chatbot",
      keywords: ["chatbot", "bot", "chat bot", "conversational", "assistant"],
      build: (ctx) => structured(ctx, {
        objective: `Build an intelligent ${ctx.techHint || "conversational"} chatbot with natural dialogue handling and context-aware responses.`,
        requirements: [
          "Natural language input parsing and intent detection",
          "Multi-turn conversation with context retention",
          "Predefined response flows for common queries",
          "Fallback handling for unrecognized inputs",
          "Conversation history and session management",
          "Typing indicators and smooth message animations",
        ],
        constraints: [
          "Response time under 500ms for predefined flows",
          "Graceful degradation when services are unavailable",
          "Conversation data privacy and secure storage",
          "Scalable architecture supporting concurrent sessions",
        ],
        edgeCases: [
          "User sends empty or nonsensical messages",
          "Rapid repeated messages and spam detection",
          "Session timeout and conversation recovery",
          "Multilingual input handling",
        ],
        output: "A working chatbot with conversation flow diagrams, integration points documented, and test scenarios.",
      }),
    },
    {
      name: "api",
      keywords: ["api", "rest api", "graphql", "backend", "server", "endpoint", "microservice"],
      build: (ctx) => structured(ctx, {
        objective: `Design and implement a ${ctx.techHint || "RESTful"} API with clean architecture, proper error handling, and comprehensive documentation.`,
        requirements: [
          "Resource-based endpoint design with proper HTTP methods",
          "Authentication and authorization middleware",
          "Request validation and sanitization",
          "Paginated responses for list endpoints",
          "Consistent error response format with status codes",
          "API versioning strategy",
        ],
        constraints: [
          "Follow REST conventions or GraphQL best practices",
          "Rate limiting to prevent abuse",
          "Database query optimization for common access patterns",
          "Structured logging for debugging and monitoring",
        ],
        edgeCases: [
          "Malformed request payloads",
          "Database connection failures and retry logic",
          "Concurrent modification conflicts (optimistic locking)",
          "Large payload handling and file upload limits",
        ],
        output: "A production-ready API with route documentation, database schema, authentication flow, and deployment config.",
      }),
    },
    {
      name: "debugging",
      keywords: ["bug", "fix", "debug", "error", "issue", "broken", "crash", "failing"],
      build: (ctx) => structured(ctx, {
        objective: `Systematically debug and resolve the described issue with a focus on root cause analysis and preventive measures.`,
        requirements: [
          "Step-by-step reproduction of the issue",
          "Root cause analysis with supporting evidence",
          "Proposed fix with code examples",
          "Verification steps to confirm the fix works",
          "Regression check for related functionality",
          "Documentation of the fix for future reference",
        ],
        constraints: [
          "Fix should not introduce new side effects",
          "Maintain backward compatibility",
          "Follow existing code style and patterns",
          "Include appropriate error handling at the fix point",
        ],
        edgeCases: [
          "Similar issues in related code paths",
          "Race conditions or timing-dependent failures",
          "Environment-specific behavior differences",
          "Data migration needs if schema changes are required",
        ],
        output: "A clear diagnosis, working fix with code, test cases covering the bug, and preventive recommendations.",
      }),
    },
    {
      name: "auth",
      keywords: ["auth", "login", "signup", "register", "authentication", "password", "oauth"],
      build: (ctx) => structured(ctx, {
        objective: `Implement a secure ${ctx.techHint || "full-stack"} authentication system with industry-standard security practices.`,
        requirements: [
          "Registration with email validation and password requirements",
          "Login with secure credential verification",
          "Password hashing using bcrypt or Argon2",
          "JWT or session-based token management",
          "Refresh token rotation for persistent sessions",
          "OAuth integration for social login providers",
        ],
        constraints: [
          "Passwords never stored in plain text",
          "Rate limiting on authentication endpoints",
          "HTTPS-only cookie flags for token storage",
          "CSRF protection for session-based auth",
        ],
        edgeCases: [
          "Account lockout after repeated failed attempts",
          "Password reset flow with expiring tokens",
          "Concurrent sessions across multiple devices",
          "Account deletion and data cleanup",
        ],
        output: "A secure auth system with registration, login, token management, password reset, and role-based access.",
      }),
    },
    {
      name: "database",
      keywords: ["database", "schema", "db", "sql", "data model", "migration", "orm"],
      build: (ctx) => structured(ctx, {
        objective: `Design an optimized ${ctx.techHint || "relational"} database schema with proper normalization, indexing, and data integrity.`,
        requirements: [
          "Normalized table design following 3NF principles",
          "Primary keys, foreign keys, and relationship mapping",
          "Proper data types and column constraints",
          "Strategic indexing for common query patterns",
          "Migration scripts for schema versioning",
          "Seed data for development and testing",
        ],
        constraints: [
          "Referential integrity enforced at database level",
          "Query performance targets for critical operations",
          "Consistent naming conventions across all tables",
          "Soft-delete support where business logic requires it",
        ],
        edgeCases: [
          "Cascading deletes and orphaned record prevention",
          "Concurrent write conflicts and locking strategy",
          "Large dataset pagination and cursor-based queries",
          "Schema evolution without data loss during migrations",
        ],
        output: "Complete schema definition with ER diagram, migration files, seed data, and query optimization notes.",
      }),
    },
    {
      name: "testing",
      keywords: ["test", "testing", "unit test", "e2e", "integration test", "jest", "cypress", "playwright"],
      build: (ctx) => structured(ctx, {
        objective: `Build a comprehensive ${ctx.techHint || ""} testing strategy with unit, integration, and end-to-end test coverage.`,
        requirements: [
          "Unit tests for all core business logic",
          "Integration tests for API endpoints and data flows",
          "End-to-end tests for critical user journeys",
          "Mock and fixture strategies for external dependencies",
          "Test data factories for consistent test setup",
          "Code coverage targets and reporting",
        ],
        constraints: [
          "Tests must run in under 2 minutes total",
          "No flaky tests — deterministic results required",
          "CI/CD pipeline integration with test gates",
          "Follow AAA pattern (Arrange, Act, Assert)",
        ],
        edgeCases: [
          "Boundary value testing for numeric inputs",
          "Empty/null input handling validation",
          "Timezone-dependent logic testing",
          "Network failure simulation in integration tests",
        ],
        output: "Complete test suite with coverage report, CI configuration, and testing best practices documentation.",
      }),
    },
    {
      name: "deployment",
      keywords: ["deploy", "deployment", "hosting", "ci/cd", "docker", "kubernetes", "devops"],
      build: (ctx) => structured(ctx, {
        objective: `Set up a production-grade ${ctx.techHint || "containerized"} deployment pipeline with monitoring and rollback capabilities.`,
        requirements: [
          "Containerized application using Docker",
          "CI/CD pipeline with automated build and test stages",
          "Environment-specific configuration management",
          "Health check endpoints and readiness probes",
          "Automated SSL certificate provisioning",
          "Log aggregation and monitoring dashboards",
        ],
        constraints: [
          "Zero-downtime deployments using rolling updates",
          "Infrastructure as code for reproducible environments",
          "Secrets management without hardcoded credentials",
          "Resource limits and auto-scaling policies",
        ],
        edgeCases: [
          "Failed deployment rollback procedures",
          "Database migration during deployment",
          "Traffic spike handling and auto-scaling triggers",
          "Multi-region deployment considerations",
        ],
        output: "Deployment configuration files, CI/CD pipeline definition, monitoring setup, and runbook documentation.",
      }),
    },
    {
      name: "mobile",
      keywords: ["mobile", "ios", "android", "react native", "flutter", "swift", "kotlin"],
      build: (ctx) => structured(ctx, {
        objective: `Build a ${ctx.techHint || "cross-platform"} mobile application with native performance, smooth UX, and offline capabilities.`,
        requirements: [
          "Clean navigation structure with tab/stack navigation",
          "Responsive layouts adapting to different screen sizes",
          "Local data storage and offline-first architecture",
          "Push notification integration",
          "Biometric authentication support",
          "App store submission-ready assets and metadata",
        ],
        constraints: [
          "Smooth 60fps animations and transitions",
          "Memory-efficient image loading and caching",
          "Battery-conscious background task management",
          "Platform-specific design guidelines compliance",
        ],
        edgeCases: [
          "Poor network connectivity and offline fallback",
          "Permission denial handling for camera, location, etc.",
          "App backgrounding and state restoration",
          "Deep linking and universal link handling",
        ],
        output: "A working mobile app with navigation, data layer, platform configs, and submission checklist.",
      }),
    },
  ];

  // ── Context extraction ────────────────────────────────────────
  // Pull useful hints from the user's prompt to personalize output.

  const TECH_HINTS = [
    { keywords: ["react", "next", "nextjs"], hint: "React-based" },
    { keywords: ["vue", "nuxt"], hint: "Vue.js-based" },
    { keywords: ["angular"], hint: "Angular-based" },
    { keywords: ["svelte", "sveltekit"], hint: "Svelte-based" },
    { keywords: ["node", "express"], hint: "Node.js/Express" },
    { keywords: ["python", "django", "flask", "fastapi"], hint: "Python-based" },
    { keywords: ["java", "spring"], hint: "Java/Spring" },
    { keywords: ["ruby", "rails"], hint: "Ruby on Rails" },
    { keywords: ["go", "golang"], hint: "Go-based" },
    { keywords: ["rust"], hint: "Rust-based" },
    { keywords: ["typescript"], hint: "TypeScript" },
    { keywords: ["flutter"], hint: "Flutter" },
    { keywords: ["react native"], hint: "React Native" },
    { keywords: ["swift"], hint: "Swift/iOS" },
    { keywords: ["kotlin"], hint: "Kotlin/Android" },
  ];

  /**
   * Extract contextual hints from the user's prompt.
   */
  function extractContext(text) {
    const lower = text.toLowerCase();
    const ctx = { original: text, techHint: null, purposeHint: null };

    // Detect tech stack
    for (const t of TECH_HINTS) {
      if (t.keywords.some((kw) => lower.includes(kw))) {
        ctx.techHint = t.hint;
        break;
      }
    }

    return ctx;
  }

  /**
   * Build a structured improved prompt from sections.
   */
  function structured(ctx, sections) {
    const lines = [];

    lines.push(`**Objective:** ${sections.objective}`);
    lines.push("");

    lines.push("**Functional Requirements:**");
    sections.requirements.forEach((r, i) => lines.push(`${i + 1}. ${r}`));
    lines.push("");

    lines.push("**Constraints:**");
    sections.constraints.forEach((c) => lines.push(`- ${c}`));
    lines.push("");

    lines.push("**Edge Cases to Handle:**");
    sections.edgeCases.forEach((e) => lines.push(`- ${e}`));
    lines.push("");

    lines.push(`**Expected Output:** ${sections.output}`);

    // Prefix with the user's original intent
    const header = `${capitalize(ctx.original.trim())}.\n\n`;
    return header + lines.join("\n");
  }

  // ── Public API ────────────────────────────────────────────────

  /**
   * Improve a raw prompt using dynamic template matching.
   *
   * @param {string} original — The user's raw prompt text.
   * @returns {{ original: string, improved: string, template: string }}
   */
  function improve(original) {
    const trimmed = original.trim();
    const lower = trimmed.toLowerCase();
    const ctx = extractContext(trimmed);

    BuildEngine.log("Using dynamic prompt transformation");

    // Match a template
    for (const template of TEMPLATES) {
      const matched = template.keywords.some((kw) => lower.includes(kw));
      if (matched) {
        return {
          original: trimmed,
          improved: template.build(ctx),
          template: template.name,
        };
      }
    }

    // Fallback — generic structured template
    return {
      original: trimmed,
      improved: buildGenericImprovement(ctx),
      template: "generic",
    };
  }

  /**
   * Generic fallback when no specific template matches.
   */
  function buildGenericImprovement(ctx) {
    return structured(ctx, {
      objective: `${capitalize(ctx.original.trim())} with clear requirements, well-defined scope, and production-quality implementation.`,
      requirements: [
        "Define the core features and user-facing functionality",
        "Specify the tech stack and development tools",
        "Implement user input validation and error handling",
        "Design a clean, modular folder and code structure",
        "Include responsive and accessible UI considerations",
        "Plan for testing, logging, and deployment",
      ],
      constraints: [
        "Follow established best practices for the chosen stack",
        "Write clean, readable, and maintainable code",
        "Ensure cross-browser or cross-platform compatibility",
        "Optimize for performance and minimal load times",
      ],
      edgeCases: [
        "Empty or invalid user inputs",
        "Network failures and timeout handling",
        "Concurrent user actions and state management",
        "Graceful degradation on older platforms or browsers",
      ],
      output: "Complete implementation with clean code, documentation, test coverage, and deployment instructions.",
    });
  }

  /**
   * Ensure the first character is uppercase.
   */
  function capitalize(text) {
    if (!text) return text;
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  return { improve };
})();

/**
 * Build Engine — Prompt Scorer
 *
 * Analyzes raw prompt quality and returns a score with
 * feedback on what's missing. Used by the preview panel.
 */
const PromptScorer = (() => {

  const CRITERIA = [
    { name: "Tech stack",       keywords: ["react", "vue", "angular", "node", "python", "java", "go", "rust", "next", "express", "django", "flask", "typescript", "swift", "kotlin", "flutter", "svelte"] },
    { name: "Constraints",      keywords: ["must", "should", "constraint", "limit", "require", "only", "no more than", "within", "under", "at least", "maximum", "minimum"] },
    { name: "Edge cases",       keywords: ["edge case", "error", "fail", "fallback", "timeout", "empty", "invalid", "null", "undefined", "offline", "concurrent"] },
    { name: "User roles",       keywords: ["admin", "user", "role", "permission", "auth", "login", "viewer", "editor", "owner", "moderator"] },
    { name: "Architecture",     keywords: ["architecture", "structure", "pattern", "module", "component", "service", "layer", "microservice", "monolith", "mvc", "api"] },
    { name: "UI/UX details",    keywords: ["responsive", "mobile", "desktop", "layout", "theme", "dark mode", "accessibility", "animation", "navigation", "modal"] },
    { name: "Data handling",    keywords: ["database", "schema", "model", "query", "cache", "storage", "migration", "seed", "orm", "sql", "nosql"] },
    { name: "Testing strategy", keywords: ["test", "unit test", "e2e", "integration", "coverage", "mock", "fixture", "jest", "cypress", "playwright"] },
    { name: "Security",         keywords: ["security", "auth", "token", "jwt", "csrf", "xss", "encryption", "hash", "sanitize", "validate", "https"] },
    { name: "Deployment",       keywords: ["deploy", "docker", "ci/cd", "hosting", "env", "production", "staging", "build", "pipeline", "kubernetes"] },
  ];

  /**
   * Score a prompt from 0–10 and list missing areas.
   *
   * @param {string} text — Raw prompt text.
   * @returns {{ score: number, maxScore: number, missing: string[], present: string[] }}
   */
  function score(text) {
    const lower = text.toLowerCase();
    const wordCount = text.trim().split(/\s+/).length;
    const present = [];
    const missing = [];

    for (const criterion of CRITERIA) {
      const found = criterion.keywords.some((kw) => lower.includes(kw));
      if (found) present.push(criterion.name);
      else missing.push(criterion.name);
    }

    // Base score: criteria matches (0–10)
    let rawScore = present.length;

    // Bonus for length / detail
    if (wordCount >= 20) rawScore = Math.min(10, rawScore + 1);
    if (wordCount >= 50) rawScore = Math.min(10, rawScore + 1);

    // Penalty for very short prompts
    if (wordCount < 5) rawScore = Math.max(1, rawScore - 2);
    else if (wordCount < 10) rawScore = Math.max(1, rawScore - 1);

    const finalScore = Math.max(1, Math.min(10, rawScore));

    return {
      score: finalScore,
      maxScore: 10,
      missing: missing.slice(0, 5), // Show top 5 missing items
      present,
    };
  }

  return { score };
})();
