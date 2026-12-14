package com.ecommerce.controller;

import com.ecommerce.dto.CartRequestDto;
import com.ecommerce.dto.CartResponseDto;
import com.ecommerce.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @PostMapping
    public ResponseEntity<CartResponseDto> createCart(@RequestBody CartRequestDto requestDto) {

        return ResponseEntity.ok(cartService.createCart(requestDto));
    }

    @PostMapping("/{cartId}/products/{productId}")
    public ResponseEntity<CartResponseDto> addProduct(
            @PathVariable Long cartId,
            @PathVariable Long productId) {

        return ResponseEntity.ok(cartService.addProduct(cartId, productId));
    }

    @GetMapping("/{cartId}")
    public ResponseEntity<CartResponseDto> getCart(@PathVariable Long cartId) {

        return ResponseEntity.ok(cartService.getCart(cartId));
    }

    @DeleteMapping("/{cartId}/products/{productId}")
    public ResponseEntity<CartResponseDto> removeProduct(
            @PathVariable Long cartId,
            @PathVariable Long productId) {

        return ResponseEntity.ok(cartService.removeProduct(cartId, productId));
    }

    @DeleteMapping("/{cartId}")
    public ResponseEntity<String> clearCart(@PathVariable Long cartId) {

        cartService.clearCart(cartId);

        return ResponseEntity.ok("Cart Cleared Successfully");
    }
}