package com.lvtn.toeicbe.dto;

public record DangNhapResponse(
        Long maNguoiDung,
        String hoTen,
        String email,
        String vaiTro,
        String token,
        String message
) {
}
