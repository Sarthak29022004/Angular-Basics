import { Component } from "@angular/core";
import { ButtonComponent } from "../Reusable_ Component/button/button.component";

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports:[ButtonComponent],
    templateUrl:'./navbar.Component.HTML',
    styleUrl:'./navbar.Component.css'       
})

export class AppNavbar{}