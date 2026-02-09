import { Component, input } from '@angular/core';

@Component({
  selector: 'app-gif-list-item',
  standalone: true,
  imports: [],
  templateUrl: './gif-list-item.component.html',
})
export class GifListItemComponent { 
  imageUrl = input.required<string>();
}
