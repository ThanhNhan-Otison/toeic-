import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { ThongTinCaNhanResponse }
    from '../models/ThongTinCaNhanResponse';

import { CapNhatThongTinRequest }
    from '../models/CapNhatThongTinRequest';

import { DoiMatKhauRequest }
    from '../models/DoiMatKhauRequest';


@Injectable({
    providedIn: 'root'
})
export class ThongTinCaNhanService {

    private http = inject(HttpClient);

    private apiUrl = 'http://localhost:8080/api/hoc-vien';


    // Lấy thông tin cá nhân
    xemThongTinCaNhan(): Observable<ThongTinCaNhanResponse> {

        return this.http.get<ThongTinCaNhanResponse>(
            `${this.apiUrl}/thong-tin-ca-nhan`
        );

    }


    // Cập nhật thông tin cá nhân
    capNhatThongTin(
        request: CapNhatThongTinRequest
    ): Observable<ThongTinCaNhanResponse> {

        return this.http.put<ThongTinCaNhanResponse>(
            `${this.apiUrl}/thong-tin-ca-nhan`,
            request
        );

    }


    // Đổi mật khẩu
    doiMatKhau(
        request: DoiMatKhauRequest
    ): Observable<{ message: string }> {

        return this.http.put<{ message: string }>(
            `${this.apiUrl}/doi-mat-khau`,
            request
        );

    }

}