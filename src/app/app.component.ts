import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { PostApiComponent } from './post-api/post-api.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, PostApiComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  
}
