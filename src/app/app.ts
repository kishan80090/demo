import { LocalizedString } from '@angular/compiler';
import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Add } from './pages/add/add';
import { Script } from 'vm';
import { Imagemodify } from './pages/imagemodify/imagemodify';
import { Details } from './pages/details/details';
import { MatchScore } from './pages/match-score/match-score';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MatchScore],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}