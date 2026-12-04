import { Component, inject } from '@angular/core';

import { XacThucService } from '../../services/XacThucService';

@Component({
  selector: 'app-trang-quan-tri',
  imports: [],
  templateUrl: './TrangQuanTri.html'
})
export class TrangQuanTriComponent {

  xacThucService = inject(XacThucService);

}