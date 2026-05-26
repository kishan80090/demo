import { Component } from '@angular/core';

@Component({
  selector: 'app-imagemodify',
  imports: [],
  templateUrl: './imagemodify.html',
  styleUrl: './imagemodify.css',
})
export class Imagemodify {
  
  defaultImage = "pic/a.jpg";

  currentImage = this.defaultImage;
 
  showImage(img:any)
  {
    this.currentImage = img;
  }

  resetImage()
  {
    this.currentImage = this.defaultImage;
  }


}
