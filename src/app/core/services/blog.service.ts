import { Injectable } from '@angular/core';
import { BlogPost } from '../models/blog-post';

@Injectable({
    providedIn: 'root'
})
export class BlogService {

    private blogPosts: BlogPost[] = [
        {
            id: 1,
            title: 'Modern Web Development Trends in 2024',
            summary: 'Exploring the latest technologies and methodologies shaping the future of web development, from AI integration to edge computing.',
            content: `
        <p>The landscape of web development is constantly evolving. As we move further into 2024, several key trends are emerging that every developer should watch.</p>
        
        <h3>1. AI-Driven Development</h3>
        <p>Artificial Intelligence is no longer just a buzzword. Tools like GitHub Copilot and ChatGPT are becoming integral parts of the development workflow, assisting with code generation, testing, and debugging.</p>

        <h3>2. Edge Computing</h3>
        <p>Moving computation closer to the user is becoming easier with edge functions. Frameworks like Next.js and platforms like Vercel and Cloudflare are leading the charge.</p>

        <h3>3. The Rise of Signals</h3>
        <p>Reactive primitives like Signals are taking over state management in frameworks like Angular, SolidJS, and Preact, offering fine-grained reactivity without the overhead of heavy virtual DOM diffing.</p>
      `,
            publishDate: new Date('2024-01-15'),
            imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop',
            author: 'Melih',
            category: 'Technology',
            readingTime: 5,
            tags: ['Web Dev', 'AI', 'Trends']
        },
        {
            id: 2,
            title: 'Understanding Angular Signals',
            summary: 'A deep dive into Angular Signals, how they differ from RxJS, and why they are changing the way we manage state in Angular applications.',
            content: `
        <p>Angular Signals represent a significant shift in how we think about reactivity in Angular. Unlike RxJS observables, which handle streams of events over time, Signals represent values that can change.</p>

        <h3>What are Signals?</h3>
        <p>A Signal is a wrapper around a value that can notify interested consumers when that value changes. This creates a dependency graph that allows Angular to update only the parts of the DOM that actually changed.</p>
      `,
            publishDate: new Date('2023-12-10'),
            imageUrl: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=2070&auto=format&fit=crop',
            author: 'Melih',
            category: 'Angular',
            readingTime: 8,
            tags: ['Angular', 'State Management', 'Signals']
        },
        {
            id: 3,
            title: 'The Art of Clean Code',
            summary: 'Practical tips and best practices for writing maintainable, readable, and efficient code that your future self will thank you for.',
            content: `
        <p>Writing code is easy. Writing clean, maintainable code is an art form. It requires discipline, practice, and a commitment to quality.</p>

        <h3>Naming Matters</h3>
        <p>Variables should be nouns, functions should be verbs. Avoid single-letter variable names like 'x' or 'data'. Be descriptive.</p>

        <h3>Functions Should Do One Thing</h3>
        <p>The Single Responsibility Principle applies to functions too. If your function is doing "A" AND "B", break it down into two functions.</p>
      `,
            publishDate: new Date('2023-11-05'),
            imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop',
            author: 'Melih',
            category: 'Programming',
            readingTime: 6,
            tags: ['Clean Code', 'Best Practices']
        }
    ];

    constructor() { }

    getPosts(): BlogPost[] {
        return this.blogPosts;
    }

    getPostById(id: number | string): BlogPost | undefined {
        return this.blogPosts.find(post => post.id == id);
    }
}
