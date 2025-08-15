package com.artplatform.service;

import com.artplatform.entity.Artwork;
import com.artplatform.entity.User;
import com.artplatform.repository.ArtworkRepository;
import com.artplatform.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class ArtworkService {
    
    @Autowired
    private ArtworkRepository artworkRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    private final String uploadDir = "./uploads/";
    
    public ArtworkService() {
        // Create upload directory if it doesn't exist
        try {
            Path uploadPath = Paths.get(uploadDir);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
    
    public Page<Artwork> getAllArtworks(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return artworkRepository.findByAvailableTrue(pageable);
    }
    
    public Optional<Artwork> getArtworkById(Long id) {
        return artworkRepository.findById(id);
    }
    
    public Page<Artwork> searchArtworks(String keyword, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return artworkRepository.searchByKeyword(keyword, pageable);
    }
    
    public Page<Artwork> getArtworksByCategory(Artwork.Category category, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return artworkRepository.findByCategory(category, pageable);
    }
    
    public Page<Artwork> getArtworksByMedium(Artwork.Medium medium, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return artworkRepository.findByMedium(medium, pageable);
    }
    
    public Page<Artwork> getArtworksByPriceRange(BigDecimal minPrice, BigDecimal maxPrice, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return artworkRepository.findByPriceRange(minPrice, maxPrice, pageable);
    }
    
    public Page<Artwork> getFeaturedArtworks(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return artworkRepository.findByFeaturedTrue(pageable);
    }
    
    public Page<Artwork> getLatestArtworks(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return artworkRepository.findLatestArtworks(pageable);
    }
    
    public Page<Artwork> getTopRatedArtworks(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return artworkRepository.findTopRatedArtworks(pageable);
    }
    
    public Artwork createArtwork(Artwork artwork, Long artistId, MultipartFile imageFile) {
        User artist = userRepository.findById(artistId)
                .orElseThrow(() -> new RuntimeException("Artist not found"));
        
        artwork.setArtist(artist);
        
        if (imageFile != null && !imageFile.isEmpty()) {
            String imageUrl = saveImage(imageFile);
            artwork.setImageUrl(imageUrl);
        }
        
        return artworkRepository.save(artwork);
    }
    
    public Artwork updateArtwork(Long id, Artwork artworkDetails, MultipartFile imageFile) {
        Artwork artwork = artworkRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Artwork not found"));
        
        artwork.setTitle(artworkDetails.getTitle());
        artwork.setDescription(artworkDetails.getDescription());
        artwork.setPrice(artworkDetails.getPrice());
        artwork.setCategory(artworkDetails.getCategory());
        artwork.setMedium(artworkDetails.getMedium());
        artwork.setDimensions(artworkDetails.getDimensions());
        artwork.setYearCreated(artworkDetails.getYearCreated());
        artwork.setStockQuantity(artworkDetails.getStockQuantity());
        artwork.setAvailable(artworkDetails.isAvailable());
        artwork.setFeatured(artworkDetails.isFeatured());
        
        if (imageFile != null && !imageFile.isEmpty()) {
            String imageUrl = saveImage(imageFile);
            artwork.setImageUrl(imageUrl);
        }
        
        return artworkRepository.save(artwork);
    }
    
    public void deleteArtwork(Long id) {
        Artwork artwork = artworkRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Artwork not found"));
        artworkRepository.delete(artwork);
    }
    
    public List<Artwork.Category> getAllCategories() {
        return List.of(Artwork.Category.values());
    }
    
    public List<Artwork.Medium> getAllMediums() {
        return List.of(Artwork.Medium.values());
    }
    
    private String saveImage(MultipartFile file) {
        try {
            String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
            Path filePath = Paths.get(uploadDir + fileName);
            Files.copy(file.getInputStream(), filePath);
            return "/uploads/" + fileName;
        } catch (IOException e) {
            throw new RuntimeException("Failed to save image", e);
        }
    }
}
