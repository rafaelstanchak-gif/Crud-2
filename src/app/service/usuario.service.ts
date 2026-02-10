import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';

// Interface para definir como é um Usuário
export interface Usuario {
  id?: number;
  nome: string;
  email: string;
  password?: string;
  created_at?: string;
}

@Injectable({
  providedIn: 'root' // disponível em todo o app
})
export class UsuarioService {
  // transporta um usuário para edição
  private editarSubject = new Subject<any>();
  usuarioParaEditar$ = this.editarSubject.asObservable();

  // chamado pela Lista
  selecionarParaEdicao(usuario: any) {
    this.editarSubject.next(usuario);
  }
  private http = inject(HttpClient);
  
  private readonly apiUrl = 'http://localhost:8080';

  constructor() { }

  // buscar todos os usuários
  listar(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.apiUrl}/usuarios`);
  }

  // enviar um novo usuário para o Node
  cadastrar(usuario: Usuario): Observable<any> {
    return this.http.post(`${this.apiUrl}/cadastrar`, usuario);
  }

  // remover um usuário pelo ID
  remover(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/remover/${id}`);
  }

  // editar um usuario
  editar(usuario: any): Observable<any> {
  return this.http.put(`${this.apiUrl}/editar`, usuario);
}
}