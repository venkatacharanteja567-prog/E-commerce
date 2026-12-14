package com.ecommerce.service.impl;

import com.ecommerce.dto.CartRequestDto;
import com.ecommerce.dto.CartResponseDto;
import com.ecommerce.entity.Cart;
import com.ecommerce.entity.Product;
import com.ecommerce.entity.User;
import com.ecommerce.repository.CartRepository;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CartServiceImplement implements CartService {

    private final CartRepository cartRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    @Override
    public CartResponseDto createCart(CartRequestDto requestDto) {

        User user = userRepository.findById(requestDto.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Cart cart = new Cart();
        cart.setUser(user);

        Cart savedCart = cartRepository.save(cart);

        CartResponseDto dto = new CartResponseDto();
        dto.setCartId(savedCart.getCartId());
        dto.setUserName(savedCart.getUser().getName());

        return dto;
    }

    @Override
    public CartResponseDto addProduct(Long cartId, Long productId) {

        Cart cart = cartRepository.findById(cartId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        cart.getProducts().add(product);

        Cart updated = cartRepository.save(cart);

        return mapToDto(updated);
    }

    @Override
    public CartResponseDto getCart(Long cartId) {

        Cart cart = cartRepository.findById(cartId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        return mapToDto(cart);
    }

    @Override
    public CartResponseDto removeProduct(Long cartId, Long productId) {

        Cart cart = cartRepository.findById(cartId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        cart.getProducts().removeIf(product -> product.getId().equals(productId));

        Cart updated = cartRepository.save(cart);

        return mapToDto(updated);
    }

    @Override
    public void clearCart(Long cartId) {

        Cart cart = cartRepository.findById(cartId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        cart.getProducts().clear();

        cartRepository.save(cart);
    }

    private CartResponseDto mapToDto(Cart cart) {

        CartResponseDto dto = new CartResponseDto();

        dto.setCartId(cart.getCartId());
        dto.setUserName(cart.getUser().getName());

        dto.setProducts(
                cart.getProducts()
                        .stream()
                        .map(Product::getProductName)
                        .collect(Collectors.toList())
        );

        return dto;
    }
}