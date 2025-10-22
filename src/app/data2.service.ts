import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export class Book {
  constructor(
    public Id: number,
    public title: string,
    public price: string, 
  ) { }
 }

@Injectable({
  providedIn: 'root'
})
export class Data2Service {
  
  constructor(private httpClient : HttpClient ) { }
  
  readAll(): Observable<any> {
    return this.httpClient.get('http://127.0.0.1:8085/process_index');
  }
  create(data:any): Observable<any> {
    return this.httpClient.post('http://127.0.0.1:8085/process_insert2', data);
  }
  update(id:any, data:any): Observable<any> {
    return this.httpClient.put(`${'http://127.0.0.1:8085/process_update'}/${id}`, data);
  }

  delete(id:any): Observable<any> {
    return this.httpClient.delete(`${'http://127.0.0.1:8085/process_delete'}/${id}`);
  }
  search(id:any): Observable<any> {
    return this.httpClient.get(`${'http://127.0.0.1:8085/process_detail'}/${id}`).pipe(
      map((res: any) => {
        // Normalize image and id keys so consumers have a consistent shape
        const imageName = res?.image ?? res?.Image ?? res?.img ?? res?.filename ?? res?.file ?? res?.image_name ?? null;
        const idVal = res?.Id ?? res?.id ?? res?.bookId ?? null;
        return {
          ...res,
          image: imageName,
          id: idVal,
          Id: idVal
        };
      })
    );
  }

}
