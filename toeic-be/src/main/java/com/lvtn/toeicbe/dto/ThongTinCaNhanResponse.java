package com.lvtn.toeicbe.dto;

public record ThongTinCaNhanResponse(
        Long maNguoiDung,

        String hoTen,

        String email,

        String vaiTro,

        Boolean trangThai
) {
}
