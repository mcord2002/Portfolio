package backend.Controller;

import backend.Model.TestimonialModel;
import backend.Repository.TestimonialRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/testimonials")
@CrossOrigin(origins = "http://localhost:3000")
public class TestimonialController {

    @Autowired
    private TestimonialRepository testimonialRepository;

    // Get all active testimonials (public)
    @GetMapping
    public ResponseEntity<List<TestimonialModel>> getAllTestimonials() {
        try {
            List<TestimonialModel> testimonials = testimonialRepository.findByActiveTrue();
            return ResponseEntity.ok(testimonials);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // Get all testimonials including inactive (admin)
    @GetMapping("/all")
    public ResponseEntity<List<TestimonialModel>> getAllTestimonialsAdmin() {
        try {
            List<TestimonialModel> testimonials = testimonialRepository.findAll();
            return ResponseEntity.ok(testimonials);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // Create testimonial (admin only)
    @PostMapping
    public ResponseEntity<?> createTestimonial(@RequestBody TestimonialModel testimonial) {
        try {
            TestimonialModel savedTestimonial = testimonialRepository.save(testimonial);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedTestimonial);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error creating testimonial: " + e.getMessage()));
        }
    }

    // Update testimonial (admin only)
    @PutMapping("/{id}")
    public ResponseEntity<?> updateTestimonial(@PathVariable Long id, @RequestBody TestimonialModel testimonialUpdate) {
        try {
            Optional<TestimonialModel> testimonialOpt = testimonialRepository.findById(id);
            if (testimonialOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Testimonial not found"));
            }
            
            TestimonialModel testimonial = testimonialOpt.get();
            testimonial.setClientName(testimonialUpdate.getClientName());
            testimonial.setClientRole(testimonialUpdate.getClientRole());
            testimonial.setFeedback(testimonialUpdate.getFeedback());
            testimonial.setAvatarUrl(testimonialUpdate.getAvatarUrl());
            testimonial.setRating(testimonialUpdate.getRating());
            testimonial.setActive(testimonialUpdate.isActive());
            
            TestimonialModel updated = testimonialRepository.save(testimonial);
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error updating testimonial: " + e.getMessage()));
        }
    }

    // Delete testimonial (admin only)
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTestimonial(@PathVariable Long id) {
        try {
            if (!testimonialRepository.existsById(id)) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Testimonial not found"));
            }
            
            testimonialRepository.deleteById(id);
            return ResponseEntity.ok(Map.of("message", "Testimonial deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Error deleting testimonial: " + e.getMessage()));
        }
    }
}
