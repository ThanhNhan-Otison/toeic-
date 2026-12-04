package com.lvtn.toeicbe.controller;

import com.lvtn.toeicbe.dto.CapNhatThongTinRequest;
import com.lvtn.toeicbe.dto.DoiMatKhauRequest;
import com.lvtn.toeicbe.dto.ThongTinCaNhanResponse;
import com.lvtn.toeicbe.service.NguoiDungService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/api/hoc-vien")
@RequiredArgsConstructor
public class NguoiDungController {
    private final NguoiDungService nguoiDungService;

    @GetMapping("/thong-tin-ca-nhan")
    public ResponseEntity<ThongTinCaNhanResponse> xemThongTinCaNhan(
            Principal principal
    ){
        Long maNguoiDung= Long.valueOf(principal.getName());

        return  ResponseEntity.ok(
                nguoiDungService.xemThongTinCaNhan(maNguoiDung)
        );
    }

    @PutMapping("/thong-tin-ca-nhan")
    public ResponseEntity<ThongTinCaNhanResponse> capNhatThongTin(
            Principal principal,
            @Valid @RequestBody CapNhatThongTinRequest request
            ){
        Long maNguoiDung= Long.valueOf(principal.getName());

        return ResponseEntity.ok(
                nguoiDungService.capNhatThongTinCaNhan(
                        maNguoiDung,
                        request
                )
        );
    }

    @PutMapping("/doi-mat-khau")
    public ResponseEntity<Map<String,String>> doiMatKhau(
            Principal principal,
            @Valid @RequestBody DoiMatKhauRequest request
    ){
        Long maNguoiDung= Long.valueOf(principal.getName());

        String message=nguoiDungService.doiMatKhau(
                maNguoiDung,
                request
        );
        return ResponseEntity.ok(

                Map.of("message",message)
        );
    }
}
