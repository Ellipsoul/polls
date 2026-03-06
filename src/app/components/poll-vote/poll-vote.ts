import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PollService } from '../../services/poll.service';
import { Poll } from '../../models/poll.model';

@Component({
  selector: 'app-poll-vote',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './poll-vote.html',
  styleUrl: './poll-vote.scss',
})
export class PollVote implements OnInit {
  poll: Poll | undefined;
  selectedOptions: string[] = [];
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pollService: PollService
  ) {}

  ngOnInit(): void {
    const pollId = this.route.snapshot.paramMap.get('id');
    if (pollId) {
      this.poll = this.pollService.getPoll(pollId);

      // Redirect to results if already voted
      if (this.poll && this.pollService.hasVoted(pollId)) {
        this.router.navigate(['/poll', pollId, 'results']);
      }
    }

    if (!this.poll) {
      this.router.navigate(['/']);
    }
  }

  toggleOption(optionId: string): void {
    if (!this.poll) return;

    if (this.poll.allowMultiple) {
      // Multiple choice: toggle selection
      const index = this.selectedOptions.indexOf(optionId);
      if (index > -1) {
        this.selectedOptions.splice(index, 1);
      } else {
        this.selectedOptions.push(optionId);
      }
    } else {
      // Single choice: replace selection
      this.selectedOptions = [optionId];
    }
  }

  isSelected(optionId: string): boolean {
    return this.selectedOptions.includes(optionId);
  }

  submitVote(): void {
    this.errorMessage = '';

    if (!this.poll) {
      return;
    }

    if (this.selectedOptions.length === 0) {
      this.errorMessage = 'Please select at least one option';
      return;
    }

    const success = this.pollService.vote(this.poll.id, this.selectedOptions);

    if (success) {
      this.router.navigate(['/poll', this.poll.id, 'results']);
    } else {
      this.errorMessage = 'Unable to submit vote. You may have already voted.';
    }
  }
}
