import { Routes } from '@angular/router';

import { TrangChuComponent }
    from './pages/TrangChu/TrangChu';

import { DangNhapComponent }
    from './pages/DangNhap/DangNhap';

import { DangKyComponent }
    from './pages/DangKy/DangKy';

import { TrangHocVienComponent }
    from './pages/TrangHocVien/TrangHocVien';

import { TrangQuanTriComponent }
    from './pages/TrangQuanTri/TrangQuanTri';

import { xacThucGuard }
    from './guards/XacThucGuard';

import { vaiTroGuard }
    from './guards/VaiTroGuard';

import { khachGuard }
    from './guards/KhachGuard';
import { ThongTinCaNhanComponent }
    from './pages/ThongTinCaNhan/ThongTinCaNhan';

import { FlashcardComponent }
    from './pages/Flashcard/Flashcard';

import { HocTuVungComponent }
    from './pages/HocTuVung/HocTuVung';
export const routes: Routes = [

    {
        path: '',
        component: TrangChuComponent
    },

    {
        path: 'dang-nhap',
        component: DangNhapComponent,
        canActivate: [khachGuard]
    },

    {
        path: 'dang-ky',
        component: DangKyComponent,
        canActivate: [khachGuard]
    },

    {
        path: 'hoc-vien',
        component: TrangHocVienComponent,
        canActivate: [xacThucGuard, vaiTroGuard],
        data: {
            vaiTro: 'HOC_VIEN'
        }
    },

    {
        path: 'quan-tri',
        component: TrangQuanTriComponent,
        canActivate: [xacThucGuard, vaiTroGuard],
        data: {
            vaiTro: 'ADMIN'
        }
    },
    {
        path: 'hoc-vien/thong-tin-ca-nhan',

        component: ThongTinCaNhanComponent,

        canActivate: [
            xacThucGuard,
            vaiTroGuard
        ],

        data: {
            vaiTro: 'HOC_VIEN'
        }
    },
    {
        path: 'hoc-vien/flashcard',

        component: FlashcardComponent,

        canActivate: [
            xacThucGuard,
            vaiTroGuard
        ],

        data: {
            vaiTro: 'HOC_VIEN'
        }
    },

    {
        path: 'hoc-vien/flashcard/:maChuDeTuVung',

        component: HocTuVungComponent,

        canActivate: [
            xacThucGuard,
            vaiTroGuard
        ],

        data: {
            vaiTro: 'HOC_VIEN'
        }
    },

    {
        path: '**',
        redirectTo: ''
    }


];