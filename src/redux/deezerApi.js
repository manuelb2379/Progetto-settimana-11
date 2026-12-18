import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { URL_BASE } from '../api/deezer';

/* richieste delle pagine artista e album e dei singoli brani, rtk query pensa a caricamento, errori e cache */
export const deezerApi = createApi({
  reducerPath: 'deezerApi',
  baseQuery: fetchBaseQuery({ baseUrl: URL_BASE }),
  endpoints: (builder) => ({
    /* nome, foto e fan dell'artista */
    getArtista: builder.query({
      query: (id) => `artist/${id}`,
    }),
    /* i suoi brani più popolari, il proxy vuole per forza limit */
    getTopArtista: builder.query({
      query: (id) => `artist/${id}/top?limit=50`,
      transformResponse: (risposta) => risposta.data ?? [],
    }),
    /* un brano solo, serve per avere un'anteprima nuova quando quella salvata è scaduta */
    getBrano: builder.query({
      query: (id) => `track/${id}`,
    }),
    /* gli album dell'artista, per la sezione in fondo alla pagina album */
    getAlbumArtista: builder.query({
      query: (id) => `artist/${id}/albums?limit=50`,
      transformResponse: (risposta) => risposta.data ?? [],
    }),
    getAlbum: builder.query({
      query: (id) => `album/${id}`,
    }),
  }),
});

export const { useGetArtistaQuery, useGetTopArtistaQuery, useGetBranoQuery, useGetAlbumArtistaQuery, useGetAlbumQuery } = deezerApi;
