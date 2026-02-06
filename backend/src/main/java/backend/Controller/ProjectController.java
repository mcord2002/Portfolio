package backend.Controller;

import backend.Model.ProjectModel;
import backend.Repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "http://localhost:3000")
public class ProjectController {

    @Autowired
    private ProjectRepository projectRepository;

    // Get all projects (public)
    @GetMapping
    public ResponseEntity<List<ProjectModel>> getAllProjects() {
        try {
            List<ProjectModel> projects = projectRepository.findAllByOrderByCreatedAtDesc();
            return ResponseEntity.ok(projects);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // Get featured projects
    @GetMapping("/featured")
    public ResponseEntity<List<ProjectModel>> getFeaturedProjects() {
        try {
            List<ProjectModel> projects = projectRepository.findByFeaturedTrue();
            return ResponseEntity.ok(projects);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // Get single project
    @GetMapping("/{id}")
    public ResponseEntity<?> getProject(@PathVariable Long id) {
        try {
            Optional<ProjectModel> project = projectRepository.findById(id);
            if (project.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Project not found"));
            }
            return ResponseEntity.ok(project.get());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error fetching project"));
        }
    }

    // Create project (admin only)
    @PostMapping
    public ResponseEntity<?> createProject(@RequestBody ProjectModel project) {
        try {
            ProjectModel savedProject = projectRepository.save(project);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedProject);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error creating project: " + e.getMessage()));
        }
    }

    // Update project (admin only)
    @PutMapping("/{id}")
    public ResponseEntity<?> updateProject(@PathVariable Long id, @RequestBody ProjectModel projectUpdate) {
        try {
            Optional<ProjectModel> projectOpt = projectRepository.findById(id);
            if (projectOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Project not found"));
            }
            
            ProjectModel project = projectOpt.get();
            project.setTitle(projectUpdate.getTitle());
            project.setDescription(projectUpdate.getDescription());
            project.setProblem(projectUpdate.getProblem());
            project.setSolution(projectUpdate.getSolution());
            project.setTechStack(projectUpdate.getTechStack());
            project.setLiveDemo(projectUpdate.getLiveDemo());
            project.setGithubLink(projectUpdate.getGithubLink());
            project.setImageUrl(projectUpdate.getImageUrl());
            project.setFeatured(projectUpdate.isFeatured());
            
            ProjectModel updated = projectRepository.save(project);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error updating project: " + e.getMessage()));
        }
    }

    // Delete project (admin only)
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteProject(@PathVariable Long id) {
        try {
            if (!projectRepository.existsById(id)) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Project not found"));
            }
            
            projectRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("message", "Project deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error deleting project: " + e.getMessage()));
        }
    }
}
