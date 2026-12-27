

/* manipulacão de objetos tipo coluna */
	function jtable_cols_properties(_nid, _col_id, _col_input_obj){
		var _col_obj = {
			id: _col_id,	
			label: '',			/* texto a ser exibido */
			align: 'left',		/* alinhamento do texto */
			textalign: '',		/* alinha mento do texto da celula, herda de align */
	
			/* tipo de formatacao de dados da celula
	
				vazio: nao aplica
				stime: tempo em segundos, formatar como tempo em horas, minutos, segundos e dias
				timestamp: tempo em timestamp, converter para data/hora
				unixdate_br: tempo em formato data unix (aaaa-mm-dd) representar em data brasileira (dd/mm/aaaa)
				unixdatetime_br: tempo em formato data unix com tempo, representar em data/hora brasileira
				number: numero inteiro
			*/
			type: '',
	
			/*
				exibir/ocultar coluna
					false=nao exibir
					true=exibir (padrao)
	
			*/
			visible: true,
	
			width: 0,			/* largura da coluna, 0=auto ou outro valor (inteiro) */
			values: false,		/* array/objeto com tradução de valores reais pelos especificados */
			images: false,		/* array/objeto com associacao de valores a CSS do icone internos */
			fix_image: '',		/* imagem fixa no valor das celulas, sobrepoe .images caso o valor nao seja encontrado */
			icon: _col_id,		/* nome da classe do icone */
			show_icon: true,	/* exibir o icone? sobrepoe opcao global do gride caso desativado */
			show_label: true,
			nowrap: false,		/* evitar quebra de linha? */
			style: ''			/* estilo adicional do valor da colunas */

		};

		/* importar propriedades do parametro */
		if('object'==typeof(_col_input_obj))
			for(var _cidx in _col_input_obj)
				_col_obj[_cidx]=_col_input_obj[_cidx];

		// criticas basicas
		if(_col_obj.label=='') _col_obj.label = _col_id;
		if(_col_obj.align != 'center' && _col_obj.align != 'right' && _col_obj.align != 'left') _col_obj.align='left';
		if(_col_obj.textalign=='') _col_obj.textalign = _col_obj.align;
		_col_obj.visible = (_col_obj.visible?true:false);
		_col_obj.show_icon = (_col_obj.show_icon?true:false);

		//if(typeof(_col_obj.images)!='object') _col_obj.images = false;
		//if(typeof(_col_obj.values)!='object') _col_obj.values = false;
		
		// analise de valores para traducao
		if('object'==typeof(_col_obj.values)){
			for(var _jx in _col_obj.values) _col_obj.values[_jx] = jlang_detect(_col_obj.values[_jx]);
		}else{
			_col_obj.values = false;
		}

		// traducao automatica da coluna
		if(_col_obj.label!='') _col_obj.label = jlang_detect(_col_obj.label);

		if(!_col_obj.show_icon) _col_obj.icon = '';
		_col_obj.nowrap = (_col_obj.nowrap?true:false);
		
		// identificador do cabecalho
		_col_obj.header_id = 'jtable_'+_nid+'_col_'+_col_id;
		_col_obj.header_dir_id = 'jtable_'+_nid+'_cold_'+_col_id;
		
		return(_col_obj);
	}


	/* fazer consolidação dos dados oficiais de colunas visiveis */
	function jtable_sync_cols(_nid){
		/* tratar colunas e preparar cabeçalho */
		if('object'!=typeof(jtable_list[_nid].cols)) jtable_list[_nid].cols = {};

		// sanatizar coluna por coluna
		var _cols = {};			// nova declaracao de colunas completado
		var _count = 0;			// contagem de colunas
		for(var _col_idx in jtable_list[_nid].cols){
			// coluna destruida
			if('object'!=typeof(jtable_list[_nid].cols[_col_idx])) continue;

			// criticar propriedades
			_cols[_col_idx] = jtable_cols_properties(_nid, _col_idx, jtable_list[_nid].cols[_col_idx]);
			if(_cols[_col_idx].visible) _count++;
		}
		// colocar objeto de colunas sanatizadas no lugar das colunas criadas pelo usuario
		jtable_list[_nid].cols = _cols;
		jtable_list[_nid].cols_count = _count;


		// coluna de filtragem de selecao
		if(jtable_list[_nid].selmode){
			var _first_col = '';
			var _index_found = 0;
			if('string'!=typeof(jtable_list[_nid].index)) jtable_list[_nid].index = '';
			for(var _col_idx in jtable_list[_nid].cols){
				if(_first_col=='') _first_col = _col_idx;
				// indice nao definido, escolher primeira coluna encontrada
				if(jtable_list[_nid].index==''){
					//stdlib.logit("EMPTY INDEX");
					jtable_list[_nid].index=_col_idx;
					_index_found = 1;
					break;
				}
				if(_col_idx==jtable_list[_nid].index){_index_found=true; break;}
			}
			// coluna configurada nao estava na lista, escolher a primeira coluna encontrada
			if(!_index_found) jtable_list[_nid].index = _first_col;
		}

		// flags para controle de ordenacao
		if(jtable_list[_nid].ordenable && jtable_list[_nid].orderby!=''){
			var _col_order_found = false;
			for(var _col_idx in jtable_list[_nid].cols)
				if(jtable_list[_nid].orderby==_col_idx){
					_col_order_found = true;
					break;
				}
			// caso a coluna nao seja encontrada, colocar em modo default
			if(!_col_order_found) jtable_list[_nid].ordenable = -1;
		}

	}



	// marcar coluna selecionada de ordenacao
	function jtable_col_style_sync(_nid){

		// colunas
		for(var _col_id in jtable_list[_nid].cols){
			var _col =jtable_list[_nid].cols[_col_id];
			var _col_hid = _col.header_id;
			var _col_hid_dir = _col.header_dir_id;
			
			// verificar se é a coluna selecionada
			if(_col_id == jtable_list[_nid].orderby){
				// marcar
				jtable_list[_nid].ordenable=true;
				stdlib.css(_col_hid, 'jtable_header_selected');
				stdlib.css(_col_hid_dir, 'jtable_header_cel jtable_order_'+(jtable_list[_nid].asc?'asc':'desc'));
			}else{
				// remover marca de ordenacao
				stdlib.css(_col_hid, '');
				stdlib.css(_col_hid_dir, 'jtable_header_cel');
			}


		}

		
	}





