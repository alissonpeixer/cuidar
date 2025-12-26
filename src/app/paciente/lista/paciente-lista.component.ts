import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { PoPageAction, PoTableAction, PoTableColumn, PoTableComponent } from '@po-ui/ng-components';
import { Paciente, PacienteLista } from '../interface/paciente';
import { PacienteService } from '../service/paciente.service';

@Component({
    selector: 'app-paciente-lista',
    templateUrl: './paciente-lista.component.html',
    styleUrls: ['./paciente-lista.component.css'],
    standalone: false
})
export class PacienteListaComponent implements OnInit {

  dadosTabelaPrincipal: Array<Paciente> = [];


  constructor(
    private route: Router,
    private pacienteService: PacienteService
  ) { }

  @ViewChild('tabelaPrincipal', {static: true}) tabelaPrincipal!: PoTableComponent;

  public readonly tabelaPrincipalColumns: Array<PoTableColumn> = [
    { property: 'cadastro_ativo' , label: 'Ativo?' , type: 'label' , labels:
      [
        {value: 'S'                 , label: 'Sim'               , color: '#00c90d'},
        {value: 'N'                 , label: 'Não'               , color: '#f54242'}
      ]
    },
    { property: 'codigo'         , label: 'Código'},
    { property: 'nome_completo'  , label: 'Nome Completo'},
    { property: 'genero' , label: 'Gênero' , type: 'label' , labels:
      [
        {value: 'M'                 , label: 'Masculino'         , color: '#006fc9'},
        {value: 'F'                 , label: 'Feminino'          , color: '#c90075'},
      ]
    },
    { property: 'data_nascimento', label: 'Data de Nascimento', type: 'dateTime', format: 'dd/MM/yyyy'},
    { property: 'data_admissao'  , label: 'Data de Admissão'  , type: 'dateTime', format: 'dd/MM/yyyy'},
  ];

  public tabelaPrincipalUserColumns: Array<PoTableColumn> = [...this.tabelaPrincipalColumns];

  public readonly tabelaPrincipalActions: Array<PoTableAction> = [
    { icon: 'po-icon-edit', label: '', action:  this.goToEdicao.bind(this) },
  ];


  public readonly pageActions: Array<PoPageAction> = [
    { label: 'Cadastrar', action: this.goToCadastro.bind(this) }
  ];

  ngOnInit() {
    this.getDados();
  }

  getDados(): void {
    this.pacienteService.listar().subscribe((res)=>{
      this.dadosTabelaPrincipal = res.items;

      const colunas = JSON.parse(localStorage.getItem('colunas-tabela-paciente') || '[]') as Array<PoTableColumn>;

      if(colunas.length) {
        this.tabelaPrincipalUserColumns = colunas;
      }
    });
  }

  salvarColunas(): void {
    localStorage.setItem('colunas-tabela-paciente', JSON.stringify(this.tabelaPrincipal['_columns']));
  }

  restaurarColunasPadrao(): void {
    localStorage.removeItem('colunas-tabela-paciente');
    this.tabelaPrincipalUserColumns = [...this.tabelaPrincipalColumns];
  }

  goToEdicao(item: PacienteLista): void {
    this.route.navigate(['paciente', 'editar-cadastro', item.codigo]);
  }

  goToCadastro(): void {
    this.route.navigateByUrl('/paciente/cadastro');
  }
}
