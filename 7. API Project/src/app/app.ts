import { Component } from '@angular/core';
import { PostsExplorer } from './features/posts/components/posts-explorer/posts-explorer';

@Component({
  selector: 'app-root',
  imports: [PostsExplorer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
