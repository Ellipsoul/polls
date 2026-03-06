import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Poll } from '../../models/poll.model';
import { PollService } from '../../services/poll.service';

@Component({
  selector: 'app-poll-card',
  imports: [CommonModule, RouterModule],
  templateUrl: './poll-card.html',
  styleUrl: './poll-card.scss',
})
export class PollCard {
  @Input() poll!: Poll;

  constructor(private pollService: PollService) {}

  get hasVoted(): boolean {
    return this.pollService.hasVoted(this.poll.id);
  }
}
