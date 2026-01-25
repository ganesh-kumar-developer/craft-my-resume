import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-intro-card',
  imports: [],
  templateUrl: './intro-card.html',
  styleUrl: './intro-card.scss',
})
export class IntroCard implements OnInit {
  texts = [
    'Get a World-Class ATS Resume in 5 Clicks',
    'Tailored for Your Dream Job',
    'Minimal Effort, Maximum Impact',
  ];

  displayText = '';
  textIndex = 0;
  charIndex = 0;

  constructor(
    private _changeDetectorRef: ChangeDetectorRef,
    private _router: Router
  ) {}

  ngOnInit() {
    this.startTyping();
  }

  startTyping() {
    if (this.charIndex < this.texts[this.textIndex].length) {
      this.displayText += this.texts[this.textIndex][this.charIndex];
      this._changeDetectorRef.detectChanges();
      this.charIndex++;
      console.log(this.displayText);
      setTimeout(() => this.startTyping(), 80);
    } else {
      setTimeout(() => this.startDeleting(), 4000);
    }
  }

  startDeleting() {
    if (this.charIndex > 0) {
      this.displayText = this.displayText.slice(0, -1);
      this._changeDetectorRef.detectChanges();
      this.charIndex--;
      setTimeout(() => this.startDeleting(), 50); // deleting speed
    } else {
      this.textIndex = (this.textIndex + 1) % this.texts.length;
      setTimeout(() => this.startTyping(), 200);
    }
  }

  navigateToResumeBuilderBase() {
    this._router.navigate(['/base']);
  }
}
