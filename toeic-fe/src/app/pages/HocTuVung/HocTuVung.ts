import {
    Component,
    inject,
    signal,
    computed,
    OnInit
} from '@angular/core';

import {
    ActivatedRoute,
    RouterLink
} from '@angular/router';

import { TuVungService } from '../../services/TuVungService';

import { TuVungResponse } from '../../models/TuVungResponse';


@Component({
    selector: 'app-hoc-tu-vung',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './HocTuVung.html'

})
export class HocTuVungComponent implements OnInit {

    private tuVungService = inject(TuVungService);

    private route = inject(ActivatedRoute);


    maChuDeTuVung = 0;

    danhSachTuVung = signal<TuVungResponse[]>([]);

    tenChuDe = signal('');

    viTriHienTai = signal(0);

    daLatThe = signal(false);

    dangTai = signal(false);

    thongBao = signal('');


    // Lay tong so tu vung
    tongSoTuVung = computed(() =>
        this.danhSachTuVung().length
    );


    // Lay tu vung dang hien thi
    tuVungHienTai = computed(() =>
        this.danhSachTuVung()[this.viTriHienTai()]
    );


    // Tinh phan tram vi tri the
    tienDo = computed(() => {

        if (this.tongSoTuVung() === 0) {
            return 0;
        }

        return (
            (this.viTriHienTai() + 1)
            / this.tongSoTuVung()
        ) * 100;
    });


    ngOnInit(): void {

        this.maChuDeTuVung = Number(
            this.route.snapshot.paramMap.get(
                'maChuDeTuVung'
            )
        );

        if (
            !Number.isSafeInteger(this.maChuDeTuVung)
            || this.maChuDeTuVung <= 0
        ) {

            this.thongBao.set(
                'Mã chủ đề không hợp lệ'
            );

            return;
        }

        this.taiTenChuDe();

        this.taiDanhSachTuVung();
    }


    // Lay ten chu de
    taiTenChuDe(): void {

        this.tuVungService.layDanhSachChuDe().subscribe({

            next: (response) => {

                const chuDe = response.find(
                    cd => cd.maChuDeTuVung
                        === this.maChuDeTuVung
                );

                this.tenChuDe.set(
                    chuDe?.tenChuDe ?? ''
                );
            },

            error: (err) => {
                console.error(err);
            }
        });
    }


    // Lay danh sach tu vung tu Backend
    taiDanhSachTuVung(): void {

        this.dangTai.set(true);

        this.thongBao.set('');

        this.tuVungService
            .layTuVungTheoChuDe(this.maChuDeTuVung)
            .subscribe({

                next: (response) => {

                    // Tu dong Random sau khi nhan du lieu
                    const danhSachNgauNhien =
                        this.xaoTronTuVung(response);

                    this.danhSachTuVung.set(
                        danhSachNgauNhien
                    );

                    this.viTriHienTai.set(0);

                    this.daLatThe.set(false);

                    this.dangTai.set(false);
                },

                error: (err) => {

                    if (err.status === 404) {

                        this.thongBao.set(
                            'Chủ đề từ vựng không tồn tại'
                        );

                    } else {

                        this.thongBao.set(
                            'Không thể tải danh sách từ vựng'
                        );
                    }

                    this.dangTai.set(false);

                    console.error(err);
                }
            });
    }


    // Random bang thuat toan Fisher-Yates
    private xaoTronTuVung(
        danhSach: TuVungResponse[]
    ): TuVungResponse[] {

        const ketQua = [...danhSach];

        for (
            let i = ketQua.length - 1;
            i > 0;
            i--
        ) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [ketQua[i], ketQua[j]] =
                [ketQua[j], ketQua[i]];
        }

        return ketQua;
    }


    // Lat the
    latThe(): void {

        this.daLatThe.update(
            giaTri => !giaTri
        );
    }


    // Chuyen the tiep theo
    theTiepTheo(): void {

        if (
            this.viTriHienTai()
            < this.tongSoTuVung() - 1
        ) {

            this.viTriHienTai.update(
                viTri => viTri + 1
            );

            this.daLatThe.set(false);
        }
    }


    // Chuyen ve the truoc
    theTruoc(): void {

        if (this.viTriHienTai() > 0) {

            this.viTriHienTai.update(
                viTri => viTri - 1
            );

            this.daLatThe.set(false);
        }
    }


    // Bat dau luot hoc moi
    hocLai(): void {

        this.danhSachTuVung.set(
            this.xaoTronTuVung(
                this.danhSachTuVung()
            )
        );

        this.viTriHienTai.set(0);

        this.daLatThe.set(false);
    }
}
