package com.lvtn.toeicbe.entity;

import jakarta.persistence.*;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "chu_de_tu_vung")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ChuDeTuVung {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ma_chu_de_tu_vung")
    private Long maChuDeTuVung;

    @Column(name = "ten_chu_de")
    private String tenChuDe;

    @Column(name = "mo_ta")
    private String moTa;
}
