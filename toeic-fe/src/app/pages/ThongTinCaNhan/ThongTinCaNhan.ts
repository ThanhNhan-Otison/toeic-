import {
    Component,
    inject,
    signal,
    OnInit
} from '@angular/core';

import { FormsModule } from '@angular/forms';

import { RouterLink } from '@angular/router';

import { ThongTinCaNhanService }
    from '../../services/ThongTinCaNhanService';

import { XacThucService }
    from '../../services/XacThucService';

import { ThongTinCaNhanResponse }
    from '../../models/ThongTinCaNhanResponse';

import { CapNhatThongTinRequest }
    from '../../models/CapNhatThongTinRequest';

import { DoiMatKhauRequest }
    from '../../models/DoiMatKhauRequest';


@Component({

    selector: 'app-thong-tin-ca-nhan',

    standalone: true,

    imports: [
        FormsModule,
        RouterLink
    ],

    templateUrl: './ThongTinCaNhan.html'
   

})
export class ThongTinCaNhanComponent implements OnInit {

    private thongTinCaNhanService =
        inject(ThongTinCaNhanService);

    private xacThucService =
        inject(XacThucService);


    // Dữ liệu tài khoản
    thongTin = signal<ThongTinCaNhanResponse | null>(null);


    // Tab đang hiển thị
    tab = signal<'thongTin' | 'matKhau'>('thongTin');


    // Dữ liệu cập nhật thông tin
    hoTen = '';

    email = '';

    matKhauHienTai = '';


    // Dữ liệu đổi mật khẩu
    matKhauCu = '';

    matKhauMoi = '';

    xacNhanMatKhau = '';


    // Trạng thái giao diện
    dangTai = signal(false);

    dangXuLy = signal(false);

    thongBao = signal('');

    thanhCong = signal(false);


    ngOnInit(): void {

        this.taiThongTinCaNhan();

    }


    // Lấy thông tin từ Backend
    taiThongTinCaNhan(): void {

        this.dangTai.set(true);

        this.thongBao.set('');

        this.thongTinCaNhanService
            .xemThongTinCaNhan()
            .subscribe({

                next: (response) => {

                    this.thongTin.set(response);

                    this.hoTen = response.hoTen;

                    this.email = response.email;

                    this.xacThucService
                        .capNhatNguoiDung(response);

                    this.dangTai.set(false);

                },

                error: (err) => {

                    this.dangTai.set(false);

                    this.hienThiThongBao(
                        err.error?.message ||
                        'Không thể tải thông tin cá nhân',
                        false
                    );

                }

            });

    }


    // Chuyển tab
    chonTab(tab: 'thongTin' | 'matKhau'): void {

        if (this.dangXuLy()) {
            return;
        }

        this.tab.set(tab);

        this.thongBao.set('');

        this.matKhauHienTai = '';

        this.matKhauCu = '';

        this.matKhauMoi = '';

        this.xacNhanMatKhau = '';

        this.hoTen = this.thongTin()?.hoTen ?? '';

        this.email = this.thongTin()?.email ?? '';

    }


    // Kiểm tra email có thay đổi không
    emailDaThayDoi(): boolean {

        return this.email.trim().toLowerCase()
            !== this.thongTin()?.email;

    }


    // Cập nhật thông tin cá nhân
    capNhatThongTin(): void {

        if (this.dangXuLy() || !this.thongTin()) {
            return;
        }

        if (this.emailDaThayDoi()
            && !this.matKhauHienTai) {

            this.hienThiThongBao(
                'Vui lòng nhập mật khẩu hiện tại',
                false
            );

            return;

        }

        const request: CapNhatThongTinRequest = {

            hoTen: this.hoTen.trim(),

            email: this.email.trim().toLowerCase(),

            matKhauHienTai: this.matKhauHienTai

        };

        this.dangXuLy.set(true);

        this.thongBao.set('');

        this.thongTinCaNhanService
            .capNhatThongTin(request)
            .subscribe({

                next: (response) => {

                    this.thongTin.set(response);

                    this.hoTen = response.hoTen;

                    this.email = response.email;

                    this.matKhauHienTai = '';

                    this.xacThucService
                        .capNhatNguoiDung(response);

                    this.dangXuLy.set(false);

                    this.hienThiThongBao(
                        'Cập nhật thông tin thành công',
                        true
                    );

                },

                error: (err) => {

                    this.dangXuLy.set(false);

                    if (err.status === 409) {

                        this.hienThiThongBao(
                            'Email đã được sử dụng',
                            false
                        );

                    } else if (err.status === 400) {

                        this.hienThiThongBao(
                            err.error?.message ||
                            'Thông tin hoặc mật khẩu không hợp lệ',
                            false
                        );

                    } else {

                        this.hienThiThongBao(
                            'Cập nhật thông tin thất bại',
                            false
                        );

                    }

                }

            });

    }


    // Đổi mật khẩu
    doiMatKhau(): void {

        if (this.dangXuLy() || !this.thongTin()) {
            return;
        }

        if (this.matKhauMoi !== this.xacNhanMatKhau) {

            this.hienThiThongBao(
                'Mật khẩu xác nhận không khớp',
                false
            );

            return;

        }

        if (this.matKhauCu === this.matKhauMoi) {

            this.hienThiThongBao(
                'Mật khẩu mới phải khác mật khẩu cũ',
                false
            );

            return;

        }

        const request: DoiMatKhauRequest = {

            matKhauCu: this.matKhauCu,

            matKhauMoi: this.matKhauMoi,

            xacNhanMatKhau: this.xacNhanMatKhau

        };

        this.dangXuLy.set(true);

        this.thongBao.set('');

        this.thongTinCaNhanService
            .doiMatKhau(request)
            .subscribe({

                next: (response) => {

                    this.matKhauCu = '';

                    this.matKhauMoi = '';

                    this.xacNhanMatKhau = '';

                    this.dangXuLy.set(false);

                    this.hienThiThongBao(
                        response.message,
                        true
                    );

                },

                error: (err) => {

                    this.dangXuLy.set(false);

                    this.hienThiThongBao(
                        err.error?.message ||
                        'Đổi mật khẩu thất bại',
                        false
                    );

                }

            });

    }


    // Hiển thị thông báo
    private hienThiThongBao(
        noiDung: string,
        ketQua: boolean
    ): void {

        this.thongBao.set(noiDung);

        this.thanhCong.set(ketQua);

    }

}