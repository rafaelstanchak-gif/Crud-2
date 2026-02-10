import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsuarioService, Usuario } from '../service/usuario.service';

@Component({
  selector: 'app-usuario-lista',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usuario-lista.component.html',
  styleUrl: './usuario-lista.component.css'
})
export class UsuarioListaComponent implements OnInit {
  // guardar os usuários vindos do banco
  usuarios: Usuario[] = [];
  loading: boolean = false;

  constructor(
    private service: UsuarioService,
    private cd: ChangeDetectorRef 
  ) {}

  ngOnInit() {
    console.log("Iniciando a listagem de usuários...");
    this.carregarUsuarios();
  }

  carregarUsuarios() {
    this.loading = true;
    this.cd.detectChanges(); // loading 

    // servidor Node na porta 8080
    this.service.listar().subscribe({
      next: (dados) => {
        console.log("Sucesso! Usuarios carregados do MySQL");
        this.usuarios = dados;
        this.loading = false;
        this.cd.detectChanges(); // Atabela com dados
      },
      error: (erro) => {
        console.error("Ops, deu algo errado no carregamento:", erro);
        this.loading = false;
        this.cd.detectChanges();
      }
    });
  }

  // mandar o usuário pro formulário lá em cima
  prepararEdicao(user: Usuario) {
    console.log("Mandando para o formulário o usuário: ", user.nome);
    this.service.selecionarParaEdicao(user);
  }

  // deletar - com confirmação manual
  deletar(id: number) {
    if (confirm("Tem certeza que quer apagar esse registro? Não tem volta!")) {
      this.service.remover(id).subscribe(() => {
        alert("Usuário removido!");
        this.carregarUsuarios(); // recarrega a lista depois de apagar
      });
    }
  }
}