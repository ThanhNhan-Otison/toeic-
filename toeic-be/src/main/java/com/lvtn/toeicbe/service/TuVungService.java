package com.lvtn.toeicbe.service;


import com.lvtn.toeicbe.dto.ChuDeTuVungResponse;
import com.lvtn.toeicbe.dto.TuVungResponse;
import com.lvtn.toeicbe.entity.ChuDeTuVung;
import com.lvtn.toeicbe.entity.TuVung;
import com.lvtn.toeicbe.repository.ChuDeTuVungRepository;
import com.lvtn.toeicbe.repository.TuVungRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly=true)
public class TuVungService {
    private final TuVungRepository tuVungRepository;
    private final ChuDeTuVungRepository chuDeTuVungRepository;

    public List<ChuDeTuVungResponse> layDanhSachChuDe(){
        return chuDeTuVungRepository
                .findAll(Sort.by("maChuDeTuVung"))
                .stream()
                .map(this::chuyenChuDeResponse)
                .toList();
    }

    public List<TuVungResponse> layTuVungTheoChuDe(
            Long maChuDeTuVung
    ){
        if(!chuDeTuVungRepository.existsById(maChuDeTuVung))
        {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Chủ đề không tồn tại"
            );
        }
        return tuVungRepository
                .findByChuDeTuVung_MaChuDeTuVungOrderByMaTuVungAsc(
                        maChuDeTuVung
                )
                .stream()
                .map(this::chuyenTuVungResponse)
                .toList();
    }

    private ChuDeTuVungResponse chuyenChuDeResponse(ChuDeTuVung chuDe){
        Long soTuVung= tuVungRepository.countByChuDeTuVung_MaChuDeTuVung(
                chuDe.getMaChuDeTuVung()
        );

        return new ChuDeTuVungResponse(
                chuDe.getMaChuDeTuVung(),
                chuDe.getTenChuDe(),
                chuDe.getMoTa(),
                soTuVung
        );
    }

    private TuVungResponse chuyenTuVungResponse(TuVung tuVung){
        return new TuVungResponse(
                tuVung.getMaTuVung(),
                tuVung.getChuDeTuVung().getMaChuDeTuVung(),
                tuVung.getTuTiengAnh(),
                tuVung.getNghiaTiengViet(),
                tuVung.getPhienAm(),
                tuVung.getViDu()
        );
    }
}
