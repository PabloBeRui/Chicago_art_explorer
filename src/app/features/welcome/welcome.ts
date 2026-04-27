import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'welcome',
  imports: [RouterLink],
  templateUrl: './welcome.html',
  styleUrl: './welcome.scss',
})
export class WelcomeComponent {}
