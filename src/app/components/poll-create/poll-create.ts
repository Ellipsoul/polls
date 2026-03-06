import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PollService } from '../../services/poll.service';

@Component({
  selector: 'app-poll-create',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './poll-create.html',
  styleUrl: './poll-create.scss',
})
export class PollCreate {
  title = '';
  description = '';
  options: string[] = ['', ''];
  allowMultiple = false;
  errorMessage = '';

  constructor(
    private pollService: PollService,
    private router: Router
  ) {}

  addOption(): void {
    this.options.push('');
  }

  removeOption(index: number): void {
    if (this.options.length > 2) {
      this.options.splice(index, 1);
    }
  }

  trackByIndex(index: number): number {
    return index;
  }

  createPoll(): void {
    this.errorMessage = '';

    // Validation
    if (!this.title.trim()) {
      this.errorMessage = 'Poll title is required';
      return;
    }

    const validOptions = this.options.filter(opt => opt.trim() !== '');
    if (validOptions.length < 2) {
      this.errorMessage = 'At least 2 options are required';
      return;
    }

    // Create poll
    this.pollService.createPoll(
      this.title.trim(),
      this.description.trim(),
      validOptions.map(opt => opt.trim()),
      this.allowMultiple
    );

    // Navigate to poll list
    this.router.navigate(['/']);
  }
}
