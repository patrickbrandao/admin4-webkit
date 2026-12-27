// uFORM - uniao de campos para criar formularios remotos dinamicos


	// criar formulario dinamico, apos preparar objeto, invoca uform_build()
	function uform(sid, input_options){
		//stdlib.debug("init form "+sid, true);
		/* importar objeto: propriedades */
		if('object'!=typeof(input_options)) input_options = {};

		input_options.sid = sid;
		var _uform = uform_properties(sid, input_options);
		var _nid = _uform.nid;

		//stdlib.logit(_uform);

		/* limpar controles inuteis anteriores */
		uform_clean();

		/* exportar objeto */
		uform_list[_nid]=_uform; _uform = false;

		// inicializar
		var _x = uform_build(_nid);

		return(_nid);	
	}

	// Obter objeto do componente
	function uform_component_get(_nid){
		if('object'==typeof(uform_list[_nid])) return uform_list[_nid];
		return false;
	}


	// Retornar propriedade especifica do componente uform
	function uform_var(_xid, _propertie_name){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_list[_nid])) return false;
		var _obj = uform_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		return (_obj[_propertie_name]);
	}


	// Retornar propriedade de um componente ubutton pertencente ao uform
	function uform_button_var(_xid, _propertie_name){
		// FALTA FAZER
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'uform')) return false;
		if(!cm_checkup(_nid, 'uform')) return false;
		var _obj = uform_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		var _propertie_value = (_obj[_propertie_name]);
		return _propertie_value;
	}


	// Retornar objeto de configuracao da uform
	function uform_obj(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'uform')) return false;
		if(!cm_checkup(_nid, 'uform')) return false;
		var _obj = uform_list[_nid];
		return _obj;
	}

	// Nota: uform_destroy() definida em 59-uform_sanity.js (versao completa com destruicao de subcomponentes)

	// construir estrutura HTML de layout gerenciado (ex: layout:'composer')
	function uform_build_layout(_nid){
		var _f = uform_list[_nid];
		if('object'!=typeof(_f) || _f.layout=='') return false;

		var _host_cls = 'uform_host_' + _f.layout;
		if(_f.parent!='' && _f.domid!='') uform_ensure_dom(_f.parent, _f.domid, _host_cls);
		var _host = stdlib.getdom(_f.domid);
		if(!_host) return false;
		stdlib.addcss(_f.domid, _host_cls);

		if(_f.layout == 'composer' || _f.layout == 'well'){
			var _body_html = '';
			var _foot_html = '';
			var _has_gap = false;

			for(var _fid in _f.fields){
				var _raw = _f.fields[_fid];
				if('object'!=typeof(_raw)) continue;
				var _slot_id = ('string'==typeof(_raw.domid) && _raw.domid!='' ? _raw.domid : _f.sid + '_' + _fid);
				var _zone = ('string'==typeof(_raw.zone) ? stdlib.strtolower(_raw.zone) : '');
				var _slot_html = '<div class="uform_slot uform_slot_'+_fid+'"><div id="'+_slot_id+'"></div></div>';

				if(_zone == 'foot' || _zone == 'footer'){
					if(!_has_gap && (_raw.push == 'right' || _raw.align == 'right')){
						_foot_html += '<div class="uform_composer_gap"></div>';
						_has_gap = true;
					}
					_foot_html += _slot_html;
				}else{
					_body_html += _slot_html;
				}
			}

			var _box_cls = 'uform uform_composer ' + uform_style_class('uform', _f.style);
			if(_f.css!='') _box_cls += ' ' + _f.css;

			var _html = '<div class="'+_box_cls+'" id="'+_f.sid+'_box">';
			_html += '<div class="uform_composer_body">' + _body_html + '</div>';
			if(_foot_html != '') _html += '<div class="uform_composer_foot">' + _foot_html + '</div>';
			_html += '</div>';

			stdlib.set_html(_f.domid, _html);
			return true;
		}
		return false;
	}

	// constroi componentes associados a uform 
	function uform_build(_nid){
		var _sid = uform_list[_nid].sid;

		// contar numero de objetos de campos do formulario
		uform_list[_nid].count = stdlib.objcount(uform_list[_nid].fields);
		// - nada a fazer, formulario sem campos
		if(!uform_list[_nid].count) return(0);

		// construir container de layout se solicitado (ex: composer)
		if(uform_list[_nid].layout!='') uform_build_layout(_nid);

		// valores iniciais dos campos do formulario
		var _values = stdlib.objcopy(uform_list[_nid].values);

		var _have_onenter = ( typeof(uform_list[_nid].onenter) == 'function' ? 1 : 0);
		var _have_onesc = ( typeof(uform_list[_nid].onesc) == 'function' ? 1 : 0);
		// setar valores iniciais
		//stdlib.logit("PRE-VALUE[obj]: "+stdlib.debugobj(_values)); stdlib.logit("PRE-VALUE[typ]: "+typeof(_values));

		// criar os campos
		for(var _fid in uform_list[_nid].fields){
			// sanatizar campo
			var _fd = uform_field_properties(_nid, _sid, _fid, uform_list[_nid].fields[_fid]);

			// valor
			var _v = '';
			// obter valor definido no campo primeiro
			if('undefined'!=typeof(_fd.value)) _v = (_fd.value);

			// obter valor definido na lista de valores do uform como tendo mais prioridade
			if('undefined'!=typeof(_values[_fid])) _v = (_values[_fid]);

			// capturar eventos
			_fd.onformchange = eval("(function(){uform_push("+_nid+", true, 'inlinechange', '"+_fid+"');})");
			_fd.value = (_v);

			// se houver onenter no uform, capturar evento de onformenter no campo
			if(uform_list[_nid].entersubmit){
				// Acionar submit ao dar enter
				_fd.onformenter = eval("(function(){uform_submit("+_nid+");})");
			}else if(_have_onenter)
				_fd.onformenter = eval("(function(){uform_event_call("+_nid+", 'onenter');})");
			//-
			if(_have_onesc)
				_fd.onformesc = eval("(function(){uform_event_call("+_nid+", 'onesc');})");
			//-

			// exportar objeto sanatizado de volta para objeto mestre do uform
			uform_list[_nid].fields[_fid] = (_fd);

			//stdlib.debug("BUILD type="+_fd.type+" comp="+_fd.comp+" domid="+_fd.domid, true);

			// usar o primeiro campo como ancora
			if(uform_list[_nid].anchor==''&&_fd.domid!=''&&stdlib.getdom(_fd.domid)) uform_list[_nid].anchor = _fd.domid;

			// marcar campo como ja iniciado
			uform_list[_nid].fields[_fid]._started = 1;

			// procurar componente associado
			var _ret = 0;
			switch(_fd.comp){
				case 'hidden': _ret = 1; break;
				case 'input': _ret = uform_input(_fd.id, _fd); break;
				case 'select': _ret = uform_select(_fd.id, _fd); break;
				case 'rating': _ret = uform_rating(_fd.id, _fd); break;
				case 'radio': _fd.selected = _fd.value; _ret = uform_radio(_fd.id, _fd); break;
				case 'check': _ret = uform_check(_fd.id, _fd); break;
				case 'checklist': _ret = uform_checklist(_fd.id, _fd); break;
				case 'slider': _ret = jslider(_fd.id, _fd); break;
				case 'jwtable': _ret = jwtable(_fd.id, _fd); break;
				case 'text': _ret = uform_text(_fd.id, _fd); break;

				case 'ubuttons':
					uform_build_ubutton(_nid, _fid);
					break;
			}

			// funcao onstarted do campo
			if('function'==typeof(uform_list[_nid].fields[_fid].onstarted)){
				var _fnc = (uform_list[_nid].fields[_fid].onstarted);
				uform_list[_nid].fields[_fid].onstarted = false;
				_fnc(_nid);
				uform_list[_nid].fields[_fid].onstarted = _fnc;
			}

		}

		// disparar datasource
		if('object'==typeof(uform_list[_nid].datasource) && stdlib.objcount(uform_list[_nid].datasource)){
			uform_datasource_play(_nid);
		//}else{
		//	stdlib.debug("datasource nid="+_nid+" not remote! ["+uform_list[_nid].loadmethod+"]", true);
		}
		
		// evento pos-construcao
		if('function'==typeof(uform_list[_nid].onbuild)){
			var _fnc = (uform_list[_nid].onbuild);
			uform_list[_nid].onbuild = false;
			_fnc(_nid);
			uform_list[_nid].onbuild = _fnc;
		}

		return(uform_list[_nid].count);
	}

	// push - coletar todos os valores do formulario
	// funcao com erro de nome, push = empurrar, pull = puxar
	function uform_push(_xid, _do_change, _src, _changed_field){
		//stdlib.logit('uform_push - called, _xid=['+_xid+'] _do_change=['+_do_change+'] _src=['+_src+'] _changed_field=['+_changed_field+']');
		var _nid = stdlib.importxid(_xid);
		var _list = {};
		if('boolean'!=typeof(_do_change)) _do_change = true;
		for(var _fid in uform_list[_nid].fields){
			var _field = uform_list[_nid].fields[_fid];
			var _ftype = _field.type;
			if(_ftype=='button') continue;
			if(_ftype=='submit') continue;
			if(_field.comp=='text' || _field.comp=='ubuttons') continue;

			// coletar valor
			// pode acontecer dessa funcao ser invocada
			// por um campo SELECT com opcao AUTOSELECT ativada
			// durante a construcao do campo select, o que resulta
			// em tentativa de obter os campos posteriores que ainda nao foram construidos
			//
			// - ? o que fazer entao ?
			// - ??
			//
			var _ret = false;
			if(_field._started){
				// obger valor do componente
				_ret = uform_get_field(_nid, _fid);
				//stdlib.debug("uform_push - GET FIELD _nid=["+_nid+"] _fid=["+_fid+"] _ftype=["+_ftype+"] = _ret=["+_ret+"]", true);
			}else{
				// obter valor inicial padrao do campo
				_ret = uform_get_value(_nid, _fid);
				//stdlib.debug("uform_push - GET FIELD _nid=["+_nid+"] _fid=["+_fid+"] _ftype=["+_ftype+"] = UN-STARTED, init_value=[" + _ret + "]", true);
			}
			_list[_fid] = _ret;
		}
		uform_list[_nid].values = _list;
		// evento on-change
		if(_do_change && 'function'==typeof(uform_list[_nid].onchange)){
			var _fnc = (uform_list[_nid].onchange);
			uform_list[_nid].onchange = false;
			_fnc(_nid, _list, _src, _changed_field);
			uform_list[_nid].onchange = _fnc;
		}
		return(_list);
	}

	// pull - coletar todos os valores do formulario, nao atualizar lista de valores interno
	function uform_pull(_xid){
		//stdlib.logit('uform_pull - called, _xid=['+_xid+']');
		var _nid = stdlib.importxid(_xid);
		var _list = {};
		if('boolean'!=typeof(_do_change)) _do_change = true;
		for(var _fid in uform_list[_nid].fields){
			var _field = uform_list[_nid].fields[_fid];
			var _ftype = _field.type;
			// ignorar botoes e textos estaticos
			if(_ftype=='button') continue;
			if(_ftype=='submit') continue;
			if(_field.comp=='text' || _field.comp=='ubuttons') continue;
			var _ret = false;
			if(_field._started){
				// obger valor do componente
				_ret = uform_get_field(_nid, _fid);
				//stdlib.debug("uform_pull - GET FIELD _nid=["+_nid+"] _fid=["+_fid+"] _ftype=["+_ftype+"] = _ret=["+_ret+"]", true);
			}else{
				// obter valor INICIAL padrao do campo
				_ret = uform_get_value(_nid, _fid);
				//stdlib.debug("uform_pull - GET FIELD _nid=["+_nid+"] _fid=["+_fid+"] _ftype=["+_ftype+"] = UN-STARTED, init_value=[" + _ret + "]", true);
			}
			_list[_fid] = _ret;
		}
		return(_list);
	}

	// executar funcao de onchange do formulario
	// _src: texto de origem da alteracao
	// NOVA FUNCAO, FALTA TESTAR
	function uform_changed(_xid, _src, _changed_field){
		//stdlib.logit('uform_changed - called, _xid=['+_xid+'] _changed_field=['+_changed_field+']');
		var _nid = stdlib.importxid(_xid);
		// obter valores do formulario
		var _list = uform_pull(_nid);
		//uform_list[_nid].values = _list;
		// evento on-change
		if(_do_change && 'function'==typeof(uform_list[_nid].onchange)){
			var _fnc = (uform_list[_nid].onchange);
			uform_list[_nid].onchange = false;
			_fnc(_nid, _list, _src, _changed_field);
			uform_list[_nid].onchange = _fnc;
		}
		return(_list);
	}

	// jogar valores em varios campos
	function uform_values(_xid, _values){
		var _nid = stdlib.importxid(_xid);
		var _sets = {};
		if('object'!=typeof(uform_list[_nid])) return false;
		
		// setar
		for(var _fid in _values){
			var _vle = (_values[_fid]);
			if('object'!=typeof(uform_list[_nid].fields[_fid])) continue;
			uform_set(_nid, _fid, _vle);
			_sets[_fid] = (_vle);
		}
		return _sets;
	}

	// joga valor no campo do formulario
	function uform_set(_xid, _fid, _value){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_list[_nid])) return false;
		if('object'!=typeof(uform_list[_nid].fields[_fid])){
			// Propriedade do uform principal
			uform_list[_nid][_fid] = stdlib.unlink(_value);
			return false;
		}else{
			// Campo de formulario
			var _fd = uform_list[_nid].fields[_fid];
			var _ret;
			// salvar valor em values
			uform_list[_nid].values[_fid] = _value;
			// alert(stdlib.debugobj(_fd));
			// salvar no componente
			switch(_fd.comp){
				case 'hidden': _ret = _value; uform_list[_nid].fields[_fid].value = _ret; break;
				case 'input': _ret = uform_input_set(_fd.id, _value); break;
				case 'select': _ret = uform_select_set(_fd.id, _value); break;
				case 'rating': _ret = uform_rating_set(_fd.id, _value); break;
				case 'radio': _ret = uform_radio_set(_fd.id, _value); break;
				case 'check': _ret = uform_check_set(_fd.id, _value); break;
				case 'checklist': _ret = uform_checklist_set(_fd.id, _value); break;
				case 'slider': _ret = jslider_set(_fd.id, _value); break;
				case 'jwtable': _ret = jwtable_set(_fd.id, _value); break;
				case 'text': _ret = uform_text_set(_fd.id, _value); break;
			}
			return(_ret);
		}
	}

	// jogar foco no campo do formulario
	function uform_focus(_xid, _fid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_list[_nid])) return false;
		if('object'!=typeof(uform_list[_nid].fields[_fid])) return false;
		var _fd = uform_list[_nid].fields[_fid];

		// Verificar acao de focus de cada componente
		switch(_fd.comp){
			case 'hidden': break;
			case 'input': uform_input_focus(_fd.id, true); break;
			case 'select': break;
			case 'rating':  break;
			case 'radio':  break;
			case 'check':  break;
			case 'checklist': break;
			case 'slider':  break;
			case 'jwtable':  break;
		}
		//stdlib.logit('uform_focus('+_xid+', '+_fid+')');
	}

	// Selecionar texto de campo digitavel
	function uform_seltext(_xid, _fid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_list[_nid])) return false;
		if('object'!=typeof(uform_list[_nid].fields[_fid])) return false;
		var _fd = uform_list[_nid].fields[_fid];

		// Verificar acao de selecao de texto de cada componente
		switch(_fd.comp){
			case 'hidden': break;
			case 'input': uform_input_seltext(_fd.id); break;
			case 'select': break;
			case 'rating':  break;
			case 'radio':  break;
			case 'check':  break;
			case 'checklist':  break;
			case 'slider':  break;
			case 'jwtable':  break;
		}
		//stdlib.logit('uform_focus('+_xid+', '+_fid+')');
		// jogar foco no input
		// stdlib.seltext(uform_input_list[_nid].control_id);
	}


	// catalogar resposta em array de memoria do estado remoto
	function uform_catalog(_nid, _rdata){
		//stdlib.debug("Catalog: "+stdlib.debugobj(_data), true);
		for(var _fid in _rdata){
			if(_fid=='') continue;
			var _v = _rdata[_fid];
			if(stdlib.keyexist(uform_list[_nid].fields, _fid) && 'undefined'==typeof(uform_list[_nid].rvalues[_fid]))
				uform_list[_nid].rvalues[_fid] = _v;
			//-
		}
		//_aa = 1;
	}

	// atualizar varios campos no formulario
	function uform_update(_xid, _data){
		//stdlib.logit('uform_update called, _xid=['+_xid+'] _data=[...]');

		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_list[_nid])) return false;
		if('object'!=typeof(_data)) return false;
		var _first = (uform_list[_nid].icount?0:1);
		var _count = 0;
		for(var _fid in _data){
			if(_fid==''||_fid=='success'||_fid=='version') continue;
			// analisar se valor é diferente do valor real, alterar apeans se realmente for necessario
			var _v = _data[_fid];
			var _ret = uform_getold(_nid, _fid);

			// alterou quando mudar valor
			var _up = (_v!=_ret);

			// se for a primeira rodada ou foi alterado, jogar no formulario
			if(_first || _up){
				uform_set(_nid, _fid, _v);
				// salvar valor antigo no array de status remoto
				uform_list[_nid].rvalues[_fid] = _v;
				_count++;
			}
		}

		// incrementar numero de obtencoes remotas
		uform_list[_nid].icount++;

		// onchange unico do form, apenas depois do carregamento inicial
		if(_count) if(uform_list[_nid].icount>1) uform_push(_nid, true, 'first', '');
		return(true);
	}

	// submeter formulario para o dataset
	function uform_submit(_xid, _ignore){
		if('boolean'!=typeof(_ignore)) _ignore = false;
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_list[_nid])) return false;

		//stdlib.logit('uform_submit called, _xid=['+_xid+'] _ignore=['+_ignore+']');

		// iniciar o icone em modo normal
		uform_submit_block(_nid, 0);

		// coletar valores
		var _values = uform_push(_nid, false, 'submit', '');
		var _ret = { success: 1, error: 0, field: '', values: _values };

		// 1 - analisar se há campos invalidos
		var _err = 0;
		var _field = '';
		var _set = true;
		if(!_ignore){
			for(var _fid in uform_list[_nid].fields){
				_fd = uform_list[_nid].fields[_fid];
				_field = _fid;
				switch(_fd.comp){
					case 'input': _err = uform_input_error(_fd.id); break;
					// verificar se selecta esta vazio
					case 'select': continue; break;
				}
				if(_err) break;
			}
		}
		var _abort = true;
		if(_err){
			_ret.success = 0;
			_ret.error = _err;
			_ret.field = _field;

			if('function'==typeof(uform_list[_nid].onsubmiterror)){
				// Salvar funcao
				var _fnc = (uform_list[_nid].onsubmiterror);
				uform_list[_nid].onsubmiterror = false;

				// Executar
				_abort = _fnc(_nid, _values, _ret);
				if('boolean'!=typeof(_abort)) _abort = true;

				// Recuperar funcao salva
				uform_list[_nid].onsubmiterror = _fnc;
			}
			if(_abort){
				// mudar icone para status de erro
				uform_submit_block(_nid, 3);
				return(_ret);
			}
		}

		// 2 - verificar funcao de submit do usuario
		if('function'==typeof(uform_list[_nid].onsubmit)){
			// Salvar funcao
			var _fnc = (uform_list[_nid].onsubmit);
			uform_list[_nid].onsubmit = false;

			// Executar
			_set = _fnc(_nid, _values);
			switch(typeof(_set)){
				case 'object':
					// funcao on-submit alterou os valores
					_values = (_set);
					_set = true;
					break;
				case 'boolean': break;
				default: _set = true;
			}

			// Recuperar funcao salva
			uform_list[_nid].onsubmit = _fnc;

		}

		// 3 - invocar dataset
		if(_set && stdlib.objcount(uform_list[_nid].dataset))
			uform_dataset_play(_nid, _values);
		//-

		return(_ret);
	}

	// obter valor do campo do formulario hospedado no campo valores
	function uform_get_value(_xid, _fid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_list[_nid])) return false;
		if('object'!=typeof(uform_list[_nid].values)) return false;
		if('undefined'!=typeof(uform_list[_nid].values[_fid])){
			return uform_list[_nid].values[_fid];
		}
		return false;
	}

	// coletar valores
	function uform_get(_xid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_list[_nid])) return false;

		// coletar todos
		uform_push(_nid, false, 'uget', '');
		return(uform_list[_nid].values);
	}

	// obter valor nao alterado das requisicoes anteriores
	function uform_getold(_nid, _fid){
		var _ret = -1;
		if('undefined'!=typeof(uform_list[_nid].rvalues[_fid])) _ret = uform_list[_nid].rvalues[_fid];
		return(_ret);
	}

	// obtem valor de um campo do formulario
	function uform_get_field(_xid, _fid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_list[_nid])) return false;
		if('object'!=typeof(uform_list[_nid].fields[_fid])) return false;
		var _fd = uform_list[_nid].fields[_fid];

		// coletar valor
		var _ret = '';
		switch(_fd.comp){
			// hidden armazena internamente no objeto, nao tem componente
			case 'hidden': _ret = _fd.value; break;
			case 'input': _ret = uform_input_get(_fd.id, 'push'); uform_input_sync(_fd.id, 'uformgetfield'); break;
			case 'select': _ret = uform_select_get(_fd.id); break;
			case 'rating': _ret = uform_rating_get(_fd.id); break;
			case 'radio': _ret = uform_radio_get(_fd.id); break;
			case 'check': _ret = uform_check_get(_fd.id); break;
			case 'checklist': _ret = uform_checklist_get(_fd.id); break;
			case 'slider': _ret = jslider_get(_fd.id); break;
			case 'jwtable': _ret = jwtable_get(_fd.id); break;
			case 'text': _ret = uform_text_get(_fd.id); break;
			case 'ubuttons': break;
		}
		uform_list[_nid].values[_fid] = _ret;
		return(_ret);	
	}

	// obtem valor de um campo do formulario
	function uform_reload_field(_xid, _fid, _new_properties){
		//stdlib.logit("start uform_reload_field("+_xid+", "+_fid+", _new_properties)");
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(_new_properties)) return -1;
		if('object'!=typeof(uform_list[_nid])) return -2;
		if('object'!=typeof(uform_list[_nid].fields[_fid])) return -3;
		var _field = uform_list[_nid].fields[_fid];

		// coletar valor
		var _ret = false;
		switch(_field.comp){
			case 'hidden':
				// hidden armazena internamente no objeto, nao tem componente
				var _new_obj =(_field);
				for(var _idx in _new_properties) _new_obj[_idx] = _new_properties[_idx];
				uform_list[_nid].fields[_fid] = (_new_obj);
				_ret = true;
				break;
			case 'input': _ret = uform_input_reload(_field.id, _new_properties); break;
			case 'select': _ret = uform_select_reload(_field.id, _new_properties); break;
			case 'rating': _ret = uform_rating_reload(_field.id, _new_properties); break;
			case 'radio': _ret = uform_radio_reload(_field.id, _new_properties); break;
			case 'check': _ret = uform_check_reload(_field.id, _new_properties); break;
			case 'checklist': _ret = uform_checklist_reload(_field.id, _new_properties); break;
			case 'slider': _ret = jslider_reload(_field.id, _new_properties); break;
			case 'jwtable': _ret = jwtable_reload(_field.id, _new_properties); break;
			case 'text': _ret = uform_text_reload(_field.id, _new_properties); break;
			case 'ubuttons':
				uform_button_set(_nid, _fid, _new_properties);
				break;
		}
		return _ret;
	}

