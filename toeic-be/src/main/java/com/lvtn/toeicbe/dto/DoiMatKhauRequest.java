package com.lvtn.toeicbe.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record DoiMatKhauRequest(
        @NotBlank(message = "Vui lòng nhập mật khẩu cũ")
        String matKhauCu,

        @NotBlank(message = "Vui lòng nhập mật khẩu mới")
        @Size(
                min = 6,
                max = 72,
                message = "Mật khẩu phải có từ 6 đến 72 ký tự"
        )
        String matKhauMoi,

        @NotBlank(message = "Vui lòng xác nhận mật khẩu")
        String xacNhanMatKhau
) {
}
