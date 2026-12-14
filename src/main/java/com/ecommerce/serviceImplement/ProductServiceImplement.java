package com.ecommerce.serviceImplement;

import com.ecommerce.dto.ProductRequestDto;
import com.ecommerce.dto.ProductResponseDto;
import com.ecommerce.entity.Category;
import com.ecommerce.entity.Product;
import com.ecommerce.kafka.ProductKafkaProducer;
import com.ecommerce.repository.CategoryRepository;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.service.ProductService;

import com.fasterxml.jackson.databind.ObjectMapper;

import lombok.RequiredArgsConstructor;

import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductServiceImplement implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    private final RedisTemplate<String, Object> redisTemplate;
    private final ObjectMapper objectMapper;

    private final ProductKafkaProducer productKafkaProducer;


    // =========================================================
    // SAVE PRODUCT
    // =========================================================

    @Override
    public ProductResponseDto saveProduct(ProductRequestDto requestDto) {

        Category category = categoryRepository
                .findById(requestDto.getCategoryId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Category not found with id: "
                                        + requestDto.getCategoryId()
                        )
                );

        Product product = new Product();

        product.setProductName(requestDto.getProductName());
        product.setDescription(requestDto.getDescription());
        product.setPrice(requestDto.getPrice());
        product.setStock(requestDto.getStock());
        product.setCategory(category);

        Product savedProduct =
                productRepository.save(product);


        // Send product to Kafka
        productKafkaProducer.sendProduct(savedProduct);


        // Clear Redis product caches
        redisTemplate.delete("products");


        return convertToResponse(savedProduct);
    }


    // =========================================================
    // GET ALL PRODUCTS
    // =========================================================

    @Override
    public List<ProductResponseDto> getAllProducts() {

        Object cachedProducts =
                redisTemplate.opsForValue().get("products");

        if (cachedProducts != null) {

            return objectMapper.convertValue(
                    cachedProducts,
                    objectMapper.getTypeFactory()
                            .constructCollectionType(
                                    List.class,
                                    ProductResponseDto.class
                            )
            );
        }


        List<ProductResponseDto> products =
                productRepository.findAll()
                        .stream()
                        .map(this::convertToResponse)
                        .collect(Collectors.toList());


        // Store in Redis
        redisTemplate.opsForValue()
                .set("products", products);


        return products;
    }


    // =========================================================
    // GET PRODUCT BY ID
    // =========================================================

    @Override
    public ProductResponseDto getProductById(Long id) {

        String key = "product:" + id;


        Object cachedProduct =
                redisTemplate.opsForValue().get(key);


        if (cachedProduct != null) {

            return objectMapper.convertValue(
                    cachedProduct,
                    ProductResponseDto.class
            );
        }


        Product product =
                productRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Product not found with productId: "
                                                + id
                                )
                        );


        ProductResponseDto response =
                convertToResponse(product);


        // Store in Redis
        redisTemplate.opsForValue()
                .set(key, response);


        return response;
    }


    // =========================================================
    // UPDATE PRODUCT
    // =========================================================

    @Override
    public ProductResponseDto updateProduct(
            Long id,
            ProductRequestDto requestDto) {

        Product existingProduct =
                productRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Product not found with productId: "
                                                + id
                                )
                        );


        Category category =
                categoryRepository.findById(
                                requestDto.getCategoryId()
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Category not found with id: "
                                                + requestDto.getCategoryId()
                                )
                        );


        existingProduct.setProductName(
                requestDto.getProductName()
        );

        existingProduct.setDescription(
                requestDto.getDescription()
        );

        existingProduct.setPrice(
                requestDto.getPrice()
        );

        existingProduct.setStock(
                requestDto.getStock()
        );

        existingProduct.setCategory(category);


        Product updatedProduct =
                productRepository.save(existingProduct);


        // Send updated product to Kafka
        productKafkaProducer.sendProduct(updatedProduct);


        // Clear Redis cache
        redisTemplate.delete("product:" + id);
        redisTemplate.delete("products");


        return convertToResponse(updatedProduct);
    }


    // =========================================================
    // DELETE PRODUCT
    // =========================================================

    @Override
    public void deleteProduct(Long id) {

        Product product =
                productRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Product not found with productId: "
                                                + id
                                )
                        );


        productRepository.delete(product);


        // Clear Redis cache
        redisTemplate.delete("product:" + id);
        redisTemplate.delete("products");
    }


    // =========================================================
    // PRODUCT -> RESPONSE DTO
    // =========================================================

    private ProductResponseDto convertToResponse(Product product) {

        ProductResponseDto response =
                new ProductResponseDto();


        response.setId(product.getId());

        response.setProductName(
                product.getProductName()
        );

        response.setDescription(
                product.getDescription()
        );

        response.setPrice(
                product.getPrice()
        );

        response.setStock(
                product.getStock()
        );


        if (product.getCategory() != null) {

            response.setCategoryName(
                    product.getCategory()
                            .getCategoryName()
            );
        }


        return response;
    }
}