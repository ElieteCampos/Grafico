import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BarChart } from "./bar-chart/bar-chart";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BarChart],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Grafico');
}
