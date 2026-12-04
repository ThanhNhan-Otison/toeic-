package com.lvtn.toeicbe.controller;

import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api")
public class SecurityTestController {

    @GetMapping("/test/me")
    public String me(Principal principal) {
        return principal.getName();
    }

    @GetMapping("/admin/test")
    public String testAdmin() {
        return "Xin chào ADMIN";
    }

    @GetMapping("/hoc-vien/test")
    public String testHocVien() {
        return "Xin chào HOC_VIEN";
    }
}