import { Routes } from '@angular/router';
import { PollList } from './components/poll-list/poll-list';
import { PollCreate } from './components/poll-create/poll-create';
import { PollVote } from './components/poll-vote/poll-vote';
import { PollResults } from './components/poll-results/poll-results';

export const routes: Routes = [
  { path: '', component: PollList },
  { path: 'create', component: PollCreate },
  { path: 'poll/:id', component: PollVote },
  { path: 'poll/:id/results', component: PollResults },
  { path: '**', redirectTo: '' }
];
