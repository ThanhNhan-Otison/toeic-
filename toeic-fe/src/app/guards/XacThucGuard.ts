import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { XacThucService } from '../services/XacThucService';

export const xacThucGuard: CanActivateFn = () => {

  const xacThucService = inject(XacThucService);
  const router = inject(Router);

  if (xacThucService.daDangNhap()) {

    return true;

  }

  xacThucService.dangXuat();

  return router.createUrlTree(['/dang-nhap']);

};