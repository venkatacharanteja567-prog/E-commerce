package com.ecommerce.dto;

import lombok.Data;

import java.util.List;

@Data
public class CartResponseDto {

    private Long cartId;

    private String userName;

    private List<String> products;

}