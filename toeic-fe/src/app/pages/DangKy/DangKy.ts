import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

import { XacThucService } from '../../services/XacThucService';
import { DangKyRequest } from '../../models/DangKyRequest';

@Component({
  selector: 'app-dang-ky',
  imports: [FormsModule, RouterLink],
  templateUrl: './DangKy.html'
})
export class DangKyComponent {

  private xacThucService = inject(XacThucService);
  private router = inject(Router);

  hoTen: string = '';
  email: string = '';
  matKhau: string = '';
  xacNhanMatKhau: string = '';

  thongBao = signal<string>('');
  dangXuLy = signal<boolean>(false);

  dangKy(): void {

    if (this.dangXuLy()) {
      return;
    }

    this.thongBao.set('');

    if (this.matKhau !== this.xacNhanMatKhau) {

      this.thongBao.set('Mật khẩu xác nhận không khớp');

      return;

    }

    const request: DangKyRequest = {

      hoTen: this.hoTen.trim(),
      email: this.email.trim(),
      matKhau: this.matKhau,
      xacNhanMatKhau: this.xacNhanMatKhau

    };

    this.dangXuLy.set(true);

    this.xacThucService.dangKy(request).subscribe({

      next: (response) => {

        this.dangXuLy.set(false);

        alert(response.message);

        this.router.navigate(['/dang-nhap']);

      },

      error: (err) => {

        this.dangXuLy.set(false);

        if (err.status === 409) {

          this.thongBao.set('Email đã được sử dụng');

        } else if (err.status === 400) {

          this.thongBao.set('Thông tin đăng ký không hợp lệ');

        } else if (err.status === 0) {

          this.thongBao.set('Không thể kết nối đến máy chủ');

        } else {

          this.thongBao.set('Đăng ký thất bại. Vui lòng thử lại');

        }

      }

    });

  }

}