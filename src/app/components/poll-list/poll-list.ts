import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PollService } from '../../services/poll.service';
import { Poll } from '../../models/poll.model';
import { PollCard } from '../poll-card/poll-card';

@Component({
  selector: 'app-poll-list',
  imports: [CommonModule, RouterModule, PollCard],
  templateUrl: './poll-list.html',
  styleUrl: './poll-list.scss',
})
export class PollList implements OnInit {
  polls: Poll[] = [];

  constructor(private pollService: PollService) {}

  ngOnInit(): void {
    this.pollService.polls$.subscribe(polls => {
      this.polls = polls;
    });
  }
}
