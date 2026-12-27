
// construção de multi-campos select

	// constroi objeto select
	function uform_select(sid, input_options){
		// capturar evento mestre do navegador
		uform_select_install();

		/* importar objeto: propriedades */
		var _select = uform_select_properties(sid, input_options);
		var _nid = _select.nid;

		// limpar caso atual esteja em uso, e invoca em seguida uform_select_clean()
		uform_select_destroy(_nid);

		// criar container dentro de parent se informado
		if(_select.parent!='' && _select.domid!='') uform_ensure_dom(_select.parent, _select.domid);

		// caso objeto DOM seja informado, ele precisa existir!
		if(_select.domid=='') return(-1);
		if(!stdlib.getdom(_select.domid)) return(-2);

		// exportar objeto
		uform_select_list[_nid]=_select; _select = false;

		// aplicar css inicial
		var _sel_cls = 'uform_selectbox '+uform_style_class('uform_selectbox', uform_select_list[_nid].style);
		if(uform_select_list[_nid].variant!='') _sel_cls += ' uform_selectbox_var_'+uform_select_list[_nid].variant;
		if(uform_select_list[_nid].readonly) _sel_cls += ' uform_selectbox_readonly';
		stdlib.css(uform_select_list[_nid].domid, _sel_cls);

		// construir selectbox
		uform_select_schema(_nid);

		// inicializar
		uform_select_start(_nid);

		return(_nid);
	}


	// Obter propriedade do objeto select
	function uform_select_var(_xid, _propertie_name){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_select_list[_nid])) return false;
		var _obj = uform_select_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		return (_obj[_propertie_name]);
	}


	// Obter objeto do componente
	function uform_select_component_get(_nid){
		if('object'==typeof(uform_select_list[_nid])) return uform_select_list[_nid];
		return false;
	}


	// instalar uform_select nos eventos do navegador
	function uform_select_install(){
		if(!uform_global.select_installed){
			uform_global.select_installed=true;
			stdlib_mouse.slots_click[6] = uform_select_master_click;
			stdlib_mouse.slots_down[6] = uform_select_master_down;
			
			// keypressed para auto-selecionar item pela lista de atalhos
			stdlib_document.slots_keydown[6] = uform_select_master_keydown;

			// uform_select_mousedown_close
		}
	}


	// obter valor corrente do select
	function uform_select_get(_xid){
		var _nid = stdlib.importxid(_xid);
//- stdlib.logit(_nid+" - uform_select_get()");
		if(!uform_select_checkup(_nid)) return('');
		var _r = uform_select_list[_nid].value;
		return(_r);
	}

	// determinar valor corrente do select
	function uform_select_set(_xid, _value){
		var _nid = stdlib.importxid(_xid);
//- stdlib.logit(_nid+" - uform_select_set("+_xid+", "+_value+")");

		if(!uform_select_checkup(_nid)) return(false);

		// selecionar item
		var _itx = uform_select_getitembyvalue(_nid, _value);
		if(_itx) return(uform_select_select(_nid, _itx, false));
		
		if(_value==''){
			// ordem para apagar
			uform_select_erase(_nid);
			return(true);
		}
		return(false);
	}


// ---------------------------------------------- HTML ------------------------------------------------

	// construir esquema do select HTML
	function uform_select_schema(_nid){
//- stdlib.logit(_nid+" - uform_select_schema()");
		var _html = '';
		
		// icone
		var _label_left = 0;
		if(uform_select_list[_nid].show_icon){
			_label_left = 20;
			_html += '<div class="uform_selectbox_icon '+stdlib.icon_class(uform_select_list[_nid].icon, uform_select_list[_nid].icon_prefix)+'" id="'+uform_select_list[_nid].icon_id+'"></div>';
		}
		
		// label selecionado
		var _style = ''; if(_label_left) _style=' style="left: '+_label_left+'px;"';
		_html += '<div class="uform_selectbox_label"'+_style+' id="'+uform_select_list[_nid].label_id+'"></div>';
		
		// botao sinalizando abertura ao click
		_html += '<div class="uform_selectbox_arrow"></div>';
		
		// largura
		if(uform_is_minui(uform_select_list[_nid].style)){
			var _st = {};
			if(uform_select_list[_nid].width && uform_select_list[_nid].width!='auto') _st.width = uform_select_list[_nid].width;
			if(uform_select_list[_nid].min_width) _st.min_width = uform_select_list[_nid].min_width;
			if(stdlib.objcount(_st)) stdlib.style(uform_select_list[_nid].domid, _st);
		}else{
			stdlib.style(uform_select_list[_nid].domid, {
				width: uform_select_list[_nid].width,
				min_width: uform_select_list[_nid].min_width
			});
		}
		stdlib.set_html(uform_select_list[_nid].domid, _html);
		
		// instalar eventos do botao selector principal
		var _x = stdlib.getdom(uform_select_list[_nid].domid);
		if(_x){
			_x.onmouseover = function(){ uform_select_mouseover(_nid); };
			_x.onmouseout = function(){ uform_select_mouseout(_nid); };
			_x.onmousemove = function(){ uform_select_mousemove(_nid); };
			
			_x.onclick = function(){ uform_select_open(_nid); };
			_x.onselectstart = function(){ return false; };

			
		}
	}

