import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-match-score',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './match-score.html',
  styleUrl: './match-score.css',
})
export class MatchScore {

  value = '';
  totalOver='0.0';
  scores: any[] = [];

  total = 0;
  balls = 0;

  addScore() {

    if (this.value == '') {
      return;
    }
    if (Number(this.value)<0) {
    return;
  }

    let runRate = 0;
    let over: string = '';
    let remainingOver = 20;

    if (this.value === 'wd') {
      this.total += 1;
    }
    else {

      let run = parseInt(this.value);

      if (!isNaN(run)) {
        this.total += run;
        this.balls++;
      }
    }

  over = Math.floor(this.balls / 6) + '.' + (this.balls % 6);
  this.totalOver = Math.floor(this.balls / 6) +'.' +(this.balls % 6);

    if (this.balls > 0) {
      runRate = this.total / (this.balls / 6);
    }

    remainingOver = 20 - (this.balls / 6);

    this.scores.unshift({
      runRate: runRate.toFixed(2),
      score: this.value,
      balls: this.balls,
      over: over,
      remainingOver: remainingOver.toFixed(1),
      total: this.total
    });
    
    this.value = '';
  }
}