package com.ecommerce.serviceImplement;

import com.ecommerce.dto.OrderRequestDto;
import com.ecommerce.dto.OrderResponseDto;
import com.ecommerce.entity.Cart;
import com.ecommerce.entity.Order;
import com.ecommerce.entity.Product;
import com.ecommerce.entity.User;
import com.ecommerce.repository.CartRepository;
import com.ecommerce.repository.OrderRepository;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.service.OrderService;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@Service
public class OrderServiceImplement implements OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final CartRepository cartRepository;

    public OrderServiceImplement(
            OrderRepository orderRepository,
            UserRepository userRepository,
            ProductRepository productRepository,
            CartRepository cartRepository) {

        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
        this.cartRepository = cartRepository;
    }

    @Override
    public OrderResponseDto placeOrder(
            OrderRequestDto request) {

        Cart cart = cartRepository
                .findById(request.getCartId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Cart not found with id: "
                                        + request.getCartId()
                        )
                );

        User user = cart.getUser();

        List<Product> products = cart.getProducts();

        if (products == null || products.isEmpty()) {
            throw new RuntimeException("Cart is empty");
        }

        BigDecimal totalAmount =
                BigDecimal.ZERO;

        for (Product product : products) {

            totalAmount =
                    totalAmount.add(
                            product.getPrice()
                    );
        }

        Order order = new Order();

        order.setUser(user);

        order.setProducts(
                new ArrayList<>(products)
        );

        order.setTotalAmount(totalAmount);

        order.setStatus("PLACED");

        order.setOrderDate(
                LocalDateTime.now()
        );

        Order savedOrder =
                orderRepository.save(order);

        cart.getProducts().clear();

        cartRepository.save(cart);

        return convertToResponse(savedOrder);
    }

    @Override
    public OrderResponseDto getOrderById(
            Long orderId) {

        Order order =
                orderRepository
                        .findById(orderId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Order not found with id: "
                                                + orderId
                                )
                        );

        return convertToResponse(order);
    }

    @Override
    public List<OrderResponseDto> getAllOrders() {

        List<Order> orders =
                orderRepository.findAll();

        List<OrderResponseDto> responseList =
                new ArrayList<>();

        for (Order order : orders) {

            responseList.add(
                    convertToResponse(order)
            );
        }

        return responseList;
    }

    @Override
    public List<OrderResponseDto> getOrdersByUser(
            Long userId) {

        userRepository
                .findById(userId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found with id: "
                                        + userId
                        )
                );

        List<Order> orders =
                orderRepository.findByUserId(userId);

        List<OrderResponseDto> responseList =
                new ArrayList<>();

        for (Order order : orders) {

            responseList.add(
                    convertToResponse(order)
            );
        }

        return responseList;
    }

    @Override
    public OrderResponseDto updateOrderStatus(
            Long orderId,
            String status) {

        Order order =
                orderRepository
                        .findById(orderId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Order not found with id: "
                                                + orderId
                                )
                        );

        String newStatus =
                status.toUpperCase();

        Set<String> allowedStatuses =
                Set.of(
                        "PLACED",
                        "SHIPPED",
                        "DELIVERED",
                        "CANCELLED"
                );

        if (!allowedStatuses.contains(newStatus)) {

            throw new RuntimeException(
                    "Invalid order status: "
                            + status
            );
        }

        order.setStatus(newStatus);

        Order updatedOrder =
                orderRepository.save(order);

        return convertToResponse(updatedOrder);
    }

    @Override
    public void deleteOrder(Long orderId) {

        if (!orderRepository.existsById(orderId)) {

            throw new RuntimeException(
                    "Order not found with id: "
                            + orderId
            );
        }

        orderRepository.deleteById(orderId);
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
                new ArrayList<>();

        for (Product product :
                order.getProducts()) {

            productIds.add(
                    product.getId()
            );
        }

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