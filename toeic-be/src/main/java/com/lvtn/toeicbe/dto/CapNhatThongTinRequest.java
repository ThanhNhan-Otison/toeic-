package com.lvtn.toeicbe.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CapNhatThongTinRequest(
        @NotBlank(message = "Họ tên không được để trống")
        @Size(max = 100)
        String hoTen,

        @NotBlank(message = "Email không được để trống")
        @Email(message = "Email không hợp lệ")
        @Size(max = 150)
        String email,

        String matKhauHienTai
) {
}
