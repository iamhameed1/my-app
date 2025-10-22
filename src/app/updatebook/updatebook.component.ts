import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Data2Service } from "../data2.service";

@Component({
  selector: 'app-updatebook',
  templateUrl: './updatebook.component.html',
  styleUrls: ['./updatebook.component.scss']
})
export class UpdatebookComponent implements OnInit {
  message = ""; title = ""; description = ""; price = ""; cata = "";id = "";
  myImage ="";
  images!: File;

  constructor(private route: ActivatedRoute,private dservice: Data2Service ) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.dservice.search(this.id).subscribe(
      response => {   
        this.title = response.title;
        this.price = response.price;
        this.description = response.description;
        this.cata = response.cata;
        // Debug: log the response so we can see what property contains the image name
        console.log('search response (raw):', response);
        // Prefer images/ path on server, but some endpoints may save to img/.
        const imageName = response?.image ?? null;
        if (imageName) {
          // Try /images first, then /img, otherwise fallback to placeholder.
          const imagesUrl = `http://127.0.0.1:8085/images/${imageName}`;
          const imgUrl = `http://127.0.0.1:8085/img/${imageName}`;
          // Use an async check via fetch HEAD to see which path exists.
          this.checkImageUrl(imagesUrl, imgUrl).then(url => {
            this.myImage = url;
          }).catch(() => {
            this.myImage = '/assets/placeholder.svg';
          });
        } else {
          this.myImage = '/assets/placeholder.svg';
        }
      }
    );
 
  }

  // Try imagesUrl, fallback to imgUrl, then placeholder. Returns chosen URL.
  private async checkImageUrl(imagesUrl: string, imgUrl: string): Promise<string> {
    try {
      const resp = await fetch(imagesUrl, { method: 'HEAD' });
      if (resp.ok) return imagesUrl;
    } catch (e) {
      // ignore
    }
    try {
      const resp2 = await fetch(imgUrl, { method: 'HEAD' });
      if (resp2.ok) return imgUrl;
    } catch (e) {
      // ignore
    }
    return '/assets/placeholder.svg';
  }
deleteclick() {
    this.dservice.delete(this.id).subscribe(data => {
       this.message=  data.id  + "  Book  has been deleted sucessfully ";
   });
   }
  fileChange(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.images = file;
    }
  }
  sendclick() {
    let formData = new FormData();
    formData.append("file_pic", this.images);
    formData.append("title", this.title);
    formData.append("price", this.price);
    formData.append("description", this.description);
    formData.append("cata", this.cata);
    this.dservice.update(this.id, formData).subscribe(data => {
      this.message = "  Book  has been  updated ";
    });
  }
}

