package com.ecommerce.service;

import com.ecommerce.entity.Role;

import java.util.List;

public interface RoleService {

    List<Role> getAllRoles();

    Role saveRole(Role role);
}
