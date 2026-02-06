package backend.Controller;

import backend.Model.ServiceModel;
import backend.Repository.ServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "http://localhost:3000")
public class ServiceController {

    @Autowired
    private ServiceRepository serviceRepository;

    // Get all active services (public)
    @GetMapping
    public ResponseEntity<List<ServiceModel>> getAllServices() {
        try {
            List<ServiceModel> services = serviceRepository.findByActiveTrue();
            return ResponseEntity.ok(services);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // Get all services including inactive (admin)
    @GetMapping("/all")
    public ResponseEntity<List<ServiceModel>> getAllServicesAdmin() {
        try {
            List<ServiceModel> services = serviceRepository.findAll();
            return ResponseEntity.ok(services);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // Create service (admin only)
    @PostMapping
    public ResponseEntity<?> createService(@RequestBody ServiceModel service) {
        try {
            ServiceModel savedService = serviceRepository.save(service);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedService);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error creating service: " + e.getMessage()));
        }
    }

    // Update service (admin only)
    @PutMapping("/{id}")
    public ResponseEntity<?> updateService(@PathVariable Long id, @RequestBody ServiceModel serviceUpdate) {
        try {
            Optional<ServiceModel> serviceOpt = serviceRepository.findById(id);
            if (serviceOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Service not found"));
            }
            
            ServiceModel service = serviceOpt.get();
            service.setTitle(serviceUpdate.getTitle());
            service.setDescription(serviceUpdate.getDescription());
            service.setIcon(serviceUpdate.getIcon());
            service.setActive(serviceUpdate.isActive());
            
            ServiceModel updated = serviceRepository.save(service);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error updating service: " + e.getMessage()));
        }
    }

    // Delete service (admin only)
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteService(@PathVariable Long id) {
        try {
            if (!serviceRepository.existsById(id)) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Service not found"));
            }
            
            serviceRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("message", "Service deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error deleting service: " + e.getMessage()));
        }
    }
}
