import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, of } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
import { PokemonListResponse, Pokemon, PokemonResult } from '../models/pokemon.model';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) {}

  getPokemons(offset: number = 0, limit: number = 20): Observable<Pokemon[]> {
    return this.http.get<PokemonListResponse>(`${this.apiUrl}?offset=${offset}&limit=${limit}`).pipe(
      switchMap((response) => {
        const pokemonObservables = response.results.map((pokemon: PokemonResult) =>
          this.http.get<Pokemon>(pokemon.url)
        );
        return forkJoin(pokemonObservables).pipe(
          map((pokemons: Pokemon[]) => pokemons),
          catchError((error) => {
            console.error('Error al obtener los Pokémon:', error);
            return of([]);
          })
        );
      })
    );
  }
}