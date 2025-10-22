import { Component, OnInit } from '@angular/core';
import { Data2Service } from "../data2.service";
@Component({
  selector: 'app-insertbook',
  templateUrl: './insertbook.component.html',
  styleUrls: ['./insertbook.component.scss']
})
export class InsertbookComponent implements OnInit {
  message =""; title =""; description ="";price = "";cata = "";
  images!:File ;
  constructor(private dservice: Data2Service) { }
  ngOnInit(): void { 
  }
  fileChange(event:any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.images = file;
    }
  }
  sendclick() {  	
let formData = new FormData();
formData.append("file_pic",this.images);    
formData.append("title",this.title);
formData.append("price", this.price);
formData.append("description",this.description);
formData.append("cata",this.cata);
this.dservice.create(formData).subscribe(
  data => {
    this.message=  data.title  + "  Book  has been added sucessfully ";
  },);
  }
}
