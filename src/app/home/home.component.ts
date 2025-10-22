import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Data2Service } from "../data2.service";
import { Book } from "../data2.service"

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  // Use any[] because backend may return either `id` or `Id` casing.
  books: any[] | undefined;
  constructor(private dservice: Data2Service) { }
  ngOnInit(): void {
    this.dservice.readAll().subscribe(
      response => {
        // Normalize id property so templates/components that use either `Id` or `id` work.
        if (Array.isArray(response)) {
          this.books = response.map((b: any) => ({
            ...b,
            Id: b.Id ?? b.id,
            id: b.id ?? b.Id,
          }));
        } else {
          this.books = [];
        }
      },
    );  
  }
}
