package com.lvtn.toeicbe.service;

import com.lvtn.toeicbe.dto.DangKyRequest;
import com.lvtn.toeicbe.dto.DangNhapRequest;
import com.lvtn.toeicbe.dto.DangNhapResponse;
import com.lvtn.toeicbe.entity.NguoiDung;
import com.lvtn.toeicbe.entity.VaiTro;
import com.lvtn.toeicbe.repository.NguoiDungRepository;
import com.lvtn.toeicbe.repository.VaiTroRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.nio.charset.StandardCharsets;

@Service
@RequiredArgsConstructor
public class AuthService {
     private final NguoiDungRepository nguoiDungRepository;
     private  final VaiTroRepository vaiTroRepository;
     private final PasswordEncoder passwordEncoder;
     private final JwtSerevice jwtSerevice;

     public String dangKy(DangKyRequest request){

         String email = request.email();

         if(nguoiDungRepository.existsByEmail(email)){
             throw  new ResponseStatusException(
                     HttpStatus.CONFLICT,
                     "Email đã được sử dụng"
             );
         }

         if(!request.matKhau().equals(request.xacNhanMatKhau())){
             throw new ResponseStatusException(
                     HttpStatus.BAD_REQUEST,
                     "Mât khẩu không khớp"
             );
         }


         if (request.matKhau()
                 .getBytes(StandardCharsets.UTF_8).length > 72) {
             throw new ResponseStatusException(
                     HttpStatus.BAD_REQUEST,
                     "Mật khẩu vượt quá độ dài cho phép");
         }

         VaiTro vaitro= vaiTroRepository
                 .findByTenVaiTro("HOC_VIEN")
                 .orElseThrow(()->new ResponseStatusException(
                         HttpStatus.INTERNAL_SERVER_ERROR,
                         "Không tìm thấy vai trò học viên "));

         NguoiDung nguoiDung=new NguoiDung();

         nguoiDung.setHoTen(request.hoTen());
         nguoiDung.setEmail(request.email());
         nguoiDung.setVaiTro(vaitro);
         nguoiDung.setTrangThai(true);

         nguoiDung.setMatKhauMaHoa(
                 passwordEncoder.encode(request.matKhau())
         );

         nguoiDungRepository.save(nguoiDung);

         return "Đăng ký thành công";
     }

     public DangNhapResponse dangNhap(DangNhapRequest request){
         String email = request.email().trim().toLowerCase();

         NguoiDung nguoiDung= nguoiDungRepository
                 .findByEmail(email)
                 .orElseThrow(()->new ResponseStatusException(
                         HttpStatus.UNAUTHORIZED,
                         "Email hoặc mật khẩu không chính xác "
                 ));

         if(!passwordEncoder.matches(
                 request.matKhau(),
                 nguoiDung.getMatKhauMaHoa()
         )){
             throw  new ResponseStatusException(
                     HttpStatus.UNAUTHORIZED,
                     "Email hoặc mật khẩu không chính xác "
             );
         }

         if(!Boolean.TRUE.equals(nguoiDung.getTrangThai())){
             throw new ResponseStatusException(
                     HttpStatus.FORBIDDEN,
                     "Tài khoản đã bị khóa"
             );
         }

         String vaiTro = nguoiDung.getVaiTro().getTenVaiTro();

         String token = jwtSerevice.createToken(
                 nguoiDung.getMaNguoiDung(),vaiTro);

         return new DangNhapResponse(
                 nguoiDung.getMaNguoiDung(),
                 nguoiDung.getHoTen(),
                 nguoiDung.getEmail(),
                 nguoiDung.getVaiTro().getTenVaiTro(),
                 token,
                 "Đăng nhập thành công"
         );
     }
}
