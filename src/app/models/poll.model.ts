export interface Poll {
  id: string;
  title: string;
  description?: string;
  options: PollOption[];
  allowMultiple: boolean;
  created: Date;
  totalVotes: number;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface UserVote {
  pollId: string;
  optionIds: string[];
  votedAt: Date;
}
