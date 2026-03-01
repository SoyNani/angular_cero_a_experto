import { Gif } from "../interfaces/gif.interface";
import { GhipyItem } from "../interfaces/giphy.interfaces";

export class GifMapper {
    static mapGiphyItemToGif(item: GhipyItem): Gif{
        return{
            id: item.id,
            title: item.title,
            url: item.images.original.url

        }

    }

    static mapGiphyItemToGifArray(item: GhipyItem[]): Gif[]{
        return item.map(this.mapGiphyItemToGif);

    }
}