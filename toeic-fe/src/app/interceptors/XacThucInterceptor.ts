import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

import { XacThucService } from '../services/XacThucService';

export const xacThucInterceptor: HttpInterceptorFn =
  (req, next) => {

    const xacThucService = inject(XacThucService);
    const router = inject(Router);

    // Chỉ xử lý API của hệ thống
    if (!req.url.startsWith('http://localhost:8080/api/')) {
      return next(req);
    }

    // Không đính kèm JWT vào API đăng nhập, đăng ký
    if (
      req.url === 'http://localhost:8080/api/auth/dang-nhap' ||
      req.url === 'http://localhost:8080/api/auth/dang-ky'
    ) {
      return next(req);
    }

    const token = xacThucService.layToken();

    if (token) {

      req = req.clone({

        setHeaders: {
          Authorization: `Bearer ${token}`
        }

      });

    }

    return next(req).pipe(

      catchError((err) => {

        if (err.status === 401) {

          xacThucService.dangXuat();

          router.navigate(['/dang-nhap']);

        }

        return throwError(() => err);

      })

    );

  };