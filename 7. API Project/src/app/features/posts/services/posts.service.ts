import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { CreatePostDto, Post } from '../models/post.model';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private readonly api = inject(ApiService);

  getPosts(limit = 6, userId?: number): Observable<Post[]> {
    return this.api.get<Post[]>('/posts', {
      _limit: limit,
      userId,
    });
  }

  createPost(payload: CreatePostDto): Observable<Post> {
    return this.api.post<Post>('/posts', payload);
  }

  deletePost(id: number): Observable<void> {
    return this.api.delete<void>(`/posts/${id}`);
  }

  triggerNotFound(): Observable<Post> {
    return this.api.get<Post>('/posts/999999');
  }
}
