import { Component } from '@angular/core';
import { Card } from './components/card/card';
import { ProfileBadge } from './components/profile-badge/profile-badge';

@Component({
  selector: 'app-root',
  imports: [Card, ProfileBadge],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
