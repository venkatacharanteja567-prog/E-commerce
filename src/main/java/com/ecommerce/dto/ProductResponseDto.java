package com.ecommerce.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class ProductResponseDto {

    private Long id;

    private String productName;

    private String description;

    private BigDecimal price;

    private Integer stock;

    private String categoryName;

}