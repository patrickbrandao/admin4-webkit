
// construção de multi-campos radio

	// constroi objeto radio
	function uform_radio(sid, input_options){

		// importar objeto: propriedades
		if('object'!=typeof(input_options)) input_options = {};
		input_options.sid = sid;
		var _radio = uform_radio_properties(sid, input_options);
		var _nid = _radio.nid;

		// limpar caso atual esteja em uso
		uform_radio_destroy(_nid);

		// caso objeto DOM seja informado, ele precisa existir!
		if(_radio.domid=='') return false;
		if(!stdlib.getdom(_radio.domid)) return false;
		if(!_radio.count) return false;

		// exportar objeto
		uform_radio_list[_nid]=_radio; _radio = false;

		// construir radiobox
		uform_radio_build(_nid);

		return(_nid);
	}


	// Obter propriedade do slider
	function uform_radio_var(_xid, _propertie_name){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_radio_list[_nid])) return false;
		var _obj = uform_radio_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		return (_obj[_propertie_name]);
	}

	
	// reconstruir
	function uform_radio_reload(_xid, _obj){
		var _nid = stdlib.importxid(_xid);
		var _sid = '';
		if('object'!=typeof(uform_radio_list[_nid])) return false;
		if('object'!=typeof(_obj)) return false;
		_sid = (uform_radio_list[_nid].sid);

		// unir objeto atual com objeto novo
		var _old_obj = (uform_radio_list[_nid]);
		var _new_obj = (_old_obj);
		// adicionar novas propriedades as anteriores
		for(var _idx in _obj) _new_obj[_idx] = _obj[_idx];

		// opcao pedida pela chave: o valor atual nao pode prevalecer sobre ela
		if('undefined'!=typeof(_obj.selected) && 'undefined'==typeof(_obj.value)) _new_obj.value = false;

		var _radio = uform_radio_properties(_sid, _new_obj);
		var _nid = _radio.nid;

		// limpar caso atual esteja em uso
		uform_radio_destroy(_nid);

		// exportar objeto
		uform_radio_list[_nid]=_radio; _radio = false;

		// construir radiobox
		uform_radio_build(_nid);

		return(_nid);

	}

	// construir radio
	function uform_radio_build(_nid){	
		var html = '';
		var _found = 0; // prourar valor selecionado na lista
		var _sel_idx = false; // chave selecionada
		var _sel_obj = {};
		var _sel_vle = false;
		
		// css da div superior
		stdlib.addcss(uform_radio_list[_nid].domid, 'uform_radio_frame_'+uform_radio_list[_nid].style);
		var _t = stdlib.objcountobj(uform_radio_list[_nid].menu);
		var _c = 0;

		for(var _menukey in uform_radio_list[_nid].menu){
			_c++;
			// sanatizar objeto
			var _menu_item = uform_radio_list[_nid].menu[_menukey];			
			var _label = _menu_item.label;
			var _value = _menu_item.value;
			var _ctl_id = _menu_item.ctl_id;
			var _ctl_style = '';
			var _layout = uform_radio_list[_nid].layout;
			var _putedtitle = false;
			var _tit = _menu_item.title==''?'':" title='"+_menu_item.title+"'";
			if(_layout=='vertical'||_layout=='horizontal') _layout = 'uform_radiobox_'+_layout;
			if(_c===1) _layout+=' uform_radio_first';
			if(_c===_t) _layout+=' uform_radio_last';
			if(_label=='') _layout+=' uform_radio_nolabel';

			// Estilo
			if(_menu_item.width) _ctl_style += 'width: '+_menu_item.width+'px;';

			// inicializar nao marcado
			html+='<div onselectstart="return false" style="'+_ctl_style+'" id="'+_ctl_id+'" class="uform_radiobox '+_layout+' uform_radio_'+uform_radio_list[_nid].style+' uform_radio_unchecked" onclick="uform_radio_click('+_nid+', '+"'"+_menukey+"'"+');">';

			// controle marcador
			html+='<div class="uform_control"></div>';

			// icone
			if(_menu_item.icon!=''){
				html+='<div class="uform_radiobox_icon '+stdlib.icon_class(_menu_item.icon, uform_radio_list[_nid].icon_prefix)+'"'+_tit+'></div>';
				_putedtitle = true;
			}
			// label
			if(_label!='') html+='<div class="uform_label"'+(_putedtitle?'':_tit)+'>'+_label+'</div>';
			

			html+='</div>';
			// description
			if(!stdlib.nothing(_menu_item.description)){
				html+='<div class="uform_context">'+_menu_item.description+'</div>';
			}
			// verificar se e' o item selecionado
			if(uform_radio_list[_nid].selected==_menukey){ _found = 1; _sel_idx = _menukey; _sel_vle = _value; _sel_obj = _menu_item; }
		}
		// criar componentes html
		stdlib.set_html(uform_radio_list[_nid].domid, html);

		// selecionar opcao inicial
		if(_found) uform_radio_select(_nid, _sel_idx);

		// disparar onload
		if('function'==typeof(uform_radio_list[_nid].onload)) uform_radio_list[_nid].onload(_nid, _sel_idx, _sel_vle, _sel_obj);
	}

	// clique sobre o radio
	function uform_radio_click(_nid, _sel_it){
		var _do_sel = true;
		
		// executar evento do programador
		if('function'==typeof(uform_radio_list[_nid].onclick)){
			var _r = uform_radio_list[_nid].onclick(_nid, _sel_it, uform_radio_list[_nid].menu[_sel_it]);
			if('boolean'==typeof(_r)) _do_sel = _r;
		}

		// se for somente leitura, nao continuar para selecao
		if(uform_radio_list[_nid].readonly) return;

		// executar selecao
		if(_do_sel){
			uform_radio_select(_nid, _sel_it);
		}
	}

	// selecionar um determinado radio
	function uform_radio_select(_nid, _sel_it, _dochange){
		if('boolean'!=typeof(_dochange)) _dochange = true;

		// copiar opcoes atual
		var _pre_actual = uform_radio_list[_nid].selected;
		var _pre_old = uform_radio_list[_nid].selected_old;
		
		// objeto do item selecionado
		var _selected_menuitem = false;
		var _selected_menuitem_old = false;
	
		// desativar todas as opcoes atuais
		var _done_select = false;
		for(var _menukey in uform_radio_list[_nid].menu){
			var _menu_item = uform_radio_list[_nid].menu[_menukey];
			var _ctl_id = _menu_item.ctl_id;
			var _ret = stdlib.ifcsshave(_ctl_id, _menukey==_sel_it, 'uform_radio_checked', 'uform_radio_unchecked');
			if(_ret){
				_selected_menuitem = _menu_item;
				_done_select = true;
			}
		}

		// se algo foi alterado, executar onchange
		if(_sel_it != _pre_actual){
			var _old_value = false;
			var _old_idx = false;
			var _old_item = false;
			
			var _new_value = false;
			var _new_idx = false;
			var _new_item = false;
			
			// transformar valores atuais em antigos
			if('object'==typeof(uform_radio_list[_nid].menu[_pre_actual])){
				_old_item = uform_radio_list[_nid].menu[_pre_actual];
				_old_value = _old_item.value;
				_old_idx = _pre_actual;
			}

			// coletar valores dos itens atuais
			if('object'==typeof(uform_radio_list[_nid].menu[_sel_it])){
				_new_item = uform_radio_list[_nid].menu[_sel_it];
				_new_value = _new_item.value;
				_new_idx = _sel_it;
			}
			
			// atualizar referencias
			uform_radio_list[_nid].selected_old = _old_idx;
			uform_radio_list[_nid].selected = _new_idx;
			uform_radio_list[_nid].value = _new_value;

			// funcao do programador
			if(_dochange && 'function'==typeof(uform_radio_list[_nid].onchange))
				uform_radio_list[_nid].onchange(
					_nid,
					_new_idx, _new_item, _new_value,
					_old_idx, _old_item, _old_value
				);
			//-
			// funcao do form mestre
			if(_dochange && 'function'==typeof(uform_radio_list[_nid].onformchange))
				uform_radio_list[_nid].onformchange(
					_nid,
					_new_idx, _new_item, _new_value,
					_old_idx, _old_item, _old_value
				);
			//-

		}
		
		// salvar valor em input do usuario
		// - tambem na selecao inicial e ao repetir a opcao atual, quando nada foi alterado
		if(uform_radio_list[_nid].setid && stdlib.getdom(uform_radio_list[_nid].setid)){
			var _set_item = uform_radio_list[_nid].menu[_sel_it];
			stdlib.setvalue(uform_radio_list[_nid].setid, 'object'==typeof(_set_item) ? _set_item.value : '');
		}
		//-
		
	}

	// obter valor corrente do radio
	function uform_radio_get(_xid){
		var _nid = stdlib.importxid(_xid);
		var _value = false;
		if(_nid && 'object'==typeof(uform_radio_list[_nid])){
			var _selected = uform_radio_list[_nid].selected;
			if('object'==typeof(uform_radio_list[_nid].menu[_selected]))
				_value = uform_radio_list[_nid].menu[_selected].value;
			//-
		}
		return _value;
	}

	// determinar valor
	function uform_radio_set(_xid, _new_value){
		var _nid = stdlib.importxid(_xid);

		// descobrir indice que possui o valor igual a new_value
		var _found = false;
		var _idx = false;
		for(var _menukey in uform_radio_list[_nid].menu){
			var _menu_item = uform_radio_list[_nid].menu[_menukey];
			if(stdlib.test(_menu_item.value, _new_value)){
				// encontrado
				_found = true;
				_idx = _menukey;
				break;
			}
		}
		if(_found) uform_radio_select(_nid, _idx, false);
	}

	// propriedades de um objeto RADIO (item da lista)
	function uform_radio_obj(_nid, _idx, _opt_options){
		var _radobj = {
			// label a ser exibido
			label: '',					// texto a ser exibido
			icon: '',					// icone representativo entre o lavel e o marcador
			value: _idx,				// valor oficial para setid e getvalue
			title: '',					// tips quando passar o mouse
			description: '',			// descricao contextual
			width: 0					// largura da opcao
		};

		// importar propriedades do parametro
		if('object'==typeof(_opt_options)){
			for(var _kx in _opt_options) _radobj[_kx]=_opt_options[_kx];
		}else if('string'==typeof(_opt_options)){
			_radobj.label = _opt_options;
		}

		// analise de traducao
		_radobj.label = jlang_detect(_radobj.label);
		_radobj.title = jlang_detect(_radobj.title);
		_radobj.description = jlang_detect(_radobj.description);

		// identificador do domid
		_radobj.ctl_id = 'uform_radio_opt_'+_nid+'_'+_idx;

		return(_radobj);
	}

	// propriedades de um objeto RADIO (componente)
	function uform_radio_properties(_sid, _radoptions){

		var _radcomp = {
			// opcoes do objeto radio
			selected: false,				// chave de menu da opcao selecionada
			selected_old: false,			// chave de menu da opcao selecionada antes da atual
			value: false,					// valor inicial

			// estilo - me,web,xp,vista,toolbar
			style: 'me',
	
			// layout, vertical ou horizontal
			layout: 'vertical',
	
			// dom de instalacao
			domid: false,
			setid: false,					// id do objeto INPUT onde o valor será armazenado

			// preferencias
			autoselect: true,				// permitir selecao automatica caso value/defaultvalue ausente?
			defaultvalue: false,			// valor padrao
	
			// Modo somente leitura
			readonly: false,

			// lista de opcoes
			menu: {},
			count: 0,
	
			// captura de eventos
			onload: false,					// evento ao terminar construcao do radio
			onclick: false,					// clicar sobre um dos radios
			onchange: false,				// alterar o valor de um dos radios
			onformchange: false				// alterar do uform join mestre

		};

		// importar propriedades do parametro
		if('object'==typeof(_radoptions)) for(var _kx in _radoptions) _radcomp[_kx]=_radoptions[_kx];

		// estilo
		switch(_radcomp.style){
			case 'me': case 'web': case 'vista': case 'xp': case 'toolbar': break;
			default: _radcomp.style = 'me';	
		}

		_radcomp.sid = _sid;
		_radcomp.nid = stdlib.str2number(_radcomp.sid);
		if(!_radcomp.domid) _radcomp.domid = _sid;

		// dados devem estar em forma de objeto
		if('object'!=typeof(_radcomp.menu)) _radcomp.menu = {};
		// sanatizar menu
		var _menu = {};

		// montar indide de valores X chaves
		_radcomp.index = {};
		
		// determinar valor inicial
		var _idx_value = false;		// idx do valor inicial
		var _idx_first = false;		// idx do valor do primeiro menu - para autoselect
		var _idx_default = false;		// idx do valor padrao, preenchido quando encontrado
		var _idx_selected = false;		// idx informado em selected, preenchido quando existe no menu

		// valor pincipal
		var _main_value = _radcomp.value;
		var _main_default_value = _radcomp.defaultvalue;
		// chave selecionada, comparada como texto (chave de objeto): 1 e '1' sao a mesma opcao
		var _main_selected = _radcomp.selected;
		if('number'==typeof(_main_selected)) _main_selected = _main_selected.toString();

		for(var _midx in _radcomp.menu){
			var _mitem = _radcomp.menu[_midx];
			var _value = '';
			if('string'==typeof(_mitem)) _mitem={label: _mitem, value: _mitem};
			if('object'!=typeof(_mitem)) continue;
			_mitem = uform_radio_obj(_radcomp.nid, _midx, _mitem);
			_value = _mitem.value;
			
			// analise de valores
			if(!_idx_first) _idx_first = _midx;
			
			// valor padrao: verificar se o valor selecionado e' igual a chave
			if(!_idx_default && stdlib.test(_radcomp.defaultvalue, _value)) _idx_default = _midx;

			// verificar se o valor principal e' o valor do item de menu <- IMPERATIVO
			if(stdlib.test(_main_value, _value)){
				// stdlib.logit('MENU FOUND: _midx='+_midx+' / menu:_value='+_value);
				_idx_value = _midx;
			}

			// verificar se a chave do item e' a informada em selected
			if(_main_selected===_midx) _idx_selected = _midx;
			
			// stdlib.logit('MENU: _midx='+_midx+' / menu:_value='+_value+' ['+typeof(_value)+'] obj:_value='+_radcomp.value+' ['+typeof(_radcomp.value)+']');

			// catalogar
			_menu[_midx] = (_mitem);
			_radcomp.index[_value] = _midx;
		}
		 _radcomp.menu = _menu;
		_radcomp.count = stdlib.objcount(_radcomp.menu);

		// determinar valor inicial, da menor para a maior prioridade:
		// primeiro item (autoselect), defaultvalue, selected, value
		var _ini_idx = _idx_value;
		if(_idx_first && _radcomp.autoselect) _ini_idx = _idx_first;
		if(_idx_default) _ini_idx = _idx_default;
		if(_idx_selected) _ini_idx = _idx_selected;
		if(_idx_value) _ini_idx = _idx_value;
		//stdlib.logit("Final selected=["+_ini_idx+"]");
		_radcomp.selected = _ini_idx;

		// dom interna de container
		_radcomp.control_id = 'uform_radio_'+_radcomp.nid;

		/*
		stdlib.logit('FINAL _value='+_radcomp.value+' / selected='+_radcomp.selected);
		stdlib.logit('FINAL _idx_first='+_idx_first+' / _idx_default='+_idx_default+' / _idx_value='+_idx_value+' / final _ini_idx='+_ini_idx);
		stdlib.logit(_radcomp);
		*/

		return(_radcomp);
	}

	// manutençao, destruir slots inutilizados
	function uform_radio_clean(){
		var _nid;
		var _e = 0; // contador de componentes ativos
		for(_nid in uform_radio_list){
			if('object'!=typeof(uform_radio_list[_nid])) continue;
			// componente com domid inexistente
			if(!stdlib.getdom(uform_radio_list[_nid].domid)){
				uform_radio_list[_nid] = false;
				continue;
			}
			_e++;
		}
		// nenhum componente valido na lista, reseta-la
		if(!_e) uform_radio_list = {};
	}

	// destruir input
	function uform_radio_destroy(_xid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_radio_list[_nid])) return false;
		if(stdlib.getdom(uform_radio_list[_nid].domid)){
			// destruir
			stdlib.domdelete(uform_radio_list[_nid].control_id);
			stdlib.set_html(uform_radio_list[_nid].domid, '');
		}
		uform_radio_list[_nid] = false;
		uform_radio_clean();
		return true;
	}
