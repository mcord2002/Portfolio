package backend.Controller;

import backend.Model.AdminModel;
import backend.Repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:3000")
public class AdminController {

    @Autowired
    private AdminRepository adminRepository;

    // Register Admin (First time setup)
    @PostMapping("/register")
    public ResponseEntity<?> registerAdmin(@RequestBody AdminModel admin) {
        try {
            if (adminRepository.existsByEmail(admin.getEmail())) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body(Map.of("error", "Email already exists"));
            }
            
            // In production, hash the password!
            // admin.setPassword(passwordEncoder.encode(admin.getPassword()));
            
            AdminModel savedAdmin = adminRepository.save(admin);
            savedAdmin.setPassword(null); // Don't send password back
            
            return ResponseEntity.status(HttpStatus.CREATED).body(savedAdmin);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error creating admin: " + e.getMessage()));
        }
    }

    // Login
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        try {
            String email = credentials.get("email");
            String password = credentials.get("password");
            
            Optional<AdminModel> adminOpt = adminRepository.findByEmail(email);
            
            if (adminOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(Map.of("error", "Invalid credentials"));
            }
            
            AdminModel admin = adminOpt.get();
            
            // In production, use passwordEncoder.matches()
            if (!admin.getPassword().equals(password)) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(Map.of("error", "Invalid credentials"));
            }
            
            // Create response
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Login successful");
            response.put("admin", Map.of(
                "id", admin.getId(),
                "name", admin.getName(),
                "email", admin.getEmail()
            ));
            // In production, generate and return JWT token here
            response.put("token", "temp-token-" + admin.getId());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error during login: " + e.getMessage()));
        }
    }

    // Get Profile
    @GetMapping("/profile/{id}")
    public ResponseEntity<?> getProfile(@PathVariable Long id) {
        try {
            Optional<AdminModel> admin = adminRepository.findById(id);
            if (admin.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Admin not found"));
            }
            
            AdminModel adminData = admin.get();
            adminData.setPassword(null); // Don't send password
            
            return ResponseEntity.ok(adminData);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error fetching profile: " + e.getMessage()));
        }
    }

    // Update Profile
    @PutMapping("/profile/{id}")
    public ResponseEntity<?> updateProfile(@PathVariable Long id, @RequestBody AdminModel adminUpdate) {
        try {
            Optional<AdminModel> adminOpt = adminRepository.findById(id);
            if (adminOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Admin not found"));
            }
            
            AdminModel admin = adminOpt.get();
            admin.setName(adminUpdate.getName());
            admin.setBio(adminUpdate.getBio());
            admin.setSkills(adminUpdate.getSkills());
            admin.setLinkedin(adminUpdate.getLinkedin());
            admin.setGithub(adminUpdate.getGithub());
            admin.setWhatsapp(adminUpdate.getWhatsapp());
            if (adminUpdate.getProfileImage() != null) {
                admin.setProfileImage(adminUpdate.getProfileImage());
            }
            
            AdminModel updated = adminRepository.save(admin);
            updated.setPassword(null);
            
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error updating profile: " + e.getMessage()));
        }
    }

    // Get public profile (for portfolio page)
    @GetMapping("/public")
    public ResponseEntity<?> getPublicProfile() {
        try {
            // Get the first admin (assuming single admin)
            Optional<AdminModel> adminOpt = adminRepository.findAll().stream().findFirst();
            
            if (adminOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "No profile found"));
            }
            
            AdminModel admin = adminOpt.get();
            admin.setPassword(null);
            
            return ResponseEntity.ok(admin);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error fetching public profile: " + e.getMessage()));
        }
    }
}
