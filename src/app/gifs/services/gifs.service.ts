import { HttpClient } from "@angular/common/http";
import { computed, effect, inject, Injectable, signal } from "@angular/core";
import { environment } from "@environments/environment";
import type { GiphyResponse } from "../interfaces/giphy.interfaces";
import { Gif } from "../interfaces/gif.interface";
import { GifMapper } from "../mapper/gif.mapper";
import { map, tap } from "rxjs";

const GIF_KEY = 'gifs';

const loadFromLocalStorage = () => {
    const gifsFromStorage = localStorage.getItem(GIF_KEY) ?? '[]';
    const gifs = JSON.parse(gifsFromStorage);

    return gifs;
}


@Injectable ({providedIn: 'root'})
export class GifsService {

    private http = inject(HttpClient);

    trendinfGifs =signal<Gif[]>([]);
    trendingGifsLoading = signal(true);

    searchHistory = signal<Record<string, Gif[]>>(loadFromLocalStorage());
    searchHistoryKeys = computed(()=> Object.keys(this.searchHistory()));

    constructor(){
        this.loadTrendingGifs();
    }

    saveGifsToLocalStorage = effect(() => {
        const historyString = JSON.stringify(this.searchHistory());
        localStorage.setItem(GIF_KEY, historyString);
    })

    loadTrendingGifs(){
        this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`,{
            params: {
                api_key: environment.giphyApiKey,
                limit: '20',
            }
        }).subscribe( response => {
            const gifs = GifMapper.mapGiphyItemToGifArray(response.data);
            this.trendinfGifs.set(gifs);
            this.trendingGifsLoading.set(false);
            console.log(gifs);
        } );
    }

    searchGifs( query: string ){
        return this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/search`,{
            params: {
                api_key: environment.giphyApiKey,
                q: query,
                limit: '20',
            }
        }).pipe(
            map( ({data}) => data),
            map((items) => GifMapper.mapGiphyItemToGifArray(items)),

            //historial
            tap(items => {
                this.searchHistory.update( history => ({
                    ...history,
                    [query.toLowerCase()]: items,
                }))
            })
        );
    }

    getHistoryGifs( query: string ){
        return this.searchHistory()[query] ?? [];
    }
}