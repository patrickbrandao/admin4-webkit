// funções de startup do grid

/* gerenciamento de tarefas */

	// função construtora do grid
	function jgrid(_sid, _input_config){
		/* efetuar manutenção dos grids abandonados antes de registrar o novo grid */
		jgrid_clean();
		cm_cleanup('jgrid');

		/* importar objeto: propriedades */
		var _jgrid = jgrid_properties(_sid, _input_config);
		var _nid = _jgrid.nid;

		/* limpar caso atual esteja em uso e exportar como GLOBAL */
		//jgrid_clean(_nid);
		cm_clean(_nid, 'jgrid', false);
		
		jgrid_list[_nid] = _jgrid; _jgrid = false;

		/* css do grid - DOM SUPERIOR */
		stdlib.css(jgrid_list[_nid].domid,'jgrid');

		// aplicar estilos disfarcados
		stdlib.style(jgrid_list[_nid].domid, jgrid_list[_nid]);

		/* preencher alvo com html de loading */
		stdlib.set_html(jgrid_list[_nid].domid, jgrid_html_loading(_nid) );

		/* construir esquema de colunas */
		jgrid_build_schema(_nid);

		/* preenchimento baseado no tipo */
		//stdlib.logit("jgrid method="+jgrid_list[_nid].loadmethod);
		switch(jgrid_list[_nid].loadmethod){
			case 'list':
				// construir grid
				//stdlib.logit("PLAY["+_nid+"] Build static");
				jgrid_update(_nid);
				break;
			case 'json':
				// iniciar motor remoto
				//stdlib.logit("PLAY["+_nid+"] Build REMOTE");
				jgrid_remote_up(_nid);
				break;
		}
	}

	// Obter objeto do componente
	function jgrid_component_get(_nid){
		if('object'==typeof(jgrid_list[_nid])) return jgrid_list[_nid];
		return false;
	}



	// Retornar propriedade especifica do componente jgrid
	function jgrid_var(_xid, _propertie_name){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'jgrid')) return false;
		if(!cm_checkup(_nid, 'jgrid')) return false;
		var _obj = jgrid_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		var _propertie_value = (_obj[_propertie_name]);
		return _propertie_value;
	}

	// Retornar objeto de configuracao da jgrid
	function jgrid_obj(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'jgrid')) return false;
		if(!cm_checkup(_nid, 'jgrid')) return false;
		var _obj = jgrid_list[_nid];
		return _obj;
	}


	// atualizar conteudo da tabela baseado no tipo
	function jgrid_refresh(_xid, _input){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);

		//stdlib.logit("REFRESH["+_nid+"] Call, method="+jgrid_list[_nid].loadmethod);

		if('object'!=typeof(jgrid_list[_nid])) return(false);

		// caso _input esteja definido, mesclarar propriedades
		var _tof = typeof(_input);
		switch(_tof){
			case 'function':
				jgrid_list[_nid].onposrefresh = (_input);
				_input = false;
				break;
			case 'object':
				if(_tof=='object') for(var _kx in _input) jgrid_list[_nid][_kx] = (_input[_kx]);
				break;
		}

		// metodo atual
		switch(jgrid_list[_nid].loadmethod){
			case 'list':
				// construir grid
				jgrid_update(_nid, _input);
				break;
			case 'json':
				// iniciar motor remoto
				jgrid_remote_up(_nid);
				break;

		}
		return(true);
	}

	// preenher conteudo da tabela com a lista interna
	function jgrid_update(_xid, _list){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);

		// stdlib.logit("UPDATE["+_nid+"] Call");

		if('object'!=typeof(jgrid_list[_nid])) return(false);
		if('object'==typeof(_list)) jgrid_list[_nid].list = (_list);

		// obter lista para impressao (prepare ja salva lista ordenada no componente)
		// var _list = jgrid_prepare(_nid);
		var _list = jgrid_list[_nid].list;

		// stdlib.logit("CONTENT_BUIL["+_nid+"] LINES: "+stdlib.debugobj(_list));

		// limpar lista
		stdlib.set_html(jgrid_list[_nid].grid_id, '');


		// incronizar itens da lista com modelo padrao
		jgrid_stdcell_sync(_nid);

		// obter objeto mestre do GRID
		var _gid = document.getElementById(jgrid_list[_nid].grid_id);
		if(!_gid) return false;


		// determinar limites, 0=automatico
		// - numero de colunas (celulas em serie)
		var _total = jgrid_list[_nid].count;
		var _colllimit = jgrid_list[_nid].collimit;
		var _linelimit = jgrid_list[_nid].linelimit;

		// flag para separador a esquerda: a=junto, b=1 tab
		var _lineflag = 'a';


		// Determinar o limite de colunas
		var _exp = 0;
		if(_linelimit){
			// limite de linhas estabelecido, determinar
			// quantidade de colunas necessarias
			_colllimit = Math.ceil(_total / _linelimit);

		}else if(_colllimit){
			// limite de colunas estabelecido, determinar
			// quantidade de linhas necessarias
			_linelimit = Math.ceil(_total / _colllimit);

		}else{
			// detectar proximo numero quadrado sequencial (1*1, 2*2, 3*3, ...)
			var _x = 1;
			var _n = 0;
			
			//stdlib.logit("Procurar proximo quadrado apos "+_total);
			while(_exp < _total){
				_exp = (_x * _x);
				_n = _x++;
			}
			_colllimit = _n++;
			_linelimit = _n;
		}
		// stdlib.logit('Parametros: _exp='+_exp+' style_size='+jgrid_list[_nid].style_size+' style='+jgrid_list[_nid].style+' _total='+_total+' _colllimit='+_colllimit+' _linelimit='+_linelimit);

		// evento pos preenchimento
		if(typeof(jgrid_list[_nid].onprefill)=='function') jgrid_list[_nid].onprefill(_nid, _total);

		// pegar celula por celula
		var _cell_count = 0;
		var _line_count = 0;
		var _col_count = 0;
		var _xline = false;
		var _style = jgrid_list[_nid].style;
		var _style_size = jgrid_list[_nid].style_size;
		for(var _id in jgrid_list[_nid].list){
			var _cell = jgrid_list[_nid].list[_id];

			var _cell_domid = 'jgrid_cell_'+_nid+'_'+_id;
			var _cell_css = 'jgrid_'+_style+'_line jgrid_'+_style+'_line_' + jgrid_list[_nid].style_size + '_' + _lineflag;

			// numero da linha
			if(_line_count===0){
				_cell_css += ' jgrid_'+_style+'_line_first';
			}else if(_line_count===1){
				_cell_css += ' jgrid_'+_style+'_line_second';
			}else{
				_cell_css += ' jgrid_'+_style+'_line_middle';
			}

			// criar objeto LINHA
			if(!_xline){
				_xline = document.createElement('DIV');
				// id
				_xline.setAttribute('id', _cell_domid);
				// classe
				_xline.setAttribute('class', _cell_css);
				_line_count++;
			}

			// Cor da celula
			//var _color = 'jgrid_hcp'+jgrid_list[_nid].palette+'_'+_cell.status;
			var _color = 'jgrid_hcp'+jgrid_list[_nid].palette+'_';
			_color += (_cell.status <= 20 ? _cell.status : 'z' );
			/*
			if(_cell.status >= 0 && _cell.status <= 9){
				_color += _cell.status;
			}else if(_cell.status===10){
				_color += 'a';
			}else{
				// desconhecido, desconhecido
				_color += '0';
			}
			*/

			// Criar OBJETO INTERNO
			//--------------------------------------------------------------
			var _xcell = document.createElement('DIV');
			_xcell.setAttribute('class', 'jgrid_'+_style+'_cell jgrid_'+_style+'_'+jgrid_list[_nid].style_size+'_border jgrid_'+_style+'_bnb');

			// eventos do item
			if(typeof(jgrid_list[_nid].oncellclick)=='function'||jgrid_list[_nid].selmode)
				_xcell.onclick = (function(_n, _i){ return function(){ jgrid_oncellclick(_n, _i); }; })(_nid, _id);

			if(typeof(jgrid_list[_nid].oncelldblclick)=='function')
				_xcell.ondblclick = (function(_n, _i){ return function(){ jgrid_oncelldblclick(_n, _i); }; })(_nid, _id);

			if(typeof(jgrid_list[_nid].onmouseover)=='function')
				_xcell.onmouseover = (function(_n, _i){ return function(){ jgrid_onmouseover(_n, _i); }; })(_nid, _id);

			if(typeof(jgrid_list[_nid].onmouseout)=='function')
				_xcell.onmouseout = (function(_n, _i){ return function(){ jgrid_onmouseout(_n, _i); }; })(_nid, _id);

			_xcell.innerHTML = '<div class="jgrid_'+_style+'_'+jgrid_list[_nid].style_size+'1 '+_color+'">';

			_xline.appendChild(_xcell);
			_col_count++;
			_cell_count++;

			// linha pronta ?
			if(_col_count >= _colllimit){
				_col_count = 0;
				_lineflag = (_lineflag==='a' ? 'b' : 'a');

				// inserir linha no grid
				_gid.appendChild(_xline);
				_xline = false;
			}
		}

		// linha remanescente
		if(_xline){
			_gid.appendChild(_xline);
			_xline = false;
		}


		// destruir marcacao simples caso o registro tenha simudo apos update dos itens
		if(jgrid_list[_nid].selmode===1){
			var _do_onselect = false;

			// diferenca entre atual e anterior, disparar evento
			// caso haja diferenca ou caso seja igual mas o registro nao exista
			if(_selstart !== jgrid_list[_nid].selected || (jgrid_list[_nid].selected != false && !_selitem_found))
				_do_onselect = true;
			//-

			// item nao encontrado, garantir que nao vai haver selecao armazenada
			if(!_selitem_found){
				jgrid_list[_nid].selected = false;
				stdlib.css(jgrid_list[_nid].selected_domid, 'jgrid_row');
				jgrid_list[_nid].selcount = 0;
			}
			
			// executar evento de selecao para cientizar componentes dependentes
			if(_do_onselect && 'function'==typeof(jgrid_list[_nid].onselect))//
				jgrid_list[_nid].onselect(_nid, jgrid_list[_nid].selected, jgrid_list[_nid].selcount);
			//-
		}
		// auto-selecao
		if(jgrid_list[_nid].selmode && jgrid_list[_nid].autoselect && !jgrid_list[_nid].selcount && (!jgrid_list[_nid]._first_sel || !jgrid_list[_nid].unselect)){
			jgrid_list[_nid]._first_sel = true;
			//stdlib.logit("Auto select first row="+_first_row_id);
			jgrid_select(_nid, _first_row_id, _first_row_obj);
			//oncellclick(_nid, _first_row_id);
			_selitem_found = true;
			jgrid_list[_nid].selcount = 1;
			jgrid_list[_nid].selected_domid = (_first_row_domid);
		}

		// evento pos preenchimento
		if(typeof(jgrid_list[_nid].onfill)=='function') jgrid_list[_nid].onfill(_nid);

		// evento temporario pos-preenchimento
		if(typeof(jgrid_list[_nid].onposrefresh)=='function'){
			var _fnc = jgrid_list[_nid].onposrefresh;
			jgrid_list[_nid].onposrefresh = false;
			_fnc(_nid);
		}

		// Evento de boot
		if(typeof(jgrid_list[_nid].onload)=='function'){
			var _fnc = jgrid_list[_nid].onload;
			jgrid_list[_nid].onload = false;
			_fnc(_nid);
		}

	}

	/* recarregar tabela */
	// função construtora do grid
	function jgrid_reload(_xid, overwrite_options){
		var _nid = stdlib.importxid(_xid);
		//if(!jgrid_checkup(_nid)) return(false);
		if(cm_engine_autoclean(_nid, 'jgrid')) return false;

		//stdlib.logit("RELOAD["+_nid+"] overwrite:"+stdlib.debugobj(overwrite_options));

		//stdlib.set_html('debug', '');
		//stdlib.logit("Reloading "+_nid);

		/* efetuar manutenção dos grids abandonados antes de registrar o novo grid */
		//jgrid_cleanup();
		cm_cleanup('jgrid');

		/* importar objeto: propriedades */
		if(typeof(overwrite_options)=='object')
			/* subscrever */
			for(var _widx in overwrite_options) jgrid_list[_nid][_widx] = (overwrite_options[_widx]);

		/* css do grid - DOM SUPERIOR */
		stdlib.css(jgrid_list[_nid].domid, 'jgrid jgrid_'+jgrid_list[_nid].style);
		stdlib.style(jgrid_list[_nid].domid, jgrid_list[_nid]);

		/* preencher alvo com html de loading */
		stdlib.set_html(jgrid_list[_nid].domid, jgrid_html_loading(jgrid_list[_nid]));

		/* construir esquema de colunas */
		//stdlib.logit("Build Schema "+_nid);
		jgrid_build_schema(_nid);
		
		// reload deve mostrar conteudo mesmo se ele for igual ao conteudo
		// ja mostrado

		// registrar propriedade modified original
		jgrid_list[_nid]._modified = (jgrid_list[_nid].modified);

		// alterar para forçar carregamento
		jgrid_list[_nid].modified = false;

		/* preenchimento baseado no tipo */
		switch(jgrid_list[_nid].loadmethod){
			case 'list':
				// construir grid
				jgrid_update(_nid);
				break;
			case 'json':
				// iniciar motor remoto
				jgrid_remote_up(_nid);
				break;
		}

		return(true);
	}


	// alterar propriedades da colmeia
	function jgrid_set(_xid, overwrite_options){
		var _nid = stdlib.importxid(_xid);
		if(!jgrid_checkup(_nid)) return(false);
		if(cm_engine_autoclean(_nid, 'jgrid')) return false;

		/* efetuar manutenção dos grids abandonados antes de registrar o novo grid */
		// jgrid_cleanup();
		cm_cleanup('jgrid');

		/* importar objeto: propriedades */
		if(typeof(overwrite_options)=='object')
			/* subscrever */
			for(var _widx in overwrite_options) jgrid_list[_nid][_widx] = (overwrite_options[_widx]);

		/* css do grid - DOM SUPERIOR */
		stdlib.css(jgrid_list[_nid].domid, 'jgrid jgrid_'+jgrid_list[_nid].style);
		stdlib.style(jgrid_list[_nid].domid, jgrid_list[_nid]);

		/* preencher alvo com html de loading */
		stdlib.set_html(jgrid_list[_nid].domid, jgrid_html_loading(jgrid_list[_nid]));

		/* construir esquema de colunas */
		//stdlib.logit("Build Schema "+_nid);
		jgrid_build_schema(_nid);

		// registrar propriedade modified original
		jgrid_list[_nid]._modified = (jgrid_list[_nid].modified);

		// alterar para forçar carregamento
		jgrid_list[_nid].modified = false;

		// reimprimir conteudo
		jgrid_update(_nid);

		return(true);
	}


