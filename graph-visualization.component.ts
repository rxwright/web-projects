import { Component, OnInit, OnDestroy } from '@angular/core';
import { GraphService } from '../services/graph.service';
import { Node, Edge, StepInfo, SearchRequest, SearchStatus } from '../models/graph.models';
import { interval, Subject, Subscription } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-graph-visualization',
  templateUrl: './graph-visualization.component.html',
  styleUrls: ['./graph-visualization.component.scss']
})
export class GraphVisualizationComponent implements OnInit, OnDestroy {

  // Graph data
  nodes: Node[] = [];
  edges: Edge[] = [];

  // Search state
  startNode: string = '00';
  goalNode: string = '21';
  searchMode: string = 'DFS';
  hillClimbing: boolean = false;
  beamSearch: boolean = false;
  branchAndBound: boolean = false;

  // Animation state
  isRunning: boolean = false;
  isPaused: boolean = false;
  speedMs: number = 100;

  // Search statistics
  enqueuingCount: number = 0;
  queueLength: number = 0;
  pathsFoundCount: number = 0;

  // Visualization state
  highlightedEdges: Map<string, string> = new Map();
  highlightedPath: string[] = [];

  // Private
  private destroy$ = new Subject<void>();
  private animationSubscription?: Subscription;

  // PrimeNG dropdowns
  searchModes = [
    { label: 'Depth First Search', value: 'DFS' },
    { label: 'Breadth First Search', value: 'BFS' },
    { label: 'All Paths (DFS)', value: 'DFS_ALL_PATHS' }
  ];

  constructor(private graphService: GraphService) {}

  ngOnInit(): void {
    this.loadGraph();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.stopAnimation();
  }

  loadGraph(): void {
    this.graphService.getNodes().subscribe(nodes => {
      this.nodes = nodes;
    });

    this.graphService.getEdges().subscribe(edges => {
      this.edges = edges;
    });
  }

  onStartSearch(): void {
    const request: SearchRequest = {
      startNode: this.startNode,
      goalNode: this.goalNode,
      mode: this.searchMode,
      hillClimbing: this.hillClimbing,
      beamSearch: this.beamSearch,
      branchAndBound: this.branchAndBound
    };

    this.graphService.startSearch(request).subscribe(() => {
      this.isRunning = true;
      this.startAnimation();
    });
  }

  onStopSearch(): void {
    this.stopAnimation();
    this.isRunning = false;
  }

  onResetSearch(): void {
    this.stopAnimation();
    this.isRunning = false;
    this.highlightedEdges.clear();
    this.highlightedPath = [];

    this.graphService.resetSearch().subscribe(() => {
      this.enqueuingCount = 0;
      this.queueLength = 0;
      this.pathsFoundCount = 0;
    });
  }

  private startAnimation(): void {
    this.animationSubscription = interval(this.speedMs)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.executeStep();
      });
  }

  private stopAnimation(): void {
    if (this.animationSubscription) {
      this.animationSubscription.unsubscribe();
      this.animationSubscription = undefined;
    }
  }

  private executeStep(): void {
    this.graphService.executeStep().subscribe(stepInfo => {
      this.updateVisualization(stepInfo);
      this.updateStatistics(stepInfo);

      // Stop if search is finished
      if (stepInfo.result === 'FOUND_PATH' || 
          stepInfo.result === 'NO_PATH' ||
          stepInfo.result === 'FOUND_ALL_PATHS') {
        this.onStopSearch();
      }
    });
  }

  private updateVisualization(stepInfo: StepInfo): void {
    if (stepInfo.edge) {
      const color = this.getEdgeColor(stepInfo.result);
      const edgeKey = `${stepInfo.edge.from}-${stepInfo.edge.to}`;
      this.highlightedEdges.set(edgeKey, color);
    }

    if (stepInfo.pathNames && stepInfo.pathNames.length > 0) {
      this.highlightedPath = stepInfo.pathNames;
    }
  }

  private updateStatistics(stepInfo: StepInfo): void {
    this.enqueuingCount = stepInfo.enqueuingCount;
    this.queueLength = stepInfo.queueLength;
    this.pathsFoundCount = stepInfo.pathsFoundCount;
  }

  private getEdgeColor(result: string): string {
    switch (result) {
      case 'ADVANCED': return '#ff0000'; // red
      case 'BACKTRACKED': return '#0000ff'; // blue
      case 'FOUND_PATH': return '#00ff00'; // green
      default: return '#808080'; // gray
    }
  }

  onNodeClick(nodeId: string): void {
    // Toggle between setting start and goal nodes
    if (!this.isRunning) {
      if (!this.startNode) {
        this.startNode = nodeId;
      } else if (!this.goalNode) {
        this.goalNode = nodeId;
      }
    }
  }

  getNodeColor(nodeId: string): string {
    if (nodeId === this.startNode) return '#00ff00'; // green
    if (nodeId === this.goalNode) return '#ff0000'; // red
    return '#d3d3d3'; // light gray
  }
}
