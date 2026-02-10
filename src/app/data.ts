import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'http://localhost:8080/itens'; 

  constructor(private http: HttpClient) { }

  // Método para buscar os dados do banco
  getItens(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Método para salvar (POST) do formulário para o banco
  salvarItem(dados: any): Observable<any> {
    return this.http.post(this.apiUrl, dados);
  }
}