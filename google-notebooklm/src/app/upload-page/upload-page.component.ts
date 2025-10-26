import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-upload-page',
  standalone: true,
  imports: [],
  templateUrl: './upload-page.component.html',
  styleUrl: './upload-page.component.css'
})
export class UploadPageComponent {
  constructor(public router:Router){}
  gotoHome(){
    console.log('clicked');
    this.router.navigate(['/home']);
  }
}
