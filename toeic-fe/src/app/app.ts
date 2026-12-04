import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { ThanhDieuHuongComponent }
  from './shared/ThanhDieuHuong/ThanhDieuHuong';

import { ChanTrangComponent }
  from './shared/ChanTrang/ChanTrang';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    ThanhDieuHuongComponent,
    ChanTrangComponent
  ],
  templateUrl: './app.html'
})
export class App {

}