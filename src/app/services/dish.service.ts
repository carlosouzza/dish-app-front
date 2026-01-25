import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, map } from 'rxjs';
import { Dish } from '../models';


@Injectable({
  providedIn: 'root'
})
export class DishService {
  private apiUrl = 'https://comanda-digital-4c2x.onrender.com/api/dishes';

  private dishesSubject = new BehaviorSubject<Dish[]>([]);
  public dishes$ = this.dishesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getDishes(): Observable<Dish[]> {
    return this.http.get<Dish[]>(this.apiUrl).pipe(
      map(dishes =>
        dishes.map(dish => ({
          ...dish,
          photoUrl: (dish as any).imageUrl
        }))
      ),
      tap(dishes => this.dishesSubject.next(dishes))
    );
  }

  getDish(id: number): Observable<Dish> {
    return this.http.get<Dish>(`${this.apiUrl}/${id}`).pipe(
      map(dish => ({
        ...dish,
        photoUrl: (dish as any).imageUrl
      }))
    );
  }

  createDish(dish: Dish): Observable<Dish> {
    const backendDish = {
      ...dish,
      imageUrl: dish.photoUrl
    };
    delete backendDish.photoUrl;

    return this.http.post<Dish>(this.apiUrl, backendDish);
  }

  updateDish(id: number, dish: Dish): Observable<Dish> {
    const backendDish = {
      ...dish,
      imageUrl: dish.photoUrl
    };
    delete backendDish.photoUrl;

    return this.http.put<Dish>(`${this.apiUrl}/${id}`, backendDish);
  }

  deleteDish(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
