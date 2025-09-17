import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  price: number;
}

@Injectable({ providedIn: 'root' })
export class SearchService {
  private apiUrl = 'http://localhost:8080/api/products';


  private termSubject = new BehaviorSubject<{ term: string; filter: 'name'|'id'|'category' } | null>(null);
  public term$ = this.termSubject.asObservable();

  constructor(private http: HttpClient) {}


  search(term: string, filter: 'name' | 'id' | 'category' = 'name'): Observable<Product[]> {
    let params = new HttpParams().set('filter', filter).set('q', term);
    return this.http.get<Product[]>(`${this.apiUrl}/search`, { params });
  }


  setTerm(term: string, filter: 'name'|'id'|'category' = 'name') {
    const t = term?.trim() ?? '';
    this.termSubject.next(t.length ? { term: t, filter } : null);
  }


  getCurrent() {
    return this.termSubject.getValue();
  }
}
