import {
    Component,
    inject,
    signal,
    OnInit
} from '@angular/core';

import { RouterLink } from '@angular/router';

import { TuVungService } from '../../services/TuVungService';

import { ChuDeTuVungResponse } from '../../models/ChuDeTuVungResponse';


@Component({
    selector: 'app-flashcard',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './Flashcard.html'
})
export class FlashcardComponent implements OnInit {

    private tuVungService = inject(TuVungService);

    danhSachChuDe = signal<ChuDeTuVungResponse[]>([]);

    dangTai = signal(false);

    thongBao = signal('');


    ngOnInit(): void {

        this.taiDanhSachChuDe();
    }


    taiDanhSachChuDe(): void {

        this.dangTai.set(true);

        this.thongBao.set('');

        this.tuVungService.layDanhSachChuDe().subscribe({

            next: (response) => {

                this.danhSachChuDe.set(response);

                this.dangTai.set(false);
            },

            error: (err) => {

                this.thongBao.set(
                    'Không thể tải danh sách chủ đề'
                );

                this.dangTai.set(false);

                console.error(err);
            }
        });
    }
}
