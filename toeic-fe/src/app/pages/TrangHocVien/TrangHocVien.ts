import { Component, inject, signal } from '@angular/core';

import { XacThucService }
  from '../../services/XacThucService';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-trang-hoc-vien',
  imports: [RouterLink],
  templateUrl: './TrangHocVien.html'
})
export class TrangHocVienComponent {

  xacThucService = inject(XacThucService);

  ketQua = signal<string>('');

  kiemTraHocVien(): void {

    this.xacThucService.kiemTraHocVien().subscribe({

      next: (response) => {

        this.ketQua.set(response);

      },

      error: (err) => {

        this.ketQua.set('Lỗi HTTP: ' + err.status);

      }

    });

  }

  kiemTraAdmin(): void {

    this.xacThucService.kiemTraAdmin().subscribe({

      next: (response) => {

        this.ketQua.set(response);

      },

      error: (err) => {

        this.ketQua.set('Lỗi HTTP: ' + err.status);

      }

    });

  }

}