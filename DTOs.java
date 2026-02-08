package com.graph.search.api;

import com.graph.search.*;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.*;

// Node Data Transfer Object
public class NodeDTO {
    private String id;
    private float x;
    private float y;
    private String label;

    public NodeDTO(Node node) {
        this.id = node.getData();
        this.x = node.getX();
        this.y = node.getY();
        this.label = node.getData();
    }

    // Getters and setters
    public String getId() { return id; }
    public float getX() { return x; }
    public float getY() { return y; }
    public String getLabel() { return label; }
}

// Edge Data Transfer Object
class EdgeDTO {
    private String from;
    private String to;
    private float weight;
    private String description;

    public EdgeDTO(Edge edge, Graph graph) {
        this.from = graph.getNodeNameByIndex(edge.from);
        this.to = graph.getNodeNameByIndex(edge.to);
        this.weight = edge.weight;
        this.description = edge.description;
    }

    public String getFrom() { return from; }
    public String getTo() { return to; }
    public float getWeight() { return weight; }
    public String getDescription() { return description; }
}

// Search Request DTO
class SearchRequest {
    private String startNode;
    private String goalNode;
    private String mode; // "DFS", "BFS", "DFS_ALL_PATHS"
    private boolean hillClimbing;
    private boolean beamSearch;
    private boolean branchAndBound;

    // Getters and setters
    public String getStartNode() { return startNode; }
    public void setStartNode(String startNode) { this.startNode = startNode; }
    public String getGoalNode() { return goalNode; }
    public void setGoalNode(String goalNode) { this.goalNode = goalNode; }
    public String getMode() { return mode; }
    public void setMode(String mode) { this.mode = mode; }
    public boolean isHillClimbing() { return hillClimbing; }
    public void setHillClimbing(boolean hillClimbing) { this.hillClimbing = hillClimbing; }
    public boolean isBeamSearch() { return beamSearch; }
    public void setBeamSearch(boolean beamSearch) { this.beamSearch = beamSearch; }
    public boolean isBranchAndBound() { return branchAndBound; }
    public void setBranchAndBound(boolean branchAndBound) { this.branchAndBound = branchAndBound; }
}

// Step Info DTO
class StepInfoDTO {
    private String result;
    private EdgeDTO edge;
    private List<String> pathNames;
    private int enqueuingCount;
    private int queueLength;
    private int pathsFoundCount;

    public StepInfoDTO(StepInfo info, Graph graph) {
        this.result = info.getResult().toString();
        if (info.getEdge() != null) {
            this.edge = new EdgeDTO(info.getEdge(), graph);
        }
        this.pathNames = info.getPathNames();
        this.enqueuingCount = info.getEnqueuingCount();
        this.queueLength = info.getQueueLength();
        this.pathsFoundCount = info.getPathsFoundCount();
    }

    public String getResult() { return result; }
    public EdgeDTO getEdge() { return edge; }
    public List<String> getPathNames() { return pathNames; }
    public int getEnqueuingCount() { return enqueuingCount; }
    public int getQueueLength() { return queueLength; }
    public int getPathsFoundCount() { return pathsFoundCount; }
}

// Search Status DTO
class SearchStatusDTO {
    private int enqueuingCount;
    private int queueLength;
    private int pathsFoundCount;

    public SearchStatusDTO(int enqueuingCount, int queueLength, int pathsFoundCount) {
        this.enqueuingCount = enqueuingCount;
        this.queueLength = queueLength;
        this.pathsFoundCount = pathsFoundCount;
    }

    public int getEnqueuingCount() { return enqueuingCount; }
    public int getQueueLength() { return queueLength; }
    public int getPathsFoundCount() { return pathsFoundCount; }
}
