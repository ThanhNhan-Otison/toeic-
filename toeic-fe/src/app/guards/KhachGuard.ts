import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { XacThucService } from '../services/XacThucService';

export const khachGuard: CanActivateFn = () => {

  const xacThucService = inject(XacThucService);
  const router = inject(Router);

  if (!xacThucService.daDangNhap()) {

    xacThucService.dangXuat();

    return true;

  }

  const vaiTro = xacThucService.layVaiTro();

  if (vaiTro === 'ADMIN') {

    return router.createUrlTree(['/quan-tri']);

  }

  if (vaiTro === 'HOC_VIEN') {

    return router.createUrlTree(['/hoc-vien']);

  }

  xacThucService.dangXuat();

  return true;

};