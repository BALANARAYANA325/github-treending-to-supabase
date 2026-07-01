export type PipelineState =
  | "DISCOVERED"
  | "NORMALIZED"
  | "SCORED"
  | "RESEARCH_READY"
  | "RESEARCH_COMPILED"
  | "SCRIPT_READY"
  | "SCRIPT_APPROVED"
  | "READY_TO_PUBLISH"
  | "PUBLISHED"
  | "ARCHIVED"
  | "FAILED";

export interface Topic {
  id: string;
  canonical_title: string;
  slug: string;
  category: string;
  status: PipelineState;
  created_at: string;
}

export interface ResearchVersion {
  id: string;
  topic_id: string;
  version: number;
  research_json: Record<string, unknown>;
}

export interface ScriptVersion {
  id: string;
  topic_id: string;
  version: number;
  master_json: Record<string, unknown>;
}
