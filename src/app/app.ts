import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './core/layout/navbar/navbar';
import { SpinnerComponent } from './shared/components/spinner/spinner';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, SpinnerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
