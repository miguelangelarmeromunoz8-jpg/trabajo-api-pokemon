import { Component, OnInit } from '@angular/core';
import { PokemonService } from '../../services/pokemon.service';
import { Pokemon } from '../../models/pokemon.model';

@Component({
  selector: 'app-pokemon-list',
  templateUrl: './pokemon-list.component.html',
  styleUrls: ['./pokemon-list.component.scss'] // ✅ Asegúrate de que el archivo CSS exista
})
export class PokemonListComponent implements OnInit {
  pokemons: Pokemon[] = [];
  loading: boolean = true;
  error: string | null = null;
  offset: number = 0;
  limit: number = 20;

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
    this.loadPokemons();
  }

  loadPokemons(): void {
    this.loading = true;
    this.error = null;
    this.pokemonService.getPokemons(this.offset, this.limit).subscribe({
      next: (pokemons) => {
        this.pokemons = pokemons;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los Pokémon. Intenta de nuevo.';
        this.loading = false;
      }
    });
  }

  previousPage(): void {
    if (this.offset >= this.limit) {
      this.offset -= this.limit;
      this.loadPokemons();
    }
  }

  nextPage(): void {
    this.offset += this.limit;
    this.loadPokemons();
  }

  // ✅ Métodos para usar en el template
  getPokemonTypes(pokemon: Pokemon): string {
    return pokemon.types.map(t => t.type.name).join(', ');
  }

  getPokemonHP(pokemon: Pokemon): number | undefined {
    return pokemon.stats.find(s => s.stat.name === 'hp')?.base_stat;
  }
}