// ---------------------------------------------- REMOTO ------------------------------------------------


	// iniciar motor XHR para obtencão de conteudo
	function uform_select_remote_up(_nid, _imediate){
		//stdlib.logit("uform_select_remote_up("+_nid+") started");
		if('object'!=typeof(uform_select_list[_nid])) return;
		_imediate = ('undefined'==typeof(_imediate) || !_imediate?0:1);

		// stdlib.logit("uform_select REMOTE UP nid="+_nid);

		// desativar preenchimento do motor na DOMID e EXEC
		uform_select_list[_nid].agent = 'uform_select';
		uform_select_list[_nid].datatype = 'json';
		uform_select_list[_nid].inner = false;
		uform_select_list[_nid].exec = false;
		uform_select_list[_nid].cleanup = false;

		// dar play em motor
		stdlib.logit("uform_select_remote_up("+_nid+"), nid=["+_nid+"] _imediate=["+_imediate+"]");
		if(_imediate) cm_engine_request(_nid, 'uform_select'); else cm_engine_play(_nid, 'uform_select');
	}

	// coletar conteudo recebido da uajax pelo lado servidor
	function uform_select_reply(_nid, _json){
		//- stdlib.logit(_nid+" - uform_select_reply()");
		if('object'!=typeof(uform_select_list[_nid])) return;

		// dados remotos validos, importar
		uform_select_list[_nid].remote_menu = _json;

		// setar a lista como nova
		uform_select_list[_nid]._news = true;

		// consolidar menu completo
		uform_select_start(_nid);

		// atualizar lista caso esteja aberta
		if(stdlib.getdom(uform_select_list[_nid].menu_id)) uform_select_fill(_nid);
		
		// carregado!
		uform_select_list[_nid]._loaded = true;
	}


