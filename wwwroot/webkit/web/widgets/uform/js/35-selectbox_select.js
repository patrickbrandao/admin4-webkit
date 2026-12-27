

// funções para seleçao e suporte a seleçao

	// obter item padrao para escolha na ordem: value, defaultvalue e first (caso autoselect=true)
	// requer que a lista real_menu esteja sincronizada previamente
	
	// Procura no menu real a chave que ser usada para selecao
	// 	usando os valores sugeridos em .value, em .defaultvalue ou o primeiro item(caso autoselect=true)
	// Caso nao encontre, retorna string vazia
	// 
	function uform_select_gethot(_nid){
//- stdlib.logit(_nid+" - uform_select_gethot()");
		var _item = '';
		for(var _j=0;_j<3;_j++){
			var _value = '';
			switch(_j){
				case 0:
					_value = uform_select_list[_nid].value;
					break;
				case 1:
					_value = uform_select_list[_nid].defaultvalue;
					break;
				case 2:
					if(uform_select_list[_nid].autoselect) _value = uform_select_list[_nid].first;
					break;					
			}
			if(typeof(_value)=='string' && _value=='') continue;
			
			// obter o indice no real_menu que possui o valor _value
			var _menu_key = uform_select_getitembyvalue(_nid, _value);		

			// chave o valor padrao nao encontrado
			if(typeof(_menu_key)=='string' && _menu_key=='') continue;

			// encontrado!
			_item = (_menu_key);
			break;
		}
		return _item;
	}

	/*
		procurar id pelo valor
		
	*/
	function uform_select_getitembyvalue(_nid, _value){
		for(var _mnu_key in uform_select_list[_nid].real_menu)
			if(stdlib.test(uform_select_list[_nid].real_menu[_mnu_key].value,_value))
				return _mnu_key;
			//-
		//-
		return '';
	}
	/* verificar se o item é valido */
	function uform_select_itemexist(_nid, _menu_index){
		for(var _mnu_key in uform_select_list[_nid].real_menu)
			if(_mnu_key==_menu_index)
				return(true);
			//-
		//-
		return(false);
	}
	

	/* inicializar componente select
	
	- compilar lista inicial
	- obter e selecionar item padrao no ordem (value, defaultvalue, first[caso autoselect ativo])
	- selecionar item padrao
	- disparar motor
	
	*/
	function uform_select_start(_nid){
		//stdlib.logit(_nid+" - uform_select_start("+_nid+")");

		// criar lista inicial para permitir auto-selecao inicial/defaultvalue
		uform_select_implode(_nid);

		// loading
		// colocar em loading
		/*
		if(uform_select_list[_nid].loadmethod == 'json'){
			// icone
			//stdlib.logit(uform_select_list[_nid].loadmethod);
			stdlib.css(uform_select_list[_nid].icon_id, 'uform_selectbox_icon '+stdlib.icon_class('loading', 'sm'));
			// label
			stdlib.set_html(uform_select_list[_nid].label_id, jlang('loading'));
		}
		*/

		// obter item padrao
		var _s = uform_select_gethot(_nid);
		var _onchange = (uform_select_list[_nid]._news || uform_select_list[_nid]._loaded);
		if('string'==typeof(_s) && _s!='') uform_select_select(_nid, _s, _onchange);

		// ativar obtencao de dados remotos
		if(uform_select_list[_nid].loadmethod == 'json'){
			//stdlib.logit(_nid+" - uform_select_start("+_nid+") - start uform_select_remote_up()");
			uform_select_remote_up(_nid);
		}else{
			uform_select_list[_nid]._loaded = true;
		}
	}

	// apagar escolha selecionada
	function uform_select_erase(_xid, _autosel){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_select_list[_nid])) return false;
		_autosel = stdlib.tobool(_autosel);

		// apagar memorias de selecao
		uform_select_list[_nid]._item = false;
		uform_select_list[_nid].value = '';

		uform_select_list[_nid].old_item = false;
		uform_select_list[_nid].old_value = '';

		uform_select_list[_nid].defaultvalue = '';
		uform_select_list[_nid].first = '';

		uform_select_list[_nid].item_id = false;

		// apagar opcao selecionada
		stdlib.set_html(uform_select_list[_nid].label_id, '');
		stdlib.css(uform_select_list[_nid].icon_id, 'uform_selectbox_icon '+stdlib.icon_class(uform_select_list[_nid].icon, uform_select_list[_nid].icon_prefix));

		// acionar auto-select
		if(_autosel && uform_select_list[_nid].autoselect) uform_select_start(_nid);
		return true;
	}
	
	// detonar todos os valores de uma select (apagar tudo mas manter componente)
	function uform_select_flush(_xid){
		var _nid = stdlib.importxid(_xid);
		if(!uform_select_checkup(_nid))return(false);

		// apagar selecao
		uform_select_erase(_nid, false);

		// apagar menu
		uform_select_list[_nid].menu = {};
		uform_select_list[_nid].remote_menu = {};
		uform_select_list[_nid].real_menu = {};
		uform_select_list[_nid].count = 0;

		// preencher opcoes visuais vazias
		uform_select_fill(_nid);

		// ajustar css
		stdlib.css(uform_select_list[_nid].icon_id, 'uform_selectbox_icon'+(uform_select_list[_nid].icon=='' ? '': ' '+stdlib.icon_class(uform_select_list[_nid].icon, uform_select_list[_nid].icon_prefix)));
		
		// apagar label
		stdlib.set_html(uform_select_list[_nid].label_id, '');

	}

	// selecionar um determinado select
	function uform_select_select(_nid, _set_item, _do_change){
		//- stdlib.logit(_nid+" -=-=-=-=-=-=-=-=-=-=-=-=-=-=- uform_select_select("+_nid+", "+_set_item+", "+_do_change+")");
		//_do_change = true;
		if(!uform_select_checkup(_nid))return(false);
		
		var _sid = uform_select_list[_nid].sid;
		if('boolean'!=typeof(_do_change)) _do_change = 1;

		// catalogar valores atuais pre-selecao
		var _item = uform_select_list[_nid]._item;
		var _value = uform_select_list[_nid].value;
		var _old_item = uform_select_list[_nid].old_item;
		var _old_value = uform_select_list[_nid].old_value;
		var _hot = '';

		// escolher item a ser usado
		var _real_set_item = _set_item;

		// apagar flag de lista nova, uma vez que seus valores sao analisados
		uform_select_list[_nid]._news=false;

		// se o set-item nao for valido, escolhor o mais quente!
		if(!uform_select_itemexist(_nid, _set_item)){
			// buscar opcao viavel
			var _hot = uform_select_gethot(_nid);
			_real_set_item = _hot;
		}
		
		// se o quente nao estiver disponivel, ferrou
		if(!uform_select_itemexist(_nid, _real_set_item)) _real_set_item = false;
		
		if(stdlib.isfalse(_real_set_item)){
			uform_select_erase(_nid);
			
			// alterado, executar onchange
			// FALTA
			
			return(false);
		}

		// obter objeto do menu
		var _obj = uform_select_list[_nid].real_menu[_real_set_item];
		if('object'!=typeof(_obj)){
			uform_select_erase(_nid);
			return(false);
		}
		_obj = uform_select_obj(_sid, _nid, _real_set_item, _obj);

		// coletar valor final
		var _new_value = _obj.value;
		var _new_item = _real_set_item;

		// salva-lo no objeto
		uform_select_list[_nid].value = _new_value;
		uform_select_list[_nid].item_id = _new_item;

		// verificar se valor foi alterado
		if(_old_item != _new_item){
			if(_do_change){
				// executar evento do programador
				if('function'==typeof(uform_select_list[_nid].onchange))
					uform_select_list[_nid].onchange(_nid, _new_item, _obj, _new_value);
				//-
				// executar evento do uform mestre
				if('function'==typeof(uform_select_list[_nid].onformchange))
					uform_select_list[_nid].onformchange(_nid, _new_item, _obj, _new_value);
				//-
			}
			// catalogar valor antigo
			if(!_item){
				_item = _set_item;
				_value = _new_value;
			}
			uform_select_list[_nid].old_item = _item;
			uform_select_list[_nid].old_value = _value;
		}
		// setar valor no alvo
		stdlib.setvalue(uform_select_list[_nid].setid, _new_value);

		// alterar div principal
		var _icon = _obj.icon;
		var _label = _obj.label;
		stdlib.css(uform_select_list[_nid].icon_id, 'uform_selectbox_icon'+(_icon==''?'':' '+stdlib.icon_class(_icon, uform_select_list[_nid].icon_prefix)));
		stdlib.set_html(uform_select_list[_nid].label_id, _label);

		return(true);
	}




