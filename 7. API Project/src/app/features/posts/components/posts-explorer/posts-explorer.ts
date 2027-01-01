import { Component, OnInit, inject, signal } from '@angular/core';
import { Post } from '../../models/post.model';
import { PostsService } from '../../services/posts.service';

@Component({
  selector: 'app-posts-explorer',
  imports: [],
  templateUrl: './posts-explorer.html',
  styleUrl: './posts-explorer.css',
})
export class PostsExplorer implements OnInit {
  private readonly postsService = inject(PostsService);

  protected readonly posts = signal<Post[]>([]);
  protected readonly isLoading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly selectedUserId = signal<number | undefined>(undefined);

  protected readonly newTitle = signal('');
  protected readonly newBody = signal('');

  ngOnInit(): void {
    this.loadPosts();
  }

  protected loadPosts(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.postsService.getPosts(6, this.selectedUserId()).subscribe({
      next: (data) => {
        this.posts.set(data);
        this.isLoading.set(false);
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message);
        this.isLoading.set(false);
      },
    });
  }

  protected filterByUser(event: Event): void {
    const raw = (event.target as HTMLSelectElement).value;
    this.selectedUserId.set(raw ? Number(raw) : undefined);
    this.loadPosts();
  }

  protected createPost(event: Event): void {
    event.preventDefault();
    const title = this.newTitle().trim();
    const body = this.newBody().trim();
    if (!title || !body) return;

    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.postsService.createPost({ userId: 1, title, body }).subscribe({
      next: (created) => {
        this.posts.update((list) => [created, ...list]);
        this.newTitle.set('');
        this.newBody.set('');
        this.isLoading.set(false);
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message);
        this.isLoading.set(false);
      },
    });
  }

  protected deletePost(id: number): void {
    this.postsService.deletePost(id).subscribe({
      next: () => {
        this.posts.update((list) => list.filter((post) => post.id !== id));
      },
      error: (err: Error) => {
        this.errorMessage.set(err.message);
      },
    });
  }

  protected simulateError(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.postsService.triggerNotFound().subscribe({
      next: () => this.isLoading.set(false),
      error: (err: Error) => {
        this.errorMessage.set(err.message);
        this.isLoading.set(false);
      },
    });
  }
}
