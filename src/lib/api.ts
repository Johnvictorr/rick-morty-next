import axios from "axios";

const api = axios.create({
  baseURL: "https://rickandmortyapi.com/api",
});

export const getCharacters = async (page = 1) => {
  const response = await api.get(`/character?page=${page}`);
  return response.data;
};

export const getManyCharacters = async (ids: any) => {
  const response = await api.get(`/character/${ids}`);
  return response.data;
}

export const getManyResidents = async (ids: any) => {
  const response = await api.get(`/location/${ids}`);
  return response.data;
}

export const getCharacter = async (id: string) => {
  const response = await api.get(`/character/${id}`);
  return response.data;
};

export const getEpisodes = async (page = 1) => {
  const response = await api.get(`/episode?page=${page}`);
  return response.data;
};

export const getEpisode = async (id: string) => {
  const response = await api.get(`/episode/${id}`);
  return response.data;
};

export const getLocations = async (page = 1) => {
  const response = await api.get(`/location?page=${page}`);
  return response.data;
};

export const getLocation = async (id: string) => {
  const response = await api.get(`/location/${id}`);
  return response.data;
};
