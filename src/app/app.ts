import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './core/layout/navbar/navbar';
import { ErrorModal } from './shared/components/error-modal/error-modal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar,ErrorModal],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = 'chicago-art-app';
}
