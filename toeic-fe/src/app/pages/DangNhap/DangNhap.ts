import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

import { XacThucService } from '../../services/XacThucService';
import { DangNhapRequest } from '../../models/DangNhapRequest';

@Component({
  selector: 'app-dang-nhap',
  imports: [FormsModule, RouterLink],
  templateUrl: './DangNhap.html'
})
export class DangNhapComponent {

  private xacThucService = inject(XacThucService);
  private router = inject(Router);

  email: string = '';
  matKhau: string = '';

  thongBao = signal<string>('');
  dangXuLy = signal<boolean>(false);

  dangNhap(): void {

    if (this.dangXuLy()) {
      return;
    }

    this.thongBao.set('');

    const request: DangNhapRequest = {

      email: this.email.trim(),
      matKhau: this.matKhau

    };

    this.dangXuLy.set(true);

    this.xacThucService.dangNhap(request).subscribe({

      next: (response) => {

        this.dangXuLy.set(false);

        if (response.vaiTro === 'ADMIN') {

          this.xacThucService.luuDangNhap(response);

          this.router.navigate(['/quan-tri']);

        } else if (response.vaiTro === 'HOC_VIEN') {

          this.xacThucService.luuDangNhap(response);

          this.router.navigate(['/hoc-vien']);

        } else {

          this.thongBao.set('Vai trò không hợp lệ');

        }

      },

      error: (err) => {

        this.dangXuLy.set(false);

        if (err.status === 401) {

          this.thongBao.set(
            'Email hoặc mật khẩu không chính xác'
          );

        } else if (err.status === 403) {

          this.thongBao.set(
            'Tài khoản đã bị khóa'
          );

        } else if (err.status === 400) {

          this.thongBao.set(
            'Thông tin đăng nhập không hợp lệ'
          );

        } else if (err.status === 0) {

          this.thongBao.set(
            'Không thể kết nối đến máy chủ'
          );

        } else {

          this.thongBao.set(
            'Đăng nhập thất bại. Vui lòng thử lại'
          );

        }

      }

    });

  }

}