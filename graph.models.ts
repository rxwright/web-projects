export interface Node {
  id: string;
  x: number;
  y: number;
  label: string;
}

export interface Edge {
  from: string;
  to: string;
  weight: number;
  description: string;
}

export interface SearchRequest {
  startNode: string;
  goalNode: string;
  mode: string;
  hillClimbing: boolean;
  beamSearch: boolean;
  branchAndBound: boolean;
}

export interface StepInfo {
  result: string;
  edge: Edge | null;
  pathNames: string[];
  enqueuingCount: number;
  queueLength: number;
  pathsFoundCount: number;
}
