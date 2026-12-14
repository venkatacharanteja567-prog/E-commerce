package com.ecommerce.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
public class OrderResponseDto {

    private Long orderId;

    private Long userId;

    private List<Long> productIds;

    private BigDecimal totalAmount;

    private String status;

    private LocalDateTime orderDate;
}