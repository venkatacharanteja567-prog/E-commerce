package com.ecommerce.service;

import com.ecommerce.dto.SignInRequestDto;
import com.ecommerce.dto.SignUpRequestDto;
import com.ecommerce.dto.UserResponseDto;

import java.util.List;

public interface UserService {

    UserResponseDto signUp(SignUpRequestDto request);

    UserResponseDto createAdmin(SignUpRequestDto request);

    String signIn(SignInRequestDto request);

    List<UserResponseDto> getAllUsers();
}