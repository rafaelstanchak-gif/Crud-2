import { Component } from '@angular/core';
import { UsuarioListaComponent } from './usuario-lista/usuario-lista.component';
import { UsuarioFormComponent } from './usuario-form/usuario-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UsuarioListaComponent, UsuarioFormComponent], 
  templateUrl: './app.component.html',
  styleUrl: './app.css'
})
export class AppComponent { }