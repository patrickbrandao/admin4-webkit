<?php
	// @title: Configuração completa
	// @description: Tabela remota com valores/imagens por coluna, templates de célula, linha e seletor, ordenação e todos os eventos.
?>
<script language="javascript">

	function widget_boot(){

//@script-start

	// tabela direta remota, personalizacoes de conteudo
	jtable('table006', {
		cols: {
			id: {
				label: 'Identificador',
				icon: 'key',
				show_icon: false,
				textalign: 'right'
			},
			user: {
				label: 'Nome',
				icon:'user-white',
				width: 150,
				nowrap: true,
				textalign: 'left'
			},
			pass: {
				label: 'Senha',
				icon:'pass',
				align: 'center'
			},
			status: {
				label:'Ativo',
				values: {
					0:"Não",
					1:"Sim"},
				images: {
					1:'enabled',
					0:'disabled'
				}
			},
			comment: {
				label: '$comment',
				icon: 'comment',
				nowrap: true
			}
		},
		loadmethod: 'json',
		url: '/web/samples/_shared/json-table-001.php',
		data: { console: 'users' },
		method: 'POST',
		interval: 3,
		wait: 1,

		// propriedades de selecao
		show_selector: true,
		selmode: 1,
		autoselect: true,
		unselect: true,
		index: 'user',

		// carregamento
		//loading_icon: 'gif-wait-gray',
		loading_icon: 'gif-loading-blue',
		

		// propriedades de ordenamento
		ordenable: true,
		orderby: 'user',
		asc: false,

		// templates personalizado para selectores, linhas e celulas
		// template da coluna <TD>
		celltemplate: {
			user: function(_nid, _row_id, _row_obj, _idx, _rvalue){
				var _user = _row_obj['user'];
				var _icon = 'stop-red';
				if(_user=='farula'||_user=='paulo'){
					_icon = 'play-green';
				}
				return '<span class="jtable_icon sm-'+_icon+' jtable_text">' + _user + '</span>';
			}
		},

		// template da linha <TR>
		rowtemplate: function(_nid, _list_index, _orig_reg){
			var _ret = {};
			var _status = stdlib.toint(_orig_reg['status']);
			if(_status===0){
				_ret.style = 'background-color: #efe;';
				return _ret;
			}
			return true;
		},

		// template do seletor esquerdo da tabela, primeiro <TD> da linha (somente pra tabela com show_selector=true)
		seltemplate: function(_nid, _row_id, _row_obj){
			// exemplo de retorno completo
			if(_row_obj['user']=='torio'){
				return {
					css: '',
					style: 'background-color: #ccf;',
					value: '!!'
				};
			}
			if(!stdlib.toint(_row_obj['status'])){
				return {
					css: '',
					style: 'background-color: #fcc;',
					value: 'X'
				};
			}
			// Returno false oculta a linha
			// return false;
			return true;
		},



		// Captura de eventos do grid:

		// Selecionar linha
		onselect: function(_nid, _selected, _count, _row_id, _row_obj){
			if(_selected){
				stdlib.logit("ONSELECT-ON nid="+_nid+" selected=("+_selected+") count=("+_count+") rowid("+_row_id+") rowobj("+stdlib.debugobj(_row_obj)+")");
			}else{
				stdlib.logit("ONSELECT-OFF nid="+_nid+" selected=("+_selected+") count=("+_count+") rowid("+_row_id+") rowobj("+stdlib.debugobj(_row_obj)+")");
			}
		},

		// Click na linha
		onrowclick: function(_nid, _row_id, _row_obj){
			stdlib.logit("ONCLICK nid="+_nid+" rowid("+_row_id+") rowobj("+stdlib.debugobj(_row_obj)+")");
		},

		// Click na coluna especifica
		oncellclick: function(_nid, _row_id, _row_obj, _cel_id, _cel_value){
			stdlib.logit("ONCELLCLICK["+_cel_id+"] nid="+_nid+" rowid("+_row_id+") rowobj("+stdlib.debugobj(_row_obj)+") _cel_id("+_cel_id+") _cel_value("+_cel_value+")");
		},

		// duplo click na linha
		onrowdblclick: function(_nid, _row_id, _row_obj){
			stdlib.logit("ONDOUBLECLICK nid="+_nid+" rowid("+_row_id+") rowobj("+stdlib.debugobj(_row_obj)+")");
		},

		// duplo click na coluna
		oncelldblclick: function(_nid, _row_id, _row_obj, _cel_id, _cel_value){
			stdlib.logit("ONCELLDOUBLECLICK["+_cel_id+"] nid="+_nid+" rowid("+_row_id+") rowobj("+stdlib.debugobj(_row_obj)+") _cel_id("+_cel_id+") _cel_value("+_cel_value+")");
		},

		// click no seletor de coluna (celula no canto superior esquerdo)
		onselclick: function(_nid){
			stdlib.logit("ONSELCLICK nid="+_nid);
		},

		// click no seletor (celula vazia a esquerda)
		onselrowclick: function(_nid, _row_id, _row_obj){
			stdlib.logit("ONSELROWCLICK nid="+_nid+" rowid("+_row_id+") rowobj("+stdlib.debugobj(_row_obj)+")");
		},

		// click no nome da coluna
		onheaderclick: function(_nid, _col_id){
			stdlib.logit("ONHEADERCLICK nid="+_nid+" _col_id="+_col_id);
		},
		// mouse sobre a linha (mouse entrou encima da linha)
		onrowmouseover: function(_nid, _row_id, _row_obj){
			stdlib.logit("ONROWMOUSEOVER nid="+_nid+" rowid("+_row_id+") rowobj("+stdlib.debugobj(_row_obj)+")");
		},

		// ato de preparacao da tabela
		onprep: function(_nid){
			stdlib.logit("ONPREP nid="+_nid);
		},

		// evento de preenchimento da tabela com conteudo
		onfill: function(_nid){
			stdlib.logit("ONFILL nid="+_nid);
		}

	});

//@script-end

	}

	startup_function = widget_boot;

</script>

<!-- //@html-start -->

<p class="demo-label">Clique nas linhas, células e no seletor para ver os eventos</p>
<div style="max-width: 800px;"><div id="table006"></div></div>

<!-- //@html-end -->
