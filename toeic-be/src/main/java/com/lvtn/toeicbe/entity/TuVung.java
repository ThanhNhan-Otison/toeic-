package com.lvtn.toeicbe.entity;

import jakarta.persistence.*;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "tu_vung")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TuVung {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ma_tu_vung")
    private Long maTuVung;

    @ManyToOne
    @JoinColumn(
            name = "ma_chu_de_tu_vung",
            nullable = false
    )
    private ChuDeTuVung chuDeTuVung;

    @Column(name = "tu_tieng_anh")
    private String tuTiengAnh;

    @Column(name = "nghia_tieng_viet")
    private String nghiaTiengViet;

    @Column(name = "phien_am")
    private String phienAm;

    @Column(name = "vi_du")
    private String viDu;
}
