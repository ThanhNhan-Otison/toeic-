import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { DangKyRequest } from '../models/DangKyRequest';
import { DangKyResponse } from '../models/DangKyResponse';

import { DangNhapRequest } from '../models/DangNhapRequest';
import { DangNhapResponse } from '../models/DangNhapResponse';
import { ThongTinCaNhanResponse }
    from '../models/ThongTinCaNhanResponse';
@Injectable({
    providedIn: 'root'
})
export class XacThucService {

    private http = inject(HttpClient);

    private apiUrl = 'http://localhost:8080/api/auth';

    nguoiDung = signal<DangNhapResponse | null>(
        this.layNguoiDungDaLuu()
    );

    // Gọi API đăng ký
    dangKy(request: DangKyRequest): Observable<DangKyResponse> {

        return this.http.post<DangKyResponse>(
            `${this.apiUrl}/dang-ky`,
            request
        );

    }

    // Gọi API đăng nhập
    dangNhap(request: DangNhapRequest): Observable<DangNhapResponse> {

        return this.http.post<DangNhapResponse>(
            `${this.apiUrl}/dang-nhap`,
            request
        );

    }

    // Lưu thông tin đăng nhập
    luuDangNhap(response: DangNhapResponse): void {

        localStorage.setItem(
            'nguoiDung',
            JSON.stringify(response)
        );

        this.nguoiDung.set(response);

    }

    // Lấy thông tin người dùng đã lưu
    private layNguoiDungDaLuu(): DangNhapResponse | null {

        const duLieu = localStorage.getItem('nguoiDung');

        if (!duLieu) {
            return null;
        }

        try {

            return JSON.parse(duLieu) as DangNhapResponse;

        } catch {

            localStorage.removeItem('nguoiDung');

            return null;

        }

    }

    // Lấy JWT
    layToken(): string | null {

        return this.nguoiDung()?.token ?? null;

    }

    // Lấy vai trò
    layVaiTro(): string | null {

        return this.nguoiDung()?.vaiTro ?? null;

    }

    // Kiểm tra trạng thái đăng nhập phía Frontend
    daDangNhap(): boolean {

        const token = this.layToken();

        if (!token) {
            return false;
        }

        return !this.tokenHetHan(token);

    }

    // Đăng xuất
    dangXuat(): void {

        localStorage.removeItem('nguoiDung');

        this.nguoiDung.set(null);

    }
    capNhatNguoiDung(
        thongTin: ThongTinCaNhanResponse
    ): void {

        const nguoiDungHienTai = this.nguoiDung();

        if (!nguoiDungHienTai) {
            return;
        }

        const nguoiDungMoi: DangNhapResponse = {

            ...nguoiDungHienTai,

            hoTen: thongTin.hoTen,

            email: thongTin.email

        };

        this.luuDangNhap(nguoiDungMoi);

    }
    kiemTraHocVien(): Observable<string> {

        return this.http.get(
            'http://localhost:8080/api/hoc-vien/test',
            {
                responseType: 'text'
            }
        );

    }

    kiemTraAdmin(): Observable<string> {

        return this.http.get(
            'http://localhost:8080/api/admin/test',
            {
                responseType: 'text'
            }
        );

    }

    tokenHetHan(token: string): boolean {

        try {

            const phanPayload = token.split('.')[1];

            const base64 = phanPayload
                .replace(/-/g, '+')
                .replace(/_/g, '/');

            const payload = JSON.parse(atob(base64));

            if (typeof payload.exp !== 'number') {
                return true;
            }

            return payload.exp * 1000 <= Date.now();

        } catch {

            return true;

        }

    }

}