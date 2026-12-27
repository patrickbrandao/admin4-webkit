// funções de startup do grid

/* gerenciamento de tarefas */

	// função construtora do grid
	function jtable(_sid, _input_config){

		/* efetuar manutenção dos grids abandonados antes de registrar o novo grid */
		//jtable_cleanup();
		cm_cleanup('jtable');

		/* importar objeto: propriedades */
		var _jtable = jtable_properties(_sid, _input_config);
		var _nid = _jtable.nid;

		/* limpar caso atual esteja em uso e exportar como GLOBAL */
		//jtable_clean(_nid);
		cm_clean(_nid, 'jtable', false);
		jtable_remote_down(_nid);

		jtable_list[_nid] = _jtable; _jtable = false;

		/* css do grid - DOM SUPERIOR */
		stdlib.css(jtable_list[_nid].domid,'jtable jtable_'+jtable_list[_nid].style);

		// aplicar estilos disfacados
		stdlib.style(jtable_list[_nid].domid, jtable_list[_nid]);

		/* preencher alvo com html de loading */
		stdlib.set_html(jtable_list[_nid].domid, jtable_html_loading(_nid) );

		/* construir esquema de colunas */
		jtable_build_schema(_nid);

		/* preenchimento baseado no tipo */
		//stdlib.logit("jtable method="+jtable_list[_nid].loadmethod);
		switch(jtable_list[_nid].loadmethod){
			case 'list':
				// construir grid
				//stdlib.logit("PLAY["+_nid+"] Build static");
				jtable_update(_nid);
				break;
			case 'json':
				// iniciar motor remoto
				//stdlib.logit("PLAY["+_nid+"] Build REMOTE");
				jtable_remote_up(_nid);
				break;
		}
	}

	// Destruir componente jtable
	function jtable_destroy(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		cm_engine_autoclean(_nid, 'jtable');
		cm_checkup(_nid, 'jtable');
		// Destruir motores
		cm_engine_stop(_nid, 'jtable');
		// Objeto nao existe mais? ok
		if('object'!=typeof(jtable_list[_nid])) return;
		var _obj = jtable_list[_nid];
		// Limpar DOM
		var _dom = _obj['domid'];
		if(_dom!='') stdlib.set_html(_dom, '');
		// Limpar SLOT
		jtable_list[_nid] = false;
	}


	// Retornar propriedade especifica do componente jtable
	function jtable_var(_xid, _propertie_name){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'jtable')) return false;
		if(!cm_checkup(_nid, 'jtable')) return false;
		var _obj = jtable_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		var _propertie_value = (_obj[_propertie_name]);
		return _propertie_value;
	}

	// Retornar objeto de configuracao da jtable
	function jtable_obj(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'jtable')) return false;
		if(!cm_checkup(_nid, 'jtable')) return false;
		var _obj = jtable_list[_nid];
		return _obj;
	}

	// Definir propriedade da jtable
	function jtable_set(_xid, _replace_config){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'jtable')) return false;
		if(!cm_checkup(_nid, 'jtable')) return false;
		if('object'!=typeof(_replace_config)) return false;
		for(var _idx in _replace_config) jtable_list[_nid][_idx] = (_replace_config[_idx]);
		return true;
	}

	// Reiniciar lista vazia na ausencia de componentes
	function jtable_cleanup(_nid){
		if(!stdlib.objcountobj(jtable_list)) jtable_list = {};
	}

	// Limpar registro do componente
	function jtable_clean(_nid){
		if('undefined'!=typeof(jtable_list[_nid])) jtable_list[_nid] = false;
	}

	// Obter objeto do componente
	function jtable_component_get(_nid){
		if('object'==typeof(jtable_list[_nid])) return jtable_list[_nid];
		return false;
	}

	// Verificar se o componente existe
	function jtable_exist(_xid){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jtable_list[_nid])) return false;
		// Verificar se o DOM existe
		if(!stdlib.getdom(jtable_list[_nid].domid)) return false;
		return true;
	}

	// atualizar conteudo da tabela baseado no tipo
	function jtable_refresh(_xid, _input){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);

		//stdlib.logit("REFRESH["+_nid+"] Call, method="+jtable_list[_nid].loadmethod);

		if('object'!=typeof(jtable_list[_nid])) return(false);
		switch(jtable_list[_nid].loadmethod){
			case 'list':
				// construir grid
				jtable_update(_nid, _input);
				break;
			case 'json':
				// caso _input esteja definido, mesclarar propriedades
				if('object'==typeof(_input))
					for(var _kx in _input)
						jtable_list[_nid][_kx] = (_input[_kx]);
					//-
				//-

				// iniciar motor remoto
				jtable_remote_up(_nid);
				break;

		}
		return(true);
	}


	// Ativar filtro e atualizar tabela
	function jtable_filter_enable(_xid, _replaceobj){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jtable_list[_nid])) return(false);
		jtable_list[_nid].filter = true;
		if('object'==typeof(_replaceobj)) jtable_reload(_xid, _replaceobj);
	}
	// Desativar filtro e atualizar tabela
	function jtable_filter_disable(_xid){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jtable_list[_nid])) return(false);
		jtable_list[_nid].filter = false;
		jtable_update(_nid);
	}

	// preenher conteudo da tabela com a lista interna
	function jtable_update(_xid, _list){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);

		//stdlib.logit("UPDATE["+_nid+"] Call");

		if('object'!=typeof(jtable_list[_nid])) return(false);
		if('object'==typeof(_list)) jtable_list[_nid].list = (_list);


		// obter lista para impressao (prepare ja salva lista ordenada no componente)
		var _list = jtable_prepare(_nid);

		// Evento pre-impressao da lista
		if(typeof(jtable_list[_nid].onprep)=='function') jtable_list[_nid].onprep(_nid);

		//stdlib.logit("CONTENT_BUIL["+_nid+"] LINES: "+stdlib.debugobj(_list));

		// destacar cor da coluna selecionada, executar apos preparar para sanatizar id da coluna ordenada
		jtable_col_style_sync(_nid);

		var _colscount = jtable_list[_nid].cols_count;
		if(jtable_list[_nid].show_selector)
			_colscount++;
		//-

		// limpar lista
		stdlib.set_html(jtable_list[_nid].tbody_id, '');

		// desfazer marcacao
		var _index = jtable_list[_nid].index;
		var _selitem_found = false;
		var _selstart = jtable_list[_nid].selected;


		// construir lista em formato HTML
		var _count = 0;
		var _first_row_id = false;
		var _first_row_obj = false;
		var _first_row_domid = false;
		for(var _list_index in _list){
			var _reg = _list[_list_index];
			var _idx;
			var _row_domid = 'jtable_row_'+_nid+'_'+_list_index;
			var _orig_reg = jtable_list[_nid].list[_list_index];

			// personalizacao da linha
			var _row_css = 'jtable_row';
			var _row_style = false;

			// auto-detectar primeira linha
			if(_first_row_id===false){
				_first_row_id = _list_index;
				_first_row_obj = _orig_reg;
				_first_row_domid = _row_domid;
			}

			// filtro de conteudo
			var _filter_match = true;
			if( jtable_list[_nid].filter ){
				// testar se filtros operam sobre o registro

				// - funcao de filtro externa
				if('function'==typeof(jtable_list[_nid].onfilter)){
					_filter_match = stdlib.tobool(jtable_list[_nid].onfilter(_nid, _reg));
				}else{
					// usar teste de colunas
					// - filtros de expressao regular
					if('object'==typeof(jtable_list[_nid].filters)){
						// procurar colunas existentes no filtro
						// e que satisfacam o filtro, modelo AND ou OR ?
						var _filters = jtable_list[_nid].filters;
						var _regmatch_count = 0;
						var _regtest_count = 0;
						for(var _colidx in _filters){
							
							// coluna nao definida no registro da tabela, ignorar
							var _colvle = _reg[_colidx];
							if('undefined'==typeof(_colvle)) continue;

							// expressao regular de teste da coluna
							var _colregex = _filters[_colidx];
							_regtest_count++;
							if(jtable_list[_nid].filter_eregi){
								// com expressao regular
								if(stdlib.eregi(_colregex, _colvle)) _regmatch_count++;
							}else{
								// sem expressao regular
								if(_colregex==_colvle) _regmatch_count++;
							}
							
						}
						// operador OR (1) ou AND (0)
						_filter_match = (jtable_list[_nid].filterop ? _regmatch_count : _regmatch_count && _regmatch_count === _regtest_count );
					}					
				}
			}
			// - nao passou no filtro
			if(!_filter_match) continue;


			// consultar rowtemplate
			if('function'==typeof(jtable_list[_nid].rowtemplate)){
				var _x = jtable_list[_nid].rowtemplate(_nid, _list_index, _orig_reg);
				if(_x===false) continue;
				if('object'==typeof(_x)){
					if('string'==typeof(_x.css)) _row_css = _row_css+' '+_x.css;
					if('string'==typeof(_x.style)) _row_style = _x.style;
				}
			}

			// consultar selmode
			if(jtable_list[_nid].selmode===1 && jtable_list[_nid].selected){
				var _this_value = _orig_reg[_index]||false;
				if(_this_value == jtable_list[_nid].selected){
					_row_css += ' selected';
					jtable_list[_nid].selected_domid = (_row_domid);
					_selitem_found = true;
					jtable_list[_nid].selcount = 1;
				}
			}

			// criar objeto LINHA TR
			var _xtr = document.createElement('TR');

			/* id */
			_xtr.setAttribute('id', _row_domid);
			/* classe */
			_xtr.setAttribute('class', _row_css);
			//if(_row_style)
			_xtr.setAttribute('style', _row_style);

			// colar eventos
			// click na linha
			if(typeof(jtable_list[_nid].onrowclick)=='function'||jtable_list[_nid].selmode)
				_xtr.onclick = (function(_n, _li){ return function(){ jtable_onrowclick(_n, _li); }; })(_nid, _list_index);
			if(typeof(jtable_list[_nid].onrowdblclick)=='function')
				_xtr.ondblclick = (function(_n, _li){ return function(){ jtable_onrowdblclick(_n, _li); }; })(_nid, _list_index);

			// mouse sobre linha
			if(typeof(jtable_list[_nid].onrowmouseover)=='function'||jtable_list[_nid].onrowmouseover)
				_xtr.onmouseover = (function(_n, _li){ return function(){ jtable_onrowmouseover(_n, _li); }; })(_nid, _list_index);

			// eventos do seletor
			if(jtable_list[_nid].show_selector){
				var _sth = document.createElement('TH');
				_sth.setAttribute('class', 'selector');
				// evento de click
				if(typeof(jtable_list[_nid].onselrowclick)=='function')
					_sth.onclick = (function(_n, _li){ return function(){ jtable_onselrowclick(_n, _li); }; })(_nid, _list_index);

				// template
				if(typeof(jtable_list[_nid].seltemplate)=='function'){
					var _x = jtable_list[_nid].seltemplate(_nid, _list_index, _orig_reg);
					var _tofx = typeof(_x);
					switch(_tofx){
						// boleano ret false: ignorar linha na exibicao
						case 'boolean':
							if(!_x) continue;
							break;
						case 'undefined':
							continue;
							break;
						// tipo objeto, personaliza o seletor
						case 'object':
							if(typeof(_x.css)=='string') _sth.setAttribute("class", "selector "+_x.css);
							if(typeof(_x.style)=='string') _sth.setAttribute("style", _x.style);
							if(typeof(_x.value)!='undefined') _sth.innerHTML = _x.value;
							break;
						// tipo string, usar na celula cruamente
						case 'string':
							_sth.innerHTML = _x;
							break;
					}
				}
				_xtr.appendChild(_sth);
			}

			// colunas do registro
			for(_idx in _reg){
				var _style = '';
				var _align = '';

				// valor real
				var _rvalue = _orig_reg[_idx];

				// valor a ser exibido
				var _value = _reg[_idx];

				// coluna ocultada
				if(!jtable_list[_nid].cols[_idx].visible) continue;

				// preformatacao de valor
				if(jtable_list[_nid].cols[_idx].type!=''){
					_value = jtable_textformat(_value, jtable_list[_nid].cols[_idx].type);
				}


				// criar DOM da celula
				var _itd = document.createElement('TD');

				// alianhamento
				if(jtable_list[_nid].cols[_idx].textalign!='left')
					_style+='text-align:'+jtable_list[_nid].cols[_idx].textalign+';';

				// quebra automatica
				if(jtable_list[_nid].cols[_idx].nowrap)
					_style+='white-space:nowrap;';

				// estilo adicional
				if(jtable_list[_nid].cols[_idx].style!='')
					_style+=jtable_list[_nid].cols[_idx].style;

				// estilo
				_itd.setAttribute('style', _style);

				// eventos
				if(typeof(jtable_list[_nid].oncellclick)=='function')
					_itd.onclick = (function(_n, _li, _ci){ return function(){ jtable_oncellclick(_n, _li, _ci); }; })(_nid, _list_index, _idx);

				if(typeof(jtable_list[_nid].oncelldblclick)=='function')
					_itd.ondblclick = (function(_n, _li, _ci){ return function(){ jtable_oncelldblclick(_n, _li, _ci); }; })(_nid, _list_index, _idx);

				// conteudo da celula -----
				// icone
				var _css = 'jtable_text';
				var _style = '';
				var _icon = false;
				var _install = true;

				if(typeof(jtable_list[_nid].celltemplate)=='object' && typeof(jtable_list[_nid].celltemplate[_idx])=='function'){
					// funcao de template ativa
					var _x = jtable_list[_nid].celltemplate[_idx](_nid, _list_index, _orig_reg, _idx, _rvalue);
					var _new_value = false;
					var _tofx = typeof(_x);
					if(_tofx=='object'){
						if(typeof(_x.value)!='undefined') _new_value = _x.value;
						if(typeof(_x.css)=='string') _css = _x.css;
						if(typeof(_x.style)=='string') _style = _x.style;

					}else if(_tofx=='string')
						_new_value = _x;
					//-
					if(_new_value){
						_value = _new_value;
						_install = false;
					}
				}

				// instalar usando normas simples
				if(_install){
					if(jtable_list[_nid].cols[_idx].fix_image!=''){
						_icon = jtable_list[_nid].cols[_idx].fix_image;
					}else if(typeof(jtable_list[_nid].cols[_idx].images)=='object'){
						if(typeof(jtable_list[_nid].cols[_idx].images[_rvalue])!='undefined')
							_icon = jtable_list[_nid].cols[_idx].images[_rvalue];

					}
					if(_icon) _css='jtable_icon '+stdlib.icon_class(_icon, jtable_list[_nid].icon_prefix)+' '+_css;
				}
				// interior da celula
				_itd.innerHTML = '<span class="'+_css+'" '+(_style==''? '': 'style="'+_style+'"')+'>'+_value+'</span>';
				_xtr.appendChild(_itd);
			}

			/* inserir na tag mae */
			var _tid = document.getElementById(jtable_list[_nid].tbody_id);
			if(_tid) _tid.appendChild(_xtr);
			_count++;

		}

		// Atualizar contador para o numero de linhas impressas (printed lines)
		jtable_list[_nid].pcount = _count;

		// exibir mensagem de nenhum registro encontrado
		if(!_count && _colscount && jtable_list[_nid].show_empty_msg){
			// Traduzir mensagem de tabela vazia
			jtable_list[_nid].empty_msg = jlang_detect(jtable_list[_nid].empty_msg);
			// mensagem de nenhum registro
			stdlib.set_html(jtable_list[_nid].tbody_id, '<tr><td colspan="'+_colscount+'" class="jtable_empty" align="center" valign="middle">'+jtable_list[_nid].empty_msg+'</td></tr>');
		}

		// destruir marcacao simples caso o registro tenha simudo apos update dos itens
		if(jtable_list[_nid].selmode===1){
			var _do_onselect = false;

			// diferenca entre atual e anterior, disparar evento
			// caso haja diferenca ou caso seja igual mas o registro nao exista
			if(_selstart !== jtable_list[_nid].selected || (jtable_list[_nid].selected != false && !_selitem_found))
				_do_onselect = true;
			//-

			// item nao encontrado, garantir que nao vai haver selecao armazenada
			if(!_selitem_found){
				jtable_list[_nid].selected = false;
				stdlib.css(jtable_list[_nid].selected_domid, 'jtable_row');
				jtable_list[_nid].selcount = 0;
			}

			// executar evento de selecao para cientizar componentes dependentes
			if(_do_onselect && 'function'==typeof(jtable_list[_nid].onselect))//
				jtable_list[_nid].onselect(_nid, jtable_list[_nid].selected, jtable_list[_nid].selcount, jtable_list[_nid].selrow);
			//-
		}
		// auto-selecao
		if(jtable_list[_nid].selmode && jtable_list[_nid].autoselect && !jtable_list[_nid].selcount && (!jtable_list[_nid]._first_sel || !jtable_list[_nid].unselect)){
			jtable_list[_nid]._first_sel = true;
			//stdlib.logit("Auto select first row="+_first_row_id);
			jtable_select(_nid, _first_row_id, _first_row_obj);
			//jtable_onrowclick(_nid, _first_row_id);
			_selitem_found = true;
			jtable_list[_nid].selcount = 1;
			jtable_list[_nid].selected_domid = (_first_row_domid);
		}


		// evento pos preenchimento
		if(typeof(jtable_list[_nid].onfill)=='function') jtable_list[_nid].onfill(_nid);

	}

	// Recarregar tabela
	// função construtora do grid
	function jtable_reload(_xid, overwrite_options){
		var _nid = stdlib.importxid(_xid);
		//if(!jtable_checkup(_nid)) return(false);
		if(cm_engine_autoclean(_nid, 'jtable')) return false;

		//stdlib.logit("RELOAD["+_nid+"] overwrite:"+stdlib.debugobj(overwrite_options));

		//stdlib.set_html('debug', '');
		//stdlib.logit("Reloading "+_nid);

		/* efetuar manutenção dos grids abandonados antes de registrar o novo grid */
		//jtable_cleanup();
		cm_cleanup('jtable');

		/* importar objeto: propriedades */
		if(typeof(overwrite_options)=='object')
			/* subscrever */
			for(var _widx in overwrite_options) jtable_list[_nid][_widx] = (overwrite_options[_widx]);

		/* css do grid - DOM SUPERIOR */
		stdlib.css(jtable_list[_nid].domid, 'jtable jtable_'+jtable_list[_nid].style);
		stdlib.style(jtable_list[_nid].domid, jtable_list[_nid]);

		/* preencher alvo com html de loading */
		stdlib.set_html(jtable_list[_nid].domid, jtable_html_loading(_nid));

		/* construir esquema de colunas */
		//stdlib.logit("Build Schema "+_nid);
		jtable_build_schema(_nid);

		// reload deve mostrar conteudo mesmo se ele for igual ao conteudo
		// ja mostrado

		// registrar propriedade modified original
		jtable_list[_nid]._modified = (jtable_list[_nid].modified);

		// alterar para forçar carregamento
		jtable_list[_nid].modified = false;

		/* preenchimento baseado no tipo */
		switch(jtable_list[_nid].loadmethod){
			case 'list':
				// construir grid
				jtable_update(_nid);
				break;
			case 'json':
				// iniciar motor remoto
				jtable_remote_up(_nid);
				break;
		}

		return(true);
	}

	// remover linha
	function jtable_deleterow(_xid, _row_id){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jtable_list[_nid])) return(false);

		var _row_dom = 'jtable_row_'+_nid+'_'+_row_id;
		// deletar linha do xhtml
		var _f=document.getElementById(_row_dom);
		if(_f){
			_f.parentNode.removeChild(_f);
			return(true);
		}
		return(false);
	}


