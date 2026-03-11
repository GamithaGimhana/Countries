import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080"
});

export const getCountries = () => API.get("/countries");

export const searchCountries = (name) =>
  API.get(`/countries/search?name=${name}`);