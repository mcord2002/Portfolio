package backend.Repository;

import backend.Model.TestimonialModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TestimonialRepository extends JpaRepository<TestimonialModel, Long> {
    List<TestimonialModel> findByActiveTrue();
}
