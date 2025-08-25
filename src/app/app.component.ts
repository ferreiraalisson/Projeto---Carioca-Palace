import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { NgbDatepickerModule } from '@ng-bootstrap/ng-bootstrap';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NgbCarouselModule, 
    NgbDatepickerModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'cariocaPalace';
  images = [
    'assets/img/hero/hero-1.jpg',
    'assets/img/hero/hero-2.jpg',
    'assets/img/hero/hero-3.jpg'
  ];

  carouselConfig = {
    showNavigationArrows: false,
    showNavigationIndicators: false,
    interval: 5000, // 5 segundos por slide
    wrap: true,
    keyboard: false,
    pauseOnHover: false
  };
}
