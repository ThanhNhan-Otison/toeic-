package com.lvtn.toeicbe.repository;

import com.lvtn.toeicbe.entity.NguoiDung;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface NguoiDungRepository
    extends JpaRepository<NguoiDung, Long> {

    boolean existsByEmail(String email);


    Optional<NguoiDung> findByEmail(String email);
}
