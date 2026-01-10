import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Project } from '../../core/models/project';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Dashboard',
      description: 'A comprehensive dashboard for managing products, orders, and customers. Features real-time analytics and dark mode support.',
      technologies: ['Angular', 'TypeScript', 'SCSS', 'Chart.js'],
      githubUrl: 'https://github.com/egemencamozu',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management tool with drag-and-drop functionality, user assignments, and deadline tracking.',
      technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
      githubUrl: 'https://github.com/egemencamozu',
      imageUrl: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=2032&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'Weather Forecast App',
      description: 'A beautiful weather application providing 7-day forecasts, air quality index, and location-based weather updates.',
      technologies: ['Vue.js', 'OpenWeather API', 'Tailwind CSS'],
      githubUrl: 'https://github.com/egemencamozu',
      imageUrl: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=2070&auto=format&fit=crop'
    }
  ];
}
