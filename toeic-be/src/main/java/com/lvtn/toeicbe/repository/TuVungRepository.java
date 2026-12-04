package com.lvtn.toeicbe.repository;

import com.lvtn.toeicbe.entity.TuVung;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TuVungRepository
extends JpaRepository<TuVung, Long> {
    List<TuVung>
    findByChuDeTuVung_MaChuDeTuVungOrderByMaTuVungAsc(
            Long maChuDeTuVung
    );

    Long countByChuDeTuVung_MaChuDeTuVung(
            Long maChuDeTuVung
    );
}
