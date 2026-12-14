package com.ecommerce.serviceImplement;

import com.ecommerce.dto.SignInRequestDto;
import com.ecommerce.dto.SignUpRequestDto;
import com.ecommerce.dto.UserResponseDto;
import com.ecommerce.entity.Role;
import com.ecommerce.entity.User;
import com.ecommerce.repository.RoleRepository;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.security.JwtService;
import com.ecommerce.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserServiceImplement
        implements UserService {

    private final UserRepository userRepository;

    private final RoleRepository roleRepository;

    private final PasswordEncoder passwordEncoder;

    private final AuthenticationManager authenticationManager;

    private final JwtService jwtService;


    @Override
    public UserResponseDto signUp(
            SignUpRequestDto request) {

        if (userRepository.existsByEmail(
                request.getEmail())) {

            throw new RuntimeException(
                    "Email already exists"
            );
        }

        Role userRole =
                roleRepository
                        .findByRoleName("USER")
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "USER role not found"
                                )
                        );

        User user =
                new User();

        user.setName(
                request.getName()
        );

        user.setEmail(
                request.getEmail()
        );

        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );

        user.setRole(
                userRole
        );

        User savedUser =
                userRepository.save(user);

        UserResponseDto response =
                new UserResponseDto();

        response.setId(
                savedUser.getId()
        );

        response.setName(
                savedUser.getName()
        );

        response.setEmail(
                savedUser.getEmail()
        );

        response.setRoleName(
                savedUser
                        .getRole()
                        .getRoleName()
        );

        return response;
    }


    @Override
    public UserResponseDto createAdmin(
            SignUpRequestDto request) {

        if (userRepository.existsByEmail(
                request.getEmail())) {

            throw new RuntimeException(
                    "Email already exists"
            );
        }

        Role adminRole =
                roleRepository
                        .findByRoleName("ADMIN")
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "ADMIN role not found"
                                )
                        );

        User user =
                new User();

        user.setName(
                request.getName()
        );

        user.setEmail(
                request.getEmail()
        );

        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );

        user.setRole(
                adminRole
        );

        User savedUser =
                userRepository.save(user);

        UserResponseDto response =
                new UserResponseDto();

        response.setId(
                savedUser.getId()
        );

        response.setName(
                savedUser.getName()
        );

        response.setEmail(
                savedUser.getEmail()
        );

        response.setRoleName(
                savedUser
                        .getRole()
                        .getRoleName()
        );

        return response;
    }


    @Override
    public String signIn(
            SignInRequestDto request) {

        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                request.getEmail(),
                                request.getPassword()
                        )
                );


        if (authentication.isAuthenticated()) {

            User user =
                    userRepository
                            .findByEmail(
                                    request.getEmail()
                            )
                            .orElseThrow(() ->
                                    new RuntimeException(
                                            "User not found"
                                    )
                            );


            return jwtService.generateToken(

                    (org.springframework.security.core.userdetails.UserDetails)
                            authentication.getPrincipal(),

                    user.getId()
            );
        }


        throw new RuntimeException(
                "Login Failed"
        );
    }


    @Override
    public List<UserResponseDto> getAllUsers() {

        return userRepository
                .findAll()
                .stream()
                .map(user -> {

                    UserResponseDto dto =
                            new UserResponseDto();

                    dto.setId(
                            user.getId()
                    );

                    dto.setName(
                            user.getName()
                    );

                    dto.setEmail(
                            user.getEmail()
                    );

                    dto.setRoleName(
                            user.getRole()
                                    .getRoleName()
                    );

                    return dto;

                })
                .collect(
                        Collectors.toList()
                );
    }
}