// ---------------------------------------------- FILL ------------------------------------------------

	// popular o menu com opcoes, na tela
	function uform_select_fill(_nid){
//- stdlib.logit(_nid+" - uform_select_fill() !!!!");
		var _html = '';

		// coletar itens do menu
		var _found = 0; // prourar valor selecionado na lista
		var _c = 0;
		var _selected_id = uform_select_list[_nid].item_id;	// item selecionado
		
		for(var _sx in uform_select_list[_nid].real_menu){
			// sanatizar objeto
			var _opt = uform_select_list[_nid].real_menu[_sx];
			var _sid = uform_select_list[_nid].sid;
			_opt = uform_select_obj(_sid, _nid, _sx, _opt);
			uform_select_list[_nid].real_menu[_sx] = _opt;
			var _item_id = _opt.item_id;
			
			var _l = _opt.label;
			if('undefined'!=typeof(_opt.name)) _l = _opt.name;
			var _value = _opt.value;
			
			// verificar se esta elecionado
			var _selected = 0;
			if(_sx == _selected_id) _selected = 1;

			// css da opcao
			var _css = 'uform_select_option';
			if(_selected) _css += ' uform_select_selected';

			// inicializar nao marcado
			_html+='<div onselectstart="return false;" id="'+_item_id+'" class="'+_css+'" onclick="uform_select_click('+_nid+', '+"'"+_sx+"'"+');" title="'+escape(_opt.description)+'">';

			// icone
			var _style = '';
			var _css = '';
			if(uform_select_list[_nid].show_icon){
				//_html+='<div class="uform_select_option_icon sm-'+_opt.icon+'"></div>';
				_style = ' style="padding-left: 22px;"';
				_css = ' uform_select_option_icon '+stdlib.icon_class(_opt.icon, uform_select_list[_nid].icon_prefix);
			}

			// label
			_html+='<div class="uform_select_option_label'+_css+'"'+_style+'>';
			_html+=_l;
			_html+='</div>';

			_html+='</div>';
			_c ++;

			if(uform_select_list[_nid].selected==_sx) _found = 1;
		}
		if(!_c) _html = '<div class="uform_select_empty">Nenhuma op&ccedil;&atilde;o dispon&iacute;vel.</div>';

		stdlib.set_html(uform_select_list[_nid].menu_inside_id, _html);
	}



	// implodir lista de opcoes em real_menu
	function uform_select_implode(_nid){
		//- stdlib.logit(_nid+" - uform_select_implode()");
		// sid
		var _sid = uform_select_list[_nid].sid;

		// menu atual
		var _static_menu = stdlib.objcopy(uform_select_list[_nid].menu);
		var _remote_menu = stdlib.objcopy(uform_select_list[_nid].remote_menu);

		var _real_menu = {};
		var _count = 0;
		
		// unir
		// MENU ESTATICO
		for(var _rx in _static_menu){
			// ignorar opcao com chave boleana falsa
			if('boolean'==typeof(_static_menu[_rx])) continue;

			// sanatizar opcao
			var _obj = uform_select_obj(_sid, _nid, _rx, _static_menu[_rx]);

			// catalogar
			_real_menu[_rx] = _obj; _count++;
		}
		// MENU REMOTO
		for(var _wx in _remote_menu){
			// ignorar opcao falsa
			if('boolean'==typeof(_remote_menu[_wx])) continue;
			// sanatizar opcao
			var _obj = uform_select_obj(_sid, _nid, _wx, _remote_menu[_wx]);
			// catalogar
			_real_menu[_wx] = _obj; _count++;
		}

		// contar opcoes
		uform_select_list[_nid].count = _count;

		// exportar resultado
		uform_select_list[_nid].real_menu = _real_menu;


		// DEPURAR
		//stdlib.logit(uform_select_list[_nid].domid+" REAL...: <x5>"+stdlib.debugobj(_real_menu)+"</x5>");

		// obter primeira opcao
		uform_select_list[_nid].first = '';
		for(var _k in uform_select_list[_nid].real_menu){
			uform_select_list[_nid].first = uform_select_list[_nid].real_menu[_k].value;
			break;
		}
		
		// montar indicice
		var _charlinks = {};
		uform_select_list[_nid].charlinks={};
		var _lastidx = '';
		var _onumber = 0;
		for(var _real_idx in uform_select_list[_nid].real_menu){
			// colocar numero sequencial do elemento
			_onumber++;
			uform_select_list[_nid].real_menu[_real_idx].onumber = _onumber;

			// indexar primeira letra
			var _label = stdlib.trim(uform_select_list[_nid].real_menu[_real_idx].label);
			var _fc = _label.charAt(0);

			// fazer upcase do _fc
			_fc = _fc.toUpperCase();
			if('undefined'==typeof(_charlinks[_fc])) _charlinks[_fc] = {count:0, list:{}, sel:-1 };
			_charlinks[_fc].list[_charlinks[_fc].count++] = _real_idx;
			
			/*
			if(_fc!=_lastidx){
				// novo item para indexar
				_charlinks[_fc] = _real_idx;
				_lastidx = _fc;
			}
			*/
		}
		// atualizar charlinks
		// stdlib.logit(_charlinks);
		uform_select_list[_nid].charlinks = _charlinks;

	}

	// reconstrução parcial invocada pelo usuario
	function uform_select_reload(_xid, objreplace){
		//- stdlib.logit(_nid+" - uform_select_reload()");
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_select_list[_nid])) return(false);
		var _sid = uform_select_list[_nid].sid;

		if('object'==typeof(objreplace) && stdlib.objcount(objreplace)){
			// coletar objeto atual
			var _obj = uform_select_list[_nid];
			// sobrepor opcoes
			for(var _kx in objreplace) _obj[_kx] = objreplace[_kx];
			// revalidar
			_obj = uform_select_properties(_sid, _obj);
			// exportar
			uform_select_list[_nid] = _obj;
		}

		// setar a lista como nova
		uform_select_list[_nid]._news = true;

		// reconstruir select
		uform_select_start(_nid);
		// verificar se a opcao selecionada é valida e reajustar
		//uform_select_sync(_nid);

		return true;
	}











