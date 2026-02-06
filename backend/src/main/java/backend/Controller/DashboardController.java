package backend.Controller;

import backend.Repository.MessageRepository;
import backend.Repository.ProjectRepository;
import backend.Repository.ServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:3000")
public class DashboardController {

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private ServiceRepository serviceRepository;

    @Autowired
    private MessageRepository messageRepository;

    // Get dashboard statistics
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getDashboardStats() {
        try {
            Map<String, Object> stats = new HashMap<>();
            
            stats.put("totalProjects", projectRepository.count());
            stats.put("totalServices", serviceRepository.count());
            stats.put("totalMessages", messageRepository.count());
            stats.put("unreadMessages", messageRepository.countByIsReadFalse());
            
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("error", "Error fetching stats"));
        }
    }
}
