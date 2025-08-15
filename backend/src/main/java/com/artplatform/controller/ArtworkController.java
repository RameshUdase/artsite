package com.artplatform.controller;

import com.artplatform.entity.Artwork;
import com.artplatform.service.ArtworkService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/artworks")
@CrossOrigin(origins = "http://localhost:3000")
public class ArtworkController {
    
    @Autowired
    private ArtworkService artworkService;
    
    @GetMapping
    public ResponseEntity<Page<Artwork>> getAllArtworks(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        Page<Artwork> artworks = artworkService.getAllArtworks(page, size);
        return ResponseEntity.ok(artworks);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Artwork> getArtworkById(@PathVariable Long id) {
        return artworkService.getArtworkById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/search")
    public ResponseEntity<Page<Artwork>> searchArtworks(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        Page<Artwork> artworks = artworkService.searchArtworks(keyword, page, size);
        return ResponseEntity.ok(artworks);
    }
    
    @GetMapping("/category/{category}")
    public ResponseEntity<Page<Artwork>> getArtworksByCategory(
            @PathVariable Artwork.Category category,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        Page<Artwork> artworks = artworkService.getArtworksByCategory(category, page, size);
        return ResponseEntity.ok(artworks);
    }
    
    @GetMapping("/medium/{medium}")
    public ResponseEntity<Page<Artwork>> getArtworksByMedium(
            @PathVariable Artwork.Medium medium,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        Page<Artwork> artworks = artworkService.getArtworksByMedium(medium, page, size);
        return ResponseEntity.ok(artworks);
    }
    
    @GetMapping("/price-range")
    public ResponseEntity<Page<Artwork>> getArtworksByPriceRange(
            @RequestParam BigDecimal minPrice,
            @RequestParam BigDecimal maxPrice,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        Page<Artwork> artworks = artworkService.getArtworksByPriceRange(minPrice, maxPrice, page, size);
        return ResponseEntity.ok(artworks);
    }
    
    @GetMapping("/featured")
    public ResponseEntity<Page<Artwork>> getFeaturedArtworks(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        Page<Artwork> artworks = artworkService.getFeaturedArtworks(page, size);
        return ResponseEntity.ok(artworks);
    }
    
    @GetMapping("/latest")
    public ResponseEntity<Page<Artwork>> getLatestArtworks(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        Page<Artwork> artworks = artworkService.getLatestArtworks(page, size);
        return ResponseEntity.ok(artworks);
    }
    
    @GetMapping("/top-rated")
    public ResponseEntity<Page<Artwork>> getTopRatedArtworks(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        Page<Artwork> artworks = artworkService.getTopRatedArtworks(page, size);
        return ResponseEntity.ok(artworks);
    }
    
    @GetMapping("/categories")
    public ResponseEntity<List<Artwork.Category>> getAllCategories() {
        List<Artwork.Category> categories = artworkService.getAllCategories();
        return ResponseEntity.ok(categories);
    }
    
    @GetMapping("/mediums")
    public ResponseEntity<List<Artwork.Medium>> getAllMediums() {
        List<Artwork.Medium> mediums = artworkService.getAllMediums();
        return ResponseEntity.ok(mediums);
    }
    
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Artwork> createArtwork(
            @RequestPart("artwork") Artwork artwork,
            @RequestPart(value = "image", required = false) MultipartFile imageFile,
            @RequestParam Long artistId) {
        Artwork createdArtwork = artworkService.createArtwork(artwork, artistId, imageFile);
        return ResponseEntity.ok(createdArtwork);
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Artwork> updateArtwork(
            @PathVariable Long id,
            @RequestPart("artwork") Artwork artworkDetails,
            @RequestPart(value = "image", required = false) MultipartFile imageFile) {
        Artwork updatedArtwork = artworkService.updateArtwork(id, artworkDetails, imageFile);
        return ResponseEntity.ok(updatedArtwork);
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, String>> deleteArtwork(@PathVariable Long id) {
        artworkService.deleteArtwork(id);
        return ResponseEntity.ok(Map.of("message", "Artwork deleted successfully"));
    }
}
