package com.graph.search.api;

import com.graph.search.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.*;

@RestController
@RequestMapping("/api/graph")
@CrossOrigin(origins = "http://localhost:4200")
public class GraphSearchController {

    private Graph graph;
    private SearchFacade search;
    private SearchMatrix searchMatrix;

    public GraphSearchController() {
        // Initialize graph
        this.graph = new Graph(25);
        MapMaker mapMaker = new MapMaker();
        mapMaker.buildGraph(graph);

        // Initialize search
        this.searchMatrix = new SearchMatrix(graph);
        this.search = new SearchFacade(searchMatrix);
    }

    @GetMapping("/nodes")
    public ResponseEntity<List<NodeDTO>> getNodes() {
        List<NodeDTO> nodeDTOs = new ArrayList<>();
        for (Node node : graph.getNodes()) {
            nodeDTOs.add(new NodeDTO(node));
        }
        return ResponseEntity.ok(nodeDTOs);
    }

    @GetMapping("/edges")
    public ResponseEntity<List<EdgeDTO>> getEdges() {
        List<EdgeDTO> edgeDTOs = new ArrayList<>();
        for (Edge edge : graph.getEdges()) {
            edgeDTOs.add(new EdgeDTO(edge, graph));
        }
        return ResponseEntity.ok(edgeDTOs);
    }

    @PostMapping("/search/start")
    public ResponseEntity<String> startSearch(@RequestBody SearchRequest request) {
        try {
            search.setStartNode(request.getStartNode());
            search.setGoalNode(request.getGoalNode());
            search.setMode(SearchMatrix.SearchMode.valueOf(request.getMode()));
            search.setHillClimbing(request.isHillClimbing());
            search.setBeamSearch(request.isBeamSearch());
            search.setBranchAndBound(request.isBranchAndBound());
            search.startSearch();
            return ResponseEntity.ok("Search started");
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/search/step")
    public ResponseEntity<StepInfoDTO> executeStep() {
        StepInfo info = search.step();
        return ResponseEntity.ok(new StepInfoDTO(info, graph));
    }

    @PostMapping("/search/reset")
    public ResponseEntity<String> resetSearch() {
        search.reset();
        return ResponseEntity.ok("Search reset");
    }

    @GetMapping("/search/status")
    public ResponseEntity<SearchStatusDTO> getSearchStatus() {
        return ResponseEntity.ok(new SearchStatusDTO(
            search.getEnqueuingCount(),
            search.getQueueLength(),
            search.getPathsFoundCount()
        ));
    }
}
