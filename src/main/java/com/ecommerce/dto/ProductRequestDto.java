package com.ecommerce.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class ProductRequestDto {

    private String productName;

    private String description;

    private BigDecimal price;

    private Integer stock;

    private Long categoryId;

}