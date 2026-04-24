export interface Hierarchy {
  root: string;
  tree: object;
  depth?: number;
  has_cycle?: boolean;
}

export interface Summary {
  total_trees: number;
  total_cycles: number;
  largest_tree_root: string;
}

export interface ApiResponse {
  user_id: string;
  email_id: string;
  college_roll_number: string;
  invalid_entries: string[];
  duplicate_edges: string[];
  hierarchies: Hierarchy[];
  summary: Summary;
}