// ------------------------------- INTEGRACAO REMOTA ------------------------

	// inicar motor datasource
	function uform_datasource_play(_xid){
		var _nid = stdlib.importxid(_xid);

		if('object'!=typeof(uform_list[_nid])) return false;
		if('object'!=typeof(uform_list[_nid].datasource)) return(-1);

		// destruir caso ja exista
		if(uform_list[_nid].dsrc_nid) uajax_clean(uform_list[_nid].dsrc_nid);
		var _sid = uform_list[_nid].sid+'_src';

		// copiar parametros padronizados
		var _opt = uajax_properties(_sid, uform_list[_nid].datasource);
		_opt.datatype = 'json';
		_opt.onreply = eval('(function(_nid, _json){uform_datasource_read('+_nid+', _json);})');

		_opt.anchor = uform_list[_nid].anchor;
		_opt.agent = 'uform-datasource';
		uform_list[_nid].dsrc_nid = uajax(_sid, _opt);

		return(uform_list[_nid].dsrc_nid);

	}

	// recepcao do datasource
	function uform_datasource_read(_xid, _json){
		var _nid = stdlib.importxid(_xid);

		//stdlib.debug("datasource nid="+_nid+" UAJAX RETURN="+stdlib.debugobj(_json), true);
		// conferir versao
		//var _version = -1;

		// coletar todos
		uform_push(_nid, false, 'ds_read', '');

		if('function'==typeof(uform_list[_nid].onsrcreply)){
			var _ret = uform_list[_nid].onsrcreply(_nid, _json, uform_list[_nid].values);
			if('object'==typeof(_ret)) _json = _ret;
			if('boolean'==typeof(_ret)){
				if(!_ret) return false;
			}
		}

		var _remote_version = 0;
		if('undefined'!=typeof(_json['version'])) _remote_version = stdlib.toint(_json.version);
		if('undefined'!=typeof(_json['_version'])) _remote_version = stdlib.toint(_json._version);

		// catalogar valores remotos oficiais, garantir versao antiga
		uform_catalog(_nid, _json);

		if(_remote_version > uform_list[_nid].version){
			uform_list[_nid].version = _remote_version;
			uform_update(_nid, _json);
		}
		
	}

	// solicitação dataset
	function uform_dataset_play(_xid, _vlist){

		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_list[_nid])) return false;

		// colocar submit em wait
		uform_submit_block(_nid, 2);

		// lista de dados a enviar
		if('object'!=typeof(_vlist)) _vlist = uform_push(_nid, false, 'dset_play', '');

		// nao pode haver interval em data-set
		uform_list[_nid].dataset.interval = 0;

		// destruir caso ja exista
		if(uform_list[_nid].dset_nid) uajax_clean(uform_list[_nid].dset_nid);
		var _sid = uform_list[_nid].sid+'_set';

		// copiar parametros padronizados
		var _opt = uajax_properties(_sid, uform_list[_nid].dataset);
		_opt.datatype = 'json';
		_opt.onreply = eval('(function(_nid, _json){uform_dataset_read('+_nid+', _json);})');

		// incluir dados do formulario em tdata
		var _tdata = _opt.tdata;
		if('object'!=typeof(_tdata)) _tdata = {};
		for(var _k in _vlist) _tdata[_k] = _vlist[_k];
		_opt.tdata = _tdata;
		
		//alert(stdlib.debugobj(_opt));
		// função para retirar icone do submit
		var _sf_err = eval("(function(){uform_submit_block("+_nid+", 3);})");
		_opt.ontimeout = _sf_err;
		_opt.onerror = _sf_err;

		/*
			status do icone
				0=normal (icone do botao)
				1=save, necessita ser salvo, dados foram alterados
				2=wait, salvando remotamente
				3=err, erro no dataset
		*/
		_opt.anchor = uform_list[_nid].anchor;
		_opt.agent = 'uform-dataset';
		uform_list[_nid].dset_nid = uajax(_sid, _opt);
		return(uform_list[_nid].dset_nid);
	}

	// resposta do dataset
	function uform_dataset_read(_nid, _json){
		if('object'!=typeof(uform_list[_nid])) return false;
		
		_json = stdlib.objjoin(_json, {success: 0, errno: 0, error: ''});
		
		//if('undefined'==typeof(_json.success)) _json.success = 1;
		//_json.success = stdlib.toint(_json.success);

		// retirar icone de espera, 0=normal
		uform_submit_block(_nid, 0);

		// quando o data-set retorna successo, colocar os dados
		// correntes dentro do rvalues para impedir re-atualizacao desnecessaria
		if(_json.success) uform_list[_nid].rvalues = uform_list[_nid].values;
		
		if('function'==typeof(uform_list[_nid].onsetreply)){
			uform_list[_nid].onsetreply(_nid, _json, uform_list[_nid].values);
		}
	}

	// Acionar evento do uform
	function uform_event_call(_xid, _evname){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_list[_nid])) return false;
		if(typeof(uform_list[_nid][_evname])=='function'){
			// Salvar funcao
			var _fnc = (uform_list[_nid][_evname]);
			uform_list[_nid][_evname] = false;
			// Executar
			_fnc(_nid);
			
			// Recuperar funcao
			uform_list[_nid][_evname] = _fnc;
		}
	}

	// Funcao para construcao de botao ubuttons dentro do uform
	function uform_build_ubutton(_xid, _fid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_list[_nid])) return -1;
		if('object'!=typeof(uform_list[_nid].fields)) return -2;
		if('object'!=typeof(uform_list[_nid].fields[_fid])) return -3;

		var _form_sid = uform_list[_nid].sid;
		//stdlib.logit("Form: "+stdlib.debugobj(uform_list[_nid]));
		//stdlib.logit("Form SID: "+_form_sid);

		// Objeto menu
		var _fd = uform_list[_nid].fields[_fid];

		// fixar o nome do botao para _fbtn
		var _ubtn_id = _form_sid+'_'+_fid;
		var _ubtn_obj = stdlib.objcopy(_fd);
		var _btn_id = '_fbtn';
		var _btn_obj = stdlib.objcopy(_fd);

		//stdlib.logit('Form SID: _form_sid['+_form_sid+'] _fid=['+_fid+'] _ubtn_id=['+_ubtn_id+'] _btn_id=['+_btn_id+'] _ubtn_obj='+stdlib.debugobj(_ubtn_obj) );

		// em layout gerenciado (ex: composer), align e' usado pela barra flex, nao como float do botao
		if(uform_list[_nid].layout!=''){
			_ubtn_obj.align = '';
			_btn_obj.align = '';
		}

		// Em caso de submit, capturar onclick geral do ubuttons para o submit do formulario
		if(_ubtn_obj.type=='submit'){
			_btn_obj.status = (_fd.status == 'disabled' ? 'disabled' : 'default');
			_ubtn_obj.status = -1;
			_btn_obj.onclick = false;
			_ubtn_obj.onclick = function(){ uform_submit(_nid); };
		}else{
			// botao comum
			// permitir evento no botao, mas retirar evento do geral ubuttons
			_btn_obj.status = (_fd.status ? _fd.status : 'enabled');
			_ubtn_obj.status = -1;
			_btn_obj.onclick = _ubtn_obj.onclick;
			_ubtn_obj.onclick = false;
		}

		// Informar ao ubuttons o ID do uform pai
		_ubtn_obj.uform_nid = _nid;

		// Completar objeto:
		_ubtn_obj.menu = {};
		_ubtn_obj.menu[_btn_id] = _btn_obj;

		// Construir:
		_ubtn_nid = ubuttons(_ubtn_id, _ubtn_obj);

		return _ubtn_nid;
	}


	// Funcao para criar botao ou alterar botao do formulario
	function uform_button_set(_xid, _fid, _new_properties){
		//stdlib.logit("start uform_button_set("+_xid+", "+_fid+", _new_properties)");
		var _btn_nid = 0;
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(_new_properties)) return -1;
		if('object'!=typeof(uform_list[_nid])) return -2;
		if('object'!=typeof(uform_list[_nid].fields)) return -3;
		if('object'!=typeof(uform_list[_nid].fields[_fid])) return -4;

		// Obter campo
		var _field = uform_list[_nid].fields[_fid];

		// Jogar novas propriedades no campo do formulario
		for(var _kdx in _new_properties) _field[_kdx] = _new_properties[_kdx];

		// Reconstruir botao
		_btn_nid = uform_build_ubutton(_nid, _fid);

		return _btn_nid;
	}

	// alterar status de um botao especifico do formulario
	function uform_button_status(_xid, _fid, _status){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_list[_nid])) return -1;
		if('object'!=typeof(uform_list[_nid].fields)) return -2;
		if('object'!=typeof(uform_list[_nid].fields[_fid])) return -3;
		var _st = (_status===false || _status===0 || _status==='disabled' ? 'disabled' : (uform_list[_nid].fields[_fid].type=='submit' ? 'default' : 'enabled'));
		uform_list[_nid].fields[_fid].status = _st;
		return ubuttons_setstatus(uform_list[_nid].sid + '_' + _fid, '_fbtn', _st);
	}

	// alterar status do botao de submit
	function uform_submit_status(_xid, _status){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_list[_nid])) return -1;
		if('object'!=typeof(uform_list[_nid].fields)) return -2;
		// procurar submit, apenas o primeiro deve ser afetado
		var _st = (_status===false || _status===0 || _status==='disabled' ? 'disabled' : 'default');
		for(var _fid in uform_list[_nid].fields){
			var _fd = uform_list[_nid].fields[_fid];
			if(_fd.type=='submit'){
				return uform_button_status(_nid, _fid, _st);
			}
		}
		return false;
	}

	// Bloquear uso do submit para aguardar retorno
	// alterar icone do botao de submit
	// Status: 0=ativo normal, 1=ativo (requer salvar), 2+=bloqueado (aguardando salvar), 3=erro
	function uform_submit_block(_xid, _status){
		var _nid = stdlib.importxid(_xid);
		var _submit_fid = false;
		if('object'!=typeof(uform_list[_nid])) return false;

		// procurar submit, apenas o primeiro deve ser afetado
		for(var _kx in uform_list[_nid].fields){
			var _fd = uform_list[_nid].fields[_kx];
			if(_fd.type=='submit'){ _submit_fid = _kx; break; }
		}
		// Indice do submit nao encontrado
		if(_submit_fid===false) return false;

		// Coletar objeto do campo
		var _field = uform_list[_nid].fields[_submit_fid];

		// encontrado
		var _btn_icon = _field.icon;
		var _btn_status = 'default';
		switch(_status){
			case 0:
				// normal
				_btn_icon = _field.icon_normal === '' ? _btn_icon : _field.icon_normal;
				_btn_status = 'default';
				break;

			case 1:
				// save
				_btn_icon = _field.icon_save === '' ? _btn_icon : _field.icon_save;
				_btn_status = 'default';
				break;

			case 2:
				// wait
				_btn_icon = _field.icon_wait === '' ? _btn_icon : _field.icon_wait;
				_btn_status = 'disabled';
				break;

			case 3:
				// err
				_btn_icon = _field.icon_err === '' ? _btn_icon : _field.icon_err;
				_btn_status = 'default';
				break;
		}

		// Atualizar botao
		_btn_nid = uform_button_set(_xid, _submit_fid, { icon: _btn_icon, status: _btn_status });
		return _btn_nid;
	}























