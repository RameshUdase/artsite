package com.artplatform.repository;

import com.artplatform.entity.Artwork;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface ArtworkRepository extends JpaRepository<Artwork, Long> {
    
    Page<Artwork> findByAvailableTrue(Pageable pageable);
    
    Page<Artwork> findByCategory(Artwork.Category category, Pageable pageable);
    
    Page<Artwork> findByMedium(Artwork.Medium medium, Pageable pageable);
    
    Page<Artwork> findByArtistId(Long artistId, Pageable pageable);
    
    Page<Artwork> findByFeaturedTrue(Pageable pageable);
    
    @Query("SELECT a FROM Artwork a WHERE a.available = true AND " +
           "(LOWER(a.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(a.description) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    Page<Artwork> searchByKeyword(@Param("keyword") String keyword, Pageable pageable);
    
    @Query("SELECT a FROM Artwork a WHERE a.available = true AND a.price BETWEEN :minPrice AND :maxPrice")
    Page<Artwork> findByPriceRange(@Param("minPrice") BigDecimal minPrice, 
                                   @Param("maxPrice") BigDecimal maxPrice, 
                                   Pageable pageable);
    
    @Query("SELECT a FROM Artwork a WHERE a.available = true ORDER BY a.createdAt DESC")
    Page<Artwork> findLatestArtworks(Pageable pageable);
    
    @Query("SELECT a FROM Artwork a WHERE a.available = true ORDER BY " +
           "(SELECT AVG(r.rating) FROM Review r WHERE r.artwork = a) DESC")
    Page<Artwork> findTopRatedArtworks(Pageable pageable);
}
