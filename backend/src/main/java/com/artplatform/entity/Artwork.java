package com.artplatform.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "artworks")
public class Artwork {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @NotBlank(message = "Title is required")
  @Size(max = 255, message = "Title must not exceed 255 characters")
  @Column(nullable = false)
  private String title;

  @Size(max = 1000, message = "Description must not exceed 1000 characters")
  @Column(columnDefinition = "TEXT")
  private String description;

  @NotNull(message = "Price is required")
  @Positive(message = "Price must be positive")
  @Column(nullable = false, precision = 10, scale = 2)
  private BigDecimal price;

  @Column(name = "image_url")
  private String imageUrl;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "artist_id", nullable = false)
  private User artist;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private Category category;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false)
  private Medium medium;

  @Column(name = "dimensions")
  private String dimensions;

  @Column(name = "year_created")
  private Integer yearCreated;

  @Column(name = "stock_quantity", nullable = false)
  private Integer stockQuantity = 1;

  @Column(name = "is_available", nullable = false)
  private boolean available = true;

  @Column(name = "is_featured")
  private boolean featured = false;

  @Column(name = "created_at", nullable = false)
  private LocalDateTime createdAt;

  @Column(name = "updated_at")
  private LocalDateTime updatedAt;

  @OneToMany(mappedBy = "artwork", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
  private List<Review> reviews;

  @OneToMany(mappedBy = "artwork", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
  private List<CartItem> cartItems;

  // Constructors
  public Artwork() {
    this.createdAt = LocalDateTime.now();
    this.updatedAt = LocalDateTime.now();
  }

  public Artwork(String title, String description, BigDecimal price, User artist, Category category, Medium medium) {
    this();
    this.title = title;
    this.description = description;
    this.price = price;
    this.artist = artist;
    this.category = category;
    this.medium = medium;
  }

  // Getters and Setters
  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getTitle() {
    return title;
  }

  public void setTitle(String title) {
    this.title = title;
  }

  public String getDescription() {
    return description;
  }

  public void setDescription(String description) {
    this.description = description;
  }

  public BigDecimal getPrice() {
    return price;
  }

  public void setPrice(BigDecimal price) {
    this.price = price;
  }

  public String getImageUrl() {
    return imageUrl;
  }

  public void setImageUrl(String imageUrl) {
    this.imageUrl = imageUrl;
  }

  public User getArtist() {
    return artist;
  }

  public void setArtist(User artist) {
    this.artist = artist;
  }

  public Category getCategory() {
    return category;
  }

  public void setCategory(Category category) {
    this.category = category;
  }

  public Medium getMedium() {
    return medium;
  }

  public void setMedium(Medium medium) {
    this.medium = medium;
  }

  public String getDimensions() {
    return dimensions;
  }

  public void setDimensions(String dimensions) {
    this.dimensions = dimensions;
  }

  public Integer getYearCreated() {
    return yearCreated;
  }

  public void setYearCreated(Integer yearCreated) {
    this.yearCreated = yearCreated;
  }

  public Integer getStockQuantity() {
    return stockQuantity;
  }

  public void setStockQuantity(Integer stockQuantity) {
    this.stockQuantity = stockQuantity;
  }

  public boolean isAvailable() {
    return available;
  }

  public void setAvailable(boolean available) {
    this.available = available;
  }

  public boolean isFeatured() {
    return featured;
  }

  public void setFeatured(boolean featured) {
    this.featured = featured;
  }

  public LocalDateTime getCreatedAt() {
    return createdAt;
  }

  public void setCreatedAt(LocalDateTime createdAt) {
    this.createdAt = createdAt;
  }

  public LocalDateTime getUpdatedAt() {
    return updatedAt;
  }

  public void setUpdatedAt(LocalDateTime updatedAt) {
    this.updatedAt = updatedAt;
  }

  public List<Review> getReviews() {
    return reviews;
  }

  public void setReviews(List<Review> reviews) {
    this.reviews = reviews;
  }

  public List<CartItem> getCartItems() {
    return cartItems;
  }

  public void setCartItems(List<CartItem> cartItems) {
    this.cartItems = cartItems;
  }

  // Helper methods
  public double getAverageRating() {
    if (reviews == null || reviews.isEmpty()) {
      return 0.0;
    }
    return reviews.stream()
        .mapToDouble(Review::getRating)
        .average()
        .orElse(0.0);
  }

  public int getReviewCount() {
    return reviews != null ? reviews.size() : 0;
  }

  @PreUpdate
  public void preUpdate() {
    this.updatedAt = LocalDateTime.now();
  }

  // Enums
  public enum Category {
    PAINTING, SCULPTURE, PHOTOGRAPHY, DIGITAL_ART, PRINT, DRAWING, MIXED_MEDIA, OTHER
  }

  public enum Medium {
    OIL, ACRYLIC, WATERCOLOR, CHARCOAL, PENCIL, INK, CLAY, BRONZE, MARBLE,
    PHOTOGRAPH, DIGITAL, PRINT, CANVAS, PAPER, WOOD, METAL, GLASS, OTHER
  }
}
