package com.ecommerce.controller;

import com.ecommerce.dto.SignInRequestDto;
import com.ecommerce.dto.SignUpRequestDto;
import com.ecommerce.dto.UserResponseDto;
import com.ecommerce.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping("/signup")
    public UserResponseDto signUp(
            @RequestBody SignUpRequestDto request) {

        return userService.signUp(request);
    }

    @PostMapping("/admin/signup")
    public UserResponseDto createAdmin(
            @RequestBody SignUpRequestDto request) {

        return userService.createAdmin(request);
    }

    @PostMapping("/signin")
    public String signIn(
            @RequestBody SignInRequestDto request) {

        return userService.signIn(request);
    }

    @GetMapping
    public List<UserResponseDto> getAllUsers() {

        return userService.getAllUsers();
    }
}