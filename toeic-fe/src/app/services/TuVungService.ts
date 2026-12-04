import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { ChuDeTuVungResponse } from '../models/ChuDeTuVungResponse';

import { TuVungResponse } from '../models/TuVungResponse';


@Injectable({
    providedIn: 'root'
})
export class TuVungService {

    private http = inject(HttpClient);

    private apiUrl =
        'http://localhost:8080/api/hoc-vien/chu-de-tu-vung';


    // Lay danh sach chu de
    layDanhSachChuDe(): Observable<ChuDeTuVungResponse[]> {

        return this.http.get<ChuDeTuVungResponse[]>(
            this.apiUrl
        );
    }


    // Lay tu vung theo chu de
    layTuVungTheoChuDe(
        maChuDeTuVung: number
    ): Observable<TuVungResponse[]> {

        return this.http.get<TuVungResponse[]>(
            `${this.apiUrl}/${maChuDeTuVung}/tu-vung`
        );
    }
}
