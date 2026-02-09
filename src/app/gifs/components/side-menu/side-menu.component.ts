import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SideMenuOptions } from './side-menu-options/side-menu-options.component';
import SideMenuHeaderComponent from './side-menu-header/side-menu-header.component';

@Component({
  selector: 'app-side-menu',
  standalone: true,
  imports: [SideMenuHeaderComponent, SideMenuOptions],
  templateUrl: './side-menu.component.html',
})
export class SideMenu { }
