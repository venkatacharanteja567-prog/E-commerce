package com.ecommerce.service;

import com.ecommerce.dto.CartRequestDto;
import com.ecommerce.dto.CartResponseDto;

public interface CartService {

    CartResponseDto createCart(CartRequestDto requestDto);

    CartResponseDto addProduct(Long cartId, Long productId);

    CartResponseDto getCart(Long cartId);

    CartResponseDto removeProduct(Long cartId, Long productId);

    void clearCart(Long cartId);

}