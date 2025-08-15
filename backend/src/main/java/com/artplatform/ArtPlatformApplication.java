package com.artplatform;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration;

@SpringBootApplication
public class ArtPlatformApplication {

  public static void main(String[] args) {
    SpringApplication.run(ArtPlatformApplication.class, args);
  }
}
