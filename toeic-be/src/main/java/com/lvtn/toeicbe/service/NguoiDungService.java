package com.lvtn.toeicbe.service;

import com.lvtn.toeicbe.dto.CapNhatThongTinRequest;
import com.lvtn.toeicbe.dto.DoiMatKhauRequest;
import com.lvtn.toeicbe.dto.ThongTinCaNhanResponse;
import com.lvtn.toeicbe.entity.NguoiDung;
import com.lvtn.toeicbe.repository.NguoiDungRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.nio.charset.StandardCharsets;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class NguoiDungService {
    private final NguoiDungRepository nguoiDungRepository;
    private final PasswordEncoder passwordEncoder;

    private NguoiDung timNguoiDung(Long maNguoiDung){
        return nguoiDungRepository.findById(maNguoiDung)
                .orElseThrow(()->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Không tìm thấy người dùng"
                        ));
    }

    private ThongTinCaNhanResponse toResponse(NguoiDung nguoiDung){
        return new ThongTinCaNhanResponse(
                nguoiDung.getMaNguoiDung(),
                nguoiDung.getHoTen(),
                nguoiDung.getEmail(),
                nguoiDung.getVaiTro().getTenVaiTro(),
                nguoiDung.getTrangThai()
        );
    }

    @Transactional(readOnly = true)
    public ThongTinCaNhanResponse xemThongTinCaNhan(
            Long maNguoiDung
    ){
        NguoiDung nguoiDung = timNguoiDung(maNguoiDung);
        return toResponse(nguoiDung);
    }

    @Transactional
    public ThongTinCaNhanResponse capNhatThongTinCaNhan(
            Long maNguoiDung,
            CapNhatThongTinRequest request
    ){
        NguoiDung nguoiDung=timNguoiDung(maNguoiDung);

        String emailMoi= request.email()
                .trim()
                .toLowerCase(Locale.ROOT);

        if(!emailMoi.equals(nguoiDung.getEmail())){

            if(request.matKhauHienTai()==null
             || !passwordEncoder.matches(
                     request.matKhauHienTai(),
                    nguoiDung.getMatKhauMaHoa()
            )){
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Mật khẩu hiện tại không chính xác"
                );
            }
            if (nguoiDungRepository.existsByEmail(emailMoi)){
                throw  new ResponseStatusException(
                        HttpStatus.CONFLICT,
                        "Email đã được sử dụng "
                );
            }
        }



        nguoiDung.setHoTen(request.hoTen().trim());
        nguoiDung.setEmail(emailMoi);
        nguoiDungRepository.save(nguoiDung);

        return toResponse(nguoiDung);
    }
    @Transactional
    public String doiMatKhau(
            Long maNguoiDung,
            DoiMatKhauRequest request
    ){
        NguoiDung nguoiDung=timNguoiDung(maNguoiDung);

        if(!passwordEncoder.matches(
                request.matKhauCu(),
                nguoiDung.getMatKhauMaHoa()
        )){
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Mật khẩu cũ không chính xác"
            );
        }
        if (!request.matKhauMoi()
                .equals(request.xacNhanMatKhau())) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Mật khẩu xác nhận không khớp"
            );
        }

        if (request.matKhauMoi()
                .getBytes(StandardCharsets.UTF_8).length > 72) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Mật khẩu vượt quá độ dài cho phép"
            );
        }
        if (passwordEncoder.matches(
                request.matKhauMoi(),
                nguoiDung.getMatKhauMaHoa()
        )) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Mật khẩu mới phải khác mật khẩu cũ"
            );
        }

        nguoiDung.setMatKhauMaHoa(
                passwordEncoder.encode(request.matKhauMoi())
        );

        nguoiDungRepository.save(nguoiDung);

        return "Đổi mật khẩu thành công";

    }
}