/*
 --------------------------------------------- gerenciamento de conexao remota ------------------------------------------
*/

	// iniciar motor XHR para obtencão de conteudo
	function jtable_remote_up(_nid, _imediate){
		if('object'!=typeof(jtable_list[_nid])) return;
		_imediate = ('undefined'==typeof(_imediate) || !_imediate?0:1);

		//stdlib.logit("REMOTE_UP["+_nid+"] Build REMOTE");

		// desativar preenchimento do motor na DOMID e EXEC
		jtable_list[_nid].agent = 'jtable';
		jtable_list[_nid].inner = false;
		jtable_list[_nid].exec = false;
		jtable_list[_nid].cleanup = false;

		// dar play em motor
		if(_imediate) cm_engine_request(_nid, 'jtable'); else cm_engine_play(_nid, 'jtable');
	}

	// desligar motor XHR para obtencão de conteudo
	function jtable_remote_down(_xid){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jtable_list[_nid])) return(false);

		cm_engine_stop(_nid, 'jtable');

		// desativar preenchimento do motor na DOMID e EXEC
		jtable_list[_nid].agent = 'jtable';
		jtable_list[_nid].inner = false;
		jtable_list[_nid].exec = false;
		jtable_list[_nid].cleanup = false;
	}

	// coletar conteudo recebido da uajax pelo lado servidor
	function jtable_reply(_nid, _json){
		if('object'!=typeof(jtable_list[_nid])) return;

		// remover loading de conto
		jtable_gloading(_nid, false);

		// restaurar modified original, caso o motor tenha interval ativo
		jtable_list[_nid].modified = (jtable_list[_nid]._modified);

		// atualizar grid, somente se o loadmethod continuar o mesmo
		if(jtable_list[_nid].loadmethod=='json'){
			jtable_update(_nid, _json);
		}else{
			// metodo alterado, encerrar motor
			cm_engine_stop(_nid, 'jtable');
		}
	}






