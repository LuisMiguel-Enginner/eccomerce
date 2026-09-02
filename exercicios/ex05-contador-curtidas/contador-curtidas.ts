import { Component } from '@angular/core';

@Component({
  selector: 'app-contador-curtidas',
  standalone: false,
  templateUrl: './contador-curtidas.html',
  styleUrl: './contador-curtidas.css',
})
export class ContadorCurtidas {
  curtidas = 0;

  curtir(): void {
    this.curtidas++;
  }
}
