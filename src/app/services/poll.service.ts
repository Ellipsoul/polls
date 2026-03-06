import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Poll, PollOption, UserVote } from '../models/poll.model';

@Injectable({
  providedIn: 'root'
})
export class PollService {
  private readonly POLLS_KEY = 'polls';
  private readonly VOTES_KEY = 'userVotes';

  private pollsSubject = new BehaviorSubject<Poll[]>(this.loadPolls());
  public polls$ = this.pollsSubject.asObservable();

  private votesSubject = new BehaviorSubject<UserVote[]>(this.loadVotes());
  public votes$ = this.votesSubject.asObservable();

  constructor() {}

  // ===== CRUD Operations =====

  createPoll(title: string, description: string, options: string[], allowMultiple: boolean): Poll {
    const poll: Poll = {
      id: this.generateId(),
      title,
      description,
      options: options.map(text => ({
        id: this.generateId(),
        text,
        votes: 0
      })),
      allowMultiple,
      created: new Date(),
      totalVotes: 0
    };

    const polls = this.pollsSubject.value;
    polls.push(poll);
    this.savePolls(polls);
    this.pollsSubject.next(polls);

    return poll;
  }

  getPoll(id: string): Poll | undefined {
    return this.pollsSubject.value.find(p => p.id === id);
  }

  getAllPolls(): Poll[] {
    return this.pollsSubject.value;
  }

  deletePoll(id: string): void {
    const polls = this.pollsSubject.value.filter(p => p.id !== id);
    this.savePolls(polls);
    this.pollsSubject.next(polls);

    // Also remove associated votes
    const votes = this.votesSubject.value.filter(v => v.pollId !== id);
    this.saveVotes(votes);
    this.votesSubject.next(votes);
  }

  // ===== Vote Operations =====

  vote(pollId: string, optionIds: string[]): boolean {
    // Check if user already voted
    if (this.hasVoted(pollId)) {
      return false;
    }

    const polls = this.pollsSubject.value;
    const poll = polls.find(p => p.id === pollId);

    if (!poll) {
      return false;
    }

    // Update vote counts
    optionIds.forEach(optionId => {
      const option = poll.options.find(o => o.id === optionId);
      if (option) {
        option.votes++;
      }
    });

    poll.totalVotes++;

    // Save updated polls
    this.savePolls(polls);
    this.pollsSubject.next(polls);

    // Record user vote
    const userVote: UserVote = {
      pollId,
      optionIds,
      votedAt: new Date()
    };

    const votes = this.votesSubject.value;
    votes.push(userVote);
    this.saveVotes(votes);
    this.votesSubject.next(votes);

    return true;
  }

  hasVoted(pollId: string): boolean {
    return this.votesSubject.value.some(v => v.pollId === pollId);
  }

  getUserVote(pollId: string): UserVote | undefined {
    return this.votesSubject.value.find(v => v.pollId === pollId);
  }

  // ===== Result Calculations =====

  getOptionPercentage(poll: Poll, optionId: string): number {
    if (poll.totalVotes === 0) {
      return 0;
    }

    const option = poll.options.find(o => o.id === optionId);
    if (!option) {
      return 0;
    }

    return (option.votes / poll.totalVotes) * 100;
  }

  // ===== Local Storage Operations =====

  private loadPolls(): Poll[] {
    const data = localStorage.getItem(this.POLLS_KEY);
    if (!data) {
      return [];
    }

    try {
      const polls = JSON.parse(data);
      // Convert date strings back to Date objects
      return polls.map((p: any) => ({
        ...p,
        created: new Date(p.created)
      }));
    } catch (e) {
      console.error('Error loading polls:', e);
      return [];
    }
  }

  private savePolls(polls: Poll[]): void {
    localStorage.setItem(this.POLLS_KEY, JSON.stringify(polls));
  }

  private loadVotes(): UserVote[] {
    const data = localStorage.getItem(this.VOTES_KEY);
    if (!data) {
      return [];
    }

    try {
      const votes = JSON.parse(data);
      // Convert date strings back to Date objects
      return votes.map((v: any) => ({
        ...v,
        votedAt: new Date(v.votedAt)
      }));
    } catch (e) {
      console.error('Error loading votes:', e);
      return [];
    }
  }

  private saveVotes(votes: UserVote[]): void {
    localStorage.setItem(this.VOTES_KEY, JSON.stringify(votes));
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }
}
