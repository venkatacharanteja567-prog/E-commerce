package com.ecommerce.service;

import com.ecommerce.dto.OrderRequestDto;
import com.ecommerce.dto.OrderResponseDto;

import java.util.List;

public interface OrderService {

    OrderResponseDto placeOrder(OrderRequestDto request);

    OrderResponseDto getOrderById(Long orderId);

    List<OrderResponseDto> getAllOrders();

    List<OrderResponseDto> getOrdersByUser(Long userId);

    OrderResponseDto updateOrderStatus(
            Long orderId,
            String status
    );

    void deleteOrder(Long orderId);
}