import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgFor],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard {

  toggleTheme() {
  const html = document.documentElement;
  const isDark = html.classList.contains('dark');

  if (isDark) {
    html.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  } else {
    html.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  }
}
constructor() {
  this.calculateStats();
    this.startCountAnimation();
  const saved = localStorage.getItem('theme');

  if (saved === 'dark') {
    document.documentElement.classList.add('dark');
  }
}


  userName = "Mangesh";

  recentBlogs = [
    {
      title: "How to Improve Writing Skills",
      description: "Learn how to express thoughts clearly and create engaging blog content...",
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKs0Qh4NmL7J5E6VHEpg1xPGopgCa1HOv2-Q&s"
    },
    {
      title: "Top 10 Tips for Bloggers",
      description: "These tips will help you grow your blog audience and boost engagement...",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7Gfel-AapoSZTh5Lnp4WWv4lypUWN7wbqZg&s"
    },
    {
      title: "Why Blogging is Powerful",
      description: "Blogging helps you share knowledge, build presence, and inspire people...",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz0blRVoVS2nhV2k6wO3uHyAknizH3AvRwhg&s"
    }
  ];

  totalBlogs = 0;
  publishedBlogs = 0;
  draftBlogs = 0;

  animatedTotal = 3;
  animatedPublished = 0;
  animatedDrafts = 0;


  calculateStats() {
    this.totalBlogs = this.recentBlogs.length;
    this.publishedBlogs = 0;  // Example values
    this.draftBlogs = this.totalBlogs - this.publishedBlogs;
  }

  startCountAnimation() {
    this.animateValue('animatedTotal', this.totalBlogs, 500);
    this.animateValue('animatedPublished', this.publishedBlogs, 600);
    this.animateValue('animatedDrafts', this.draftBlogs, 700);
  }

  animateValue(property: string, target: number, duration: number) {
    let start = 0;
    const step = target / (duration / 16);

    const interval = setInterval(() => {
      start += step;
      if (start >= target) {
        start = target;
        clearInterval(interval);
      }
      (this as any)[property] = Math.floor(start);
    }, 16);
  }

  createBlog() {
    console.log("Create blog clicked");
    alert("Redirecting to Blog Editor...");
  }
}
