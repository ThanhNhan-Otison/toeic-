package com.lvtn.toeicbe.dto;

public record TuVungResponse(
        Long maTuVung,

        Long maChuDeTuVung,

        String tuTiengAnh,

        String nghiaTiengViet,

        String phienAm,

        String viDu
) {
}
