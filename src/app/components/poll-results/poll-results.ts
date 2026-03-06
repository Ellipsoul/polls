import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PollService } from '../../services/poll.service';
import { Poll, UserVote } from '../../models/poll.model';

@Component({
  selector: 'app-poll-results',
  imports: [CommonModule, RouterModule],
  templateUrl: './poll-results.html',
  styleUrl: './poll-results.scss',
})
export class PollResults implements OnInit {
  poll: Poll | undefined;
  userVote: UserVote | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pollService: PollService
  ) {}

  ngOnInit(): void {
    const pollId = this.route.snapshot.paramMap.get('id');
    if (pollId) {
      this.poll = this.pollService.getPoll(pollId);
      this.userVote = this.pollService.getUserVote(pollId);
    }

    if (!this.poll) {
      this.router.navigate(['/']);
    }
  }

  getPercentage(optionId: string): number {
    if (!this.poll) return 0;
    return this.pollService.getOptionPercentage(this.poll, optionId);
  }

  isUserSelection(optionId: string): boolean {
    return this.userVote?.optionIds.includes(optionId) || false;
  }
}
