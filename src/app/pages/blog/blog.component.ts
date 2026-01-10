import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BlogPost } from '../../core/models/blog-post';
import { BlogService } from '../../core/services/blog.service';

@Component({
  selector: 'app-blog',
  imports: [CommonModule],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.scss'
})
export class BlogComponent implements OnInit {
  blogPosts: BlogPost[] = [];

  constructor(
    private router: Router,
    private blogService: BlogService
  ) { }

  ngOnInit(): void {
    this.blogPosts = this.blogService.getPosts();
  }

  onPostClick(postId: number | string) {
    this.router.navigate(['/blog', postId]);
  }
}
