import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('boletin1');

  public playas: string[] = ['La Concha', 'Bolonia', 'Muro', 'Zahara', 'Las Canteras'];

  public notas: string[] = ['5', '7', '8', '6', '9', '4', '10', '3', '2', '1'];

  public filtra_playas_pares(): string[] {
    return this.playas.filter((data, idx) => idx % 2 == 0);
  }

  


}
