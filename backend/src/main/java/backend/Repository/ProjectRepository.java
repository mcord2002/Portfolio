package backend.Repository;

import backend.Model.ProjectModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectRepository extends JpaRepository<ProjectModel, Long> {
    List<ProjectModel> findByFeaturedTrue();
    List<ProjectModel> findAllByOrderByCreatedAtDesc();
}
