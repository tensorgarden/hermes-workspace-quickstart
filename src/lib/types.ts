export type AuditSignal =
  | "developer-prompt"
  | "agent-tool-call"
  | "network-request"
  | "untrusted-source"
  | "canonical-path-check"
  | "team-project-attribution"
  | "credential-access"
  | "credential-lifecycle"
  | "action-approval"
  | "intent-policy-gate"
  | "delegation-boundary"
  | "extension-install-review"
  | "tool-schema-integrity"
  | "tool-output-validation"
  | "mcp-server-exposure"
  | "memory-write"
  | "audit-log-integrity"
  | "execution-budget"
  | "sandbox-isolation";

export interface AuditTrailVerificationEntry {
  id: string;
  expectedHash: string;
  observedHash: string;
  expectedPreviousHash: string;
  observedPreviousHash: string;
}

export interface AuditTrailVerification {
  method: "sha-256-hash-chain";
  anchor: string;
  entries: AuditTrailVerificationEntry[];
}

export interface WorkspaceSafetyControl {
  title: string;
  description: string;
  evidence: string;
  auditSignals: AuditSignal[];
  verification?: AuditTrailVerification;
}

export interface NetworkEgressPolicy {
  allowedDestinations: string[];
  reviewTriggers: string[];
  approvalOwner: string;
  approvalRequiredFor: string[];
  reviewSlaHours: number;
  evidence: string;
}

export type WorkspacePolicyStatus = "in-sync" | "review-required";

export interface WorkspacePolicyReview {
  status: WorkspacePolicyStatus;
  baselineVersion: string;
  lastReviewedAt: string;
  reviewOwner: string;
  driftReason?: string;
}

export interface WorkspaceConfig {
  name: string;
  description: string;
  provider: string;
  model: string;
  skills: string[];
  memory: boolean;
  cron: string[];
  plugins: string[];
  toolAllowlist?: string[];
  networkEgressPolicy: NetworkEgressPolicy;
  policyReview: WorkspacePolicyReview;
  safetyControls: WorkspaceSafetyControl[];
}

export interface SkillDefinition {
  name: string;
  description: string;
  category: "productivity" | "development" | "data" | "communication";
  tools: string[];
  triggers: string[];
}

export interface AgentProfile {
  name: string;
  description: string;
  systemPrompt: string;
  skills: string[];
  provider: string;
  model: string;
  temperature: number;
  maxTokens: number;
}

export interface ProviderConfig {
  name: string;
  type: "local" | "cloud";
  endpoint: string;
  models: string[];
  requiresApiKey: boolean;
  secretHandling: "none" | "environment-variable" | "runtime-injection";
  securityNotes: string[];
  setupCommand: string;
}

export interface MCPServerConfig {
  name: string;
  type: "stdio" | "sse" | "http";
  command: string;
  args?: string[];
  environment?: Record<string, string>;
  timeoutSeconds: number;
  tools: string[];
  securityBoundary: "localhost" | "authenticated-private" | "public";
  errorRecovery: {
    maxRetries: number;
    retryDelayMs: number;
    requiresManualRestart: boolean;
  };
  runtimeRequirements?: string[];
}
