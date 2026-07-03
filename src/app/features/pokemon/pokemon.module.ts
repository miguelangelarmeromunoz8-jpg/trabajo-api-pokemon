import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonListComponent } from './pages/pokemon-list/pokemon-list.component';
import { PokemonService } from './services/pokemon.service';

@NgModule({
  declarations: [PokemonListComponent],
  imports: [CommonModule],
  providers: [PokemonService] // Proveedor del servicio
})
export class PokemonModule {}