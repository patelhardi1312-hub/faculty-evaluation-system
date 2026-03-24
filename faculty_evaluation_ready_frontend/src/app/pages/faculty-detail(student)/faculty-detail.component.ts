import { RouterModule } from '@angular/router';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-faculty-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './faculty-detail.component.html',
  styleUrls: ['./faculty-detail.component.css']
})
export class FacultyDetailComponent {

  name: string = '';
  isGirl: boolean = true;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {

      const rawName = decodeURIComponent(params.get('name') || '')
                        .toLowerCase()
                        .trim();

      if (rawName.includes('suhani')) this.name = 'suhani';
      else if (rawName.includes('neel')) this.name = 'neel';
      else if (rawName.includes('hardi')) this.name = 'hardi';
      else if (rawName.includes('arvind')) this.name = 'arvind';
      else if (rawName.includes('asha')) this.name = 'asha';
      else if (rawName.includes('elvish')) this.name = 'elvish rao';
      else this.name = '';

      this.isGirl = ['suhani','hardi','asha'].includes(this.name);
    });
  }


  // ⭐ FACULTY DATA
  get data(): any {

    const all: any = {

      suhani: {
        intro: "Prof. Suhani Shah is a dedicated academician known for simplifying complex machine learning concepts. Her teaching blends theory with real-world applications, helping students become industry-ready.",
        work: "6+ years academic teaching experience with specialization in Machine Learning.",
        subjects: "Advanced Machine Learning",
        students: "500+",
        awards: "Best Faculty Award (2022)"
      },

      neel: {
        intro: "Prof. Neel Sanghvi is passionate about Data Science and analytics. His practical teaching style encourages problem-solving and analytical thinking.",
        work: "6+ years teaching Data Science & AI.",
        subjects: "Data Science",
        students: "520+",
        awards: "Excellence in Teaching"
      },

      hardi: {
        intro: "Prof. Hardi Patel focuses on interactive learning and modern AI techniques. She strongly believes in project-based education.",
        work: "8+ years teaching with strong industry exposure.",
        subjects: "Artificial Intelligence",
        students: "650+",
        awards: "Innovation in Teaching Award"
      },

      arvind: {
        intro: "Prof. Arvind Meghani specializes in Full Stack Development and prepares students for real-world software careers.",
        work: "7+ years academic experience.",
        subjects: "Full Stack",
        students: "540+",
        awards: "Student Choice Award"
      },

      asha: {
        intro: "Prof. Asha Jain motivates students through creative teaching strategies and hands-on programming sessions.",
        work: "7+ years experience.",
        subjects: "Cross Platform Development",
        students: "580+",
        awards: "Top Mentor Award"
      },

      "elvish rao": {
        intro: "Prof. Elvish Rao is known for simplifying database concepts and making learning engaging.",
        work: "7+ years teaching Data Warehousing.",
        subjects: "Data Warehouse",
        students: "600+",
        awards: "Academic Excellence Award"
      }
    };

    return all[this.name] || null;
  }

  goHome() {
    this.router.navigate(['/home']);
  }

  goFeedback() {
    this.router.navigate(['/evaluation', this.name]);
  }
}
