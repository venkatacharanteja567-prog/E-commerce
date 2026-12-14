package com.ecommerce.service.impl;

import com.ecommerce.dto.CategoryRequestDto;
import com.ecommerce.dto.CategoryResponseDto;
import com.ecommerce.entity.Category;
import com.ecommerce.repository.CategoryRepository;
import com.ecommerce.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CategoryServiceImplement implements CategoryService {

    private final CategoryRepository categoryRepository;

    @Override
    public CategoryResponseDto saveCategory(CategoryRequestDto requestDto) {

        if (categoryRepository.existsByCategoryName(requestDto.getCategoryName())) {
            throw new RuntimeException("Category already exists");
        }

        Category category = new Category();
        category.setCategoryName(requestDto.getCategoryName());

        Category savedCategory = categoryRepository.save(category);

        CategoryResponseDto response = new CategoryResponseDto();
        response.setId(savedCategory.getId());
        response.setCategoryName(savedCategory.getCategoryName());

        return response;
    }

    @Override
    public List<CategoryResponseDto> getAllCategories() {

        return categoryRepository.findAll()
                .stream()
                .map(category -> {
                    CategoryResponseDto dto = new CategoryResponseDto();
                    dto.setId(category.getId());
                    dto.setCategoryName(category.getCategoryName());
                    return dto;
                })
                .collect(Collectors.toList());
    }

    @Override
    public CategoryResponseDto getCategoryById(Long id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        CategoryResponseDto dto = new CategoryResponseDto();
        dto.setId(category.getId());
        dto.setCategoryName(category.getCategoryName());

        return dto;
    }

    @Override
    public CategoryResponseDto updateCategory(Long id, CategoryRequestDto requestDto) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        category.setCategoryName(requestDto.getCategoryName());

        Category updated = categoryRepository.save(category);

        CategoryResponseDto dto = new CategoryResponseDto();
        dto.setId(updated.getId());
        dto.setCategoryName(updated.getCategoryName());

        return dto;
    }

    @Override
    public void deleteCategory(Long id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        categoryRepository.delete(category);
    }
}