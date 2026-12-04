package com.lvtn.toeicbe.controller;


import com.lvtn.toeicbe.dto.ChuDeTuVungResponse;
import com.lvtn.toeicbe.dto.TuVungResponse;
import com.lvtn.toeicbe.service.TuVungService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/hoc-vien/chu-de-tu-vung")
@RequiredArgsConstructor
public class TuVungController {
    private final TuVungService tuVungService;

    @GetMapping
    public List<ChuDeTuVungResponse> layDanhSachChuDe(){
        return tuVungService.layDanhSachChuDe();
    }

    @GetMapping("/{maChuDeTuVung}/tu-vung")
    public List<TuVungResponse> layTuVungTheoChuDe(
            @PathVariable("maChuDeTuVung")
            Long maChuDeVung
    ){
        return tuVungService.layTuVungTheoChuDe(maChuDeVung);
    }
}
