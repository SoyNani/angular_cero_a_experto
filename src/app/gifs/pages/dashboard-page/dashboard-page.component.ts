import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { SideMenu } from "../../components/side-menu/side-menu.component";

@Component({
    selector: 'app-dashboard-page',
    standalone: true,
    imports: [RouterOutlet, SideMenu],
    templateUrl: './dashboard-page.component.html',
})
export default class DashboardPageComponent {}