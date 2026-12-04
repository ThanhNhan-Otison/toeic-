package com.lvtn.toeicbe.controller;

import com.lvtn.toeicbe.dto.DangKyRequest;
import com.lvtn.toeicbe.dto.DangNhapRequest;
import com.lvtn.toeicbe.dto.DangNhapResponse;
import com.lvtn.toeicbe.entity.VaiTro;
import com.lvtn.toeicbe.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/dang-ky")
    public ResponseEntity<Map<String, String>> dangKy(
            @Valid @RequestBody DangKyRequest request ){

        String message = authService.dangKy(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(Map.of("message", message));

    }

    @PostMapping("/dang-nhap")
    public ResponseEntity<DangNhapResponse> dangNhap(
            @Valid @RequestBody DangNhapRequest request
    ){
        return ResponseEntity.ok(
                authService.dangNhap(request));
    }

}
