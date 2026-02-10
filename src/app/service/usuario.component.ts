import { Component, OnInit } from '@angular/core';
import { UsuarioService } from './usuario.service';
import { Usuario } from './usuario.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-usuario-lista',
  standalone: true, 
  imports: [CommonModule], 
  templateUrl: './usuario.component.html'
})
export class UsuarioListaComponent implements OnInit {
  usuarios: Usuario[] = [];

  constructor(private service: UsuarioService) {}

  ngOnInit(): void {
    this.carregarUsuarios();
  }

  carregarUsuarios(): void {
    this.service.listar().subscribe(dados => this.usuarios = dados);
  }

  deletar(id: number): void {
    if(confirm('Deseja remover este usuário?')) {
      this.service.remover(id).subscribe(() => this.carregarUsuarios());
    }
  }
}