import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { XacThucService } from '../services/XacThucService';

export const vaiTroGuard: CanActivateFn = (route) => {

  const xacThucService = inject(XacThucService);
  const router = inject(Router);

  if (!xacThucService.daDangNhap()) {

    xacThucService.dangXuat();

    return router.createUrlTree(['/dang-nhap']);

  }

  const vaiTroYeuCau = route.data['vaiTro'];

  const vaiTroHienTai = xacThucService.layVaiTro();

  if (vaiTroHienTai === vaiTroYeuCau) {

    return true;

  }

  if (vaiTroHienTai === 'ADMIN') {

    return router.createUrlTree(['/quan-tri']);

  }

  if (vaiTroHienTai === 'HOC_VIEN') {

    return router.createUrlTree(['/hoc-vien']);

  }

  xacThucService.dangXuat();

  return router.createUrlTree(['/dang-nhap']);

};