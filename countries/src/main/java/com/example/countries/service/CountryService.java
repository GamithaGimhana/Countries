package com.example.countries.service;

import com.example.countries.model.Country;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class CountryService {

    private List<Country> cache = new ArrayList<>();
    private long lastFetchTime = 0;

    public List<Country> fetchCountries() {

        long now = System.currentTimeMillis();

        if(cache.isEmpty() || now - lastFetchTime > 600000) {

            RestTemplate restTemplate = new RestTemplate();

            String url = "https://restcountries.com/v3.1/all?fields=name,capital,region,population,flags";

            List<Map<String,Object>> response =
                    restTemplate.getForObject(url, List.class);

            cache.clear();

            for (Map<String, Object> c : response) {

                Map nameObj = (Map) c.get("name");
                String name = nameObj != null ? nameObj.get("common").toString() : "";

                List capitalList = (List) c.get("capital");
                String capital = (capitalList != null && !capitalList.isEmpty())
                        ? capitalList.get(0).toString()
                        : "";

                String region = c.get("region") != null ? c.get("region").toString() : "";

                long population = c.get("population") != null
                        ? Long.parseLong(c.get("population").toString())
                        : 0;

                Map flags = (Map) c.get("flags");
                String flag = flags != null ? flags.get("png").toString() : "";

                Country country = new Country(name, capital, region, population, flag);

                cache.add(country);
            }

            lastFetchTime = now;
        }

        return cache;
    }

    public List<Country> search(String keyword){

        List<Country> countries = fetchCountries();

        if(keyword == null || keyword.isEmpty())
            return countries;

        List<Country> result = new ArrayList<>();

        for(Country c : countries){

            if(c.getName().toLowerCase().contains(keyword.toLowerCase()))
                result.add(c);
        }

        return result;
    }
}