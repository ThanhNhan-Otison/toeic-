import { Component, inject } from '@angular/core';

import {
  Router,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import { XacThucService } from '../../services/XacThucService';

@Component({
  selector: 'app-thanh-dieu-huong',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './ThanhDieuHuong.html',
 
})
export class ThanhDieuHuongComponent {

  xacThucService = inject(XacThucService);

  private router = inject(Router);

  dangXuat(): void {

    this.xacThucService.dangXuat();

    this.router.navigate(['/']);

  }

}