import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../service/usuario.service';

@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './usuario-form.component.html',
  styleUrl:'./usuario-form.component.css',
})
export class UsuarioFormComponent implements OnInit {
  
  form!: FormGroup;
  mensagem: string = ""; 

  constructor(
    private fb: FormBuilder,
    private service: UsuarioService,
    private cd: ChangeDetectorRef 
  ) {}

  ngOnInit() {
    console.log("Iniciando o formulário de usuários...");
    
    // Criando a estrutura do formulário
    this.form = this.fb.group({
      id: [null],
      nome: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    // Fica cuidando se a lista mandou alguém para editar
    this.service.usuarioParaEditar$.subscribe(res => {
      if (res) {
        console.log("Recebi dados para editar:", res);
        this.form.patchValue(res);
        this.cd.detectChanges(); 
      }
    });
  }

  // Função para limpar tudo
  cancelarEdicao() {
    this.form.reset();
    this.form.get('id')?.setValue(null);
    this.cd.detectChanges();
    console.log("Edição cancelada pelo usuário.");
  }

  //salvar
  salvar() {
    if (this.form.invalid) {
      alert("Preencha todos os campos corretamente!");
      return;
    }

    const dados = this.form.value;

    if (dados.id) {
      //  Alterar
      this.service.editar(dados).subscribe(() => {
        alert("Usuário alterado com sucesso!");
        window.location.reload(); 
      });
    } else {
      //  Cadastrar
      this.service.cadastrar(dados).subscribe(() => {
        alert("Usuário cadastrado com sucesso!");
        window.location.reload();
      });
    }
  }
}