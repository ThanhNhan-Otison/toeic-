package com.lvtn.toeicbe.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "nguoi_dung")
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
public class NguoiDung {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ma_nguoi_dung")
    private Long maNguoiDung;

    @ManyToOne
    @JoinColumn(name = "ma_vai_tro",
    nullable = false)
    private VaiTro vaiTro;

    @Column(name = "ho_ten")
    private String hoTen;

    private String email;

    @Column(name = "mat_khau_ma_hoa")
    private String matKhauMaHoa;

    @Column(name = "trang_thai")
    private Boolean trangThai;
}
