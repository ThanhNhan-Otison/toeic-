package com.lvtn.toeicbe.service;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JwtSerevice {

    @Value("${jwt.secret}")
    private String secret;
    @Value("${jwt.expiration}")
    private Long expiration;

    private SecretKey getKey(){
        return Keys.hmacShaKeyFor(
                Decoders.BASE64.decode(secret)
        );
    }

    public String createToken(Long maNguoiDung,String vaiTro){
        return Jwts.builder()
                .subject(maNguoiDung.toString())
                .claim("vaiTro",vaiTro)
                .issuedAt(new Date())
                .expiration(new Date(
                        System.currentTimeMillis()+expiration
                ))
                .signWith(getKey())
                .compact();
    }

    public Long layMaNguoiDung(String token){

        String subject= Jwts.parser()
                .verifyWith(getKey())
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .getSubject();

        return Long.valueOf(subject);
    }
}
