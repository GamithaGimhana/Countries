package com.example.countries.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Country {

    private String name;
    private String capital;
    private String region;
    private long population;
    private String flag;

}