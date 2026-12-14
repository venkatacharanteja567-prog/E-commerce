package com.ecommerce.controller;

import com.ecommerce.dto.OrderResponseDto;
import com.ecommerce.entity.Order;
import com.ecommerce.repository.OrderRepository;
import com.ecommerce.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin/orders")
public class AdminOrderController {

    private final OrderService orderService;
    private final OrderRepository orderRepository;

    public AdminOrderController(
            OrderService orderService,
            OrderRepository orderRepository) {

        this.orderService = orderService;
        this.orderRepository = orderRepository;
    }

    @GetMapping
    public ResponseEntity<List<OrderResponseDto>> getAllOrders() {

        return ResponseEntity.ok(
                orderService.getAllOrders()
        );
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<OrderResponseDto> getOrder(
            @PathVariable Long orderId) {

        return ResponseEntity.ok(
                orderService.getOrderById(orderId)
        );
    }

    @PutMapping("/{orderId}/status")
    public ResponseEntity<OrderResponseDto> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestParam String status) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Order not found with id: " + orderId
                        )
                );

        order.setStatus(status.toUpperCase());

        Order updatedOrder =
                orderRepository.save(order);

        return ResponseEntity.ok(
                convertToResponse(updatedOrder)
        );
    }

    @DeleteMapping("/{orderId}")
    public ResponseEntity<String> deleteOrder(
            @PathVariable Long orderId) {

        orderService.deleteOrder(orderId);

        return ResponseEntity.ok(
                "Order deleted successfully"
        );
    }

    private OrderResponseDto convertToResponse(
            Order order) {

        OrderResponseDto response =
                new OrderResponseDto();

        response.setOrderId(
                order.getOrderId()
        );

        response.setUserId(
                order.getUser().getId()
        );

        List<Long> productIds =
                order.getProducts()
                        .stream()
                        .map(product -> product.getId())
                        .toList();

        response.setProductIds(productIds);

        response.setTotalAmount(
                order.getTotalAmount()
        );

        response.setStatus(
                order.getStatus()
        );

        response.setOrderDate(
                order.getOrderDate()
        );

        return response;
    }
}