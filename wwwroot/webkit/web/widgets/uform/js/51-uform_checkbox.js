// construção de checkbox

	// constroi objeto check
	function uform_check(sid, input_options){

		// importar objeto: propriedades
		var _check = uform_check_properties(sid, input_options);
		var _nid = _check.nid;

		// limpar caso atual esteja em uso
		uform_check_clean(_nid);

		// caso objeto DOM seja informado, ele precisa existir!
		if(_check.domid=='') return(-1);
		if(!stdlib.getdom(_check.domid)) return(-2);

		// exportar objeto
		uform_check_list[_nid]=_check; _check = false;

		// sanatizar status e valores
		uform_check_sync_values(_nid);

		// construir checkbox
		uform_check_build(_nid);

		// setar valor inicial
		uform_check_sync_css(_nid);

		// exportar
		uform_check_export(_nid);

		return(_nid);
	}

	// recarregar checkbox
	function uform_check_reload(_xid, _obj){
		var _nid = stdlib.importxid(_xid);
		var _sid = '';
		if('object'!=typeof(uform_check_list[_nid])) return false;
		if('object'!=typeof(_obj)) return false;
		_sid = (uform_check_list[_nid].sid);

		// unir objeto atual com objeto novo
		var _old_obj = (uform_check_list[_nid]);
		var _new_obj = (_old_obj);
		// adicionar novas propriedades as anteriores
		for(var _idx in _obj) _new_obj[_idx] = _obj[_idx];

		// importar objeto: propriedades
		var _check = uform_check_properties(_sid, _new_obj);

		// limpar caso atual esteja em uso
		uform_check_clean(_nid);

		// exportar objeto
		uform_check_list[_nid]=_check; _check = false;

		// sanatizar status e valores
		uform_check_sync_values(_nid);

		// construir checkbox
		uform_check_build(_nid);

		// setar valor inicial
		uform_check_sync_css(_nid);

		// exportar
		uform_check_export(_nid);

		return(_nid);
	}

	// construir check
	function uform_check_build(_nid){
		var html = '';
		var _l = uform_check_list[_nid].label;
		var _cid = uform_check_list[_nid].control_id;
		var _icon = '';
		if(uform_check_list[_nid].icon!='') _icon = ' sm-label-with-icon '+stdlib.icon_class(uform_check_list[_nid].icon, uform_check_list[_nid].icon_prefix);

		// css da div superior
		stdlib.addcss(uform_check_list[_nid].domid, 'uform_checkbox_frame_'+uform_check_list[_nid].style);
	
		html+='<div onselectstart="return false" id="'+_cid+'" class="uform_checkbox uform_check_'+uform_check_list[_nid].style+' uform_check_unchecked" onclick="uform_check_click('+_nid+');">';
		html+='<div class="uform_control"></div>';
		html+='<div class="uform_label'+_icon+'">'+_l+'</div>';
		html+='</div>';

		// description
		if(!stdlib.nothing(uform_check_list[_nid].description))
			html+='<div class="uform_context">'+uform_check_list[_nid].description+'</div>';
		//-

		// criar componentes html
		stdlib.set_html(uform_check_list[_nid].domid, html);

	}

	// clique sobre o check
	function uform_check_click(_nid){
		var _do_sel = true;
		
		// abortar em caso de readonly
		if(uform_check_list[_nid].readonly) return;

		// executar alteracao (inverter)
		uform_check_list[_nid].value=(uform_check_list[_nid].status?uform_check_list[_nid].false_value:uform_check_list[_nid].true_value);
		uform_check_list[_nid].status = (uform_check_list[_nid].status?0:1);

		// executar evento do programador
		if('function'==typeof(uform_check_list[_nid].onchange))
			var _r = uform_check_list[_nid].onchange(_nid, uform_check_list[_nid].status, uform_check_list[_nid].value);
		//-
		// executar evento do form mestre
		if('function'==typeof(uform_check_list[_nid].onformchange))
			uform_check_list[_nid].onformchange(_nid, uform_check_list[_nid].status, uform_check_list[_nid].value);
		//-

		// setar valor inicial
		uform_check_sync_css(_nid);

		// exportar
		uform_check_export(_nid);

		// avisar checklist
		if(uform_check_list[_nid].checklist) uform_checklist_member_change(uform_check_list[_nid].checklist, _nid);

	}

	// setar valor no checkbox
	function uform_check_set(_xid, _value){
		uform_check_setvalue(_xid, _value, false)
	}

	// obter valor corrente do check
	function uform_check_get(_xid){
		var _nid = stdlib.importxid(_xid);
		var _r = false;
		//stdlib.logit('uform_check_get called, xid='+_xid);
		if('object' != typeof(uform_check_list[_nid])) return _r;
		_r = uform_check_list[_nid].value;
		return _r;
	}

	// setar valor no check
	function uform_check_setvalue(_xid, _value, _do_change){
		if('boolean'!=typeof(_do_change)) _do_change = true;
		var _nid = stdlib.importxid(_xid);
		var _start = uform_check_list[_nid].status;

		// salvar valor do usuario sincronizando pelo valor
		uform_check_sync_by_value(_nid, _value);

		// sanatizar status e valores
		uform_check_sync_values(_nid);

		// setar valor inicial
		uform_check_sync_css(_nid);

		// detectar on-change
		if(_do_change && _start != uform_check_list[_nid].status){
			// executar evento do programador
			if('function'==typeof(uform_check_list[_nid].onchange))
				var _r = uform_check_list[_nid].onchange(_nid, uform_check_list[_nid].status, uform_check_list[_nid].value);
			//-
			// executar evento do formulario mestre
			if('function'==typeof(uform_check_list[_nid].onformchange))
				uform_check_list[_nid].onformchange(_nid, uform_check_list[_nid].status, uform_check_list[_nid].value);
			//-
			
		}

		// exportar
		uform_check_export(_nid);

		// avisar checklist
		if(uform_check_list[_nid].checklist) uform_checklist_member_change(uform_check_list[_nid].checklist, _nid);

		// retornar status atual
		return(uform_check_list[_nid].status);
	}

	// setar valor no check
	function uform_check_setquiet(_xid, _value){
		var _nid = stdlib.importxid(_xid);
		var _start = uform_check_list[_nid].status;

		// salvar valor do usuario sincronizando pelo valor
		uform_check_sync_by_value(_nid, _value);

		// sanatizar status e valores
		uform_check_sync_values(_nid);

		// setar valor inicial
		uform_check_sync_css(_nid);

		// retornar status atual
		return(uform_check_list[_nid].status);
	}

	// propriedades de um objeto check
	function uform_check_properties(_sid, _input){
		var _chk = {
			// label a ser exibido
			label: '',
	
			// status do componente
			readonly: false,				// se readonly true, checkbox nao reagira a clique
			disabled: false,				// se disabled true, checkbox nao reagira e aparecera inativo
	
			// estilo - me,web,xp,vista,toolbar
			style: 'me',
			icon: '',
			icon_prefix: 'sm',	// familia padrao do icone (sm, lu, bi...)
	
			// dom de instalacao
			domid: false,
			setid: false,					// id do objeto INPUT onde o valor será armazenado
	
			// lista de opcoes
			status: 0,						// 0=desmarcado, 1=marcado
			value: 0,						// valor incial
			true_value: 1,					// valor para marcado
			false_value: 0,					// valor para desmarcado
	
			// parent de agrupamento
			parent: '',

			// nid do checklist mestre
			checklist: 0,
			checklist_index: '',			// nome de indice deste checkbox na lista .menu do checklist

			// captura de eventos
			onchange: false,				// alterar o valor de um dos checks
			onformchange: false				// alterar o valor do check box, invoca change do form mestre

		};

		// importar propriedades do parametro
		if('object'==typeof(_input)) for(var _kdx in _input) _chk[_kdx]=_input[_kdx];

		_chk.sid = _sid;
		_chk.nid = stdlib.str2number(_chk.sid);
		if(!_chk.domid) _chk.domid = _sid;

		// estilo
		switch(_chk.style){
			case 'me': case 'web': case 'vista': case 'xp': case 'toolbar':
				break;
			default:
				_chk.style = 'me';	
		}
		_chk.label = jlang_detect(_chk.label);

		// sanatizar valores para comparacoes entre ativo e inativo
		_chk.status = (_chk.status?1:0);
		
		// incoerencia nos valores de true/false
		// - true e false iguais
		if(stdlib.test(_chk.false_value, _chk.true_value)){
			_chk.false_value = 0;
			_chk.true_value = 1;
		}
		// - value nao consta em true/false
		// valor nao coincide com nenhum dos dois parametros
		if(!stdlib.test(_chk.value, _chk.false_value) && !stdlib.test(_chk.value, _chk.true_value))
			// desativar por padrao
			_chk.value = _chk.false_value;
		//-

		// garantindo valor
		_chk.status = (stdlib.test(_chk.value, _chk.true_value) ? 1 : 0 );

		//stdlib.logit("Checkbox obj status="+_chk.status);
		_chk.control_id = 'uform_check_'+_chk.nid;

		
		return(_chk);
	}

	// exportar valor
	function uform_check_export(_nid){
		// salvar valor em input do usuario
		if(uform_check_list[_nid].setid && stdlib.getdom(uform_check_list[_nid].setid))
			stdlib.setvalue(uform_check_list[_nid].setid,uform_check_list[_nid].value);
		//-

	}

	// sincronizar baseado no valor
	function uform_check_sync_by_value(_nid, _value){
		uform_check_list[_nid].value = _value;
		uform_check_list[_nid].status = (uform_check_list[_nid].value==uform_check_list[_nid].true_value?1:0);
		uform_check_list[_nid].value = (uform_check_list[_nid].status?uform_check_list[_nid].true_value:uform_check_list[_nid].false_value);
	}

	// sanalizar valores e status
	function uform_check_sync_values(_nid){
		var _false_value = uform_check_list[_nid].false_value;
		var _true_value = uform_check_list[_nid].true_value;
		var _value = uform_check_list[_nid].value;
		var _status = uform_check_list[_nid].status;

		if(stdlib.test(_false_value, _true_value)){
			_false_value = 0;
			_true_value = 1;
		}
		// valor nao coincide com nenhum dos dois parametros
		if(_value != _false_value && _value != _true_value){
			//- stdlib.logit("Checkbox WARN value not math with anything, value("+_value+") false_value("+_false_value+") true_value("+_true_value+")");
			_value = _false_value;
		}
		//-
		_status = (_value==_true_value?1:0);
		_value = (_status?_true_value:_false_value);

		// salvar de volta corrijido
		uform_check_list[_nid].false_value = _false_value;
		uform_check_list[_nid].true_value = _true_value;
		uform_check_list[_nid].value = _value;
		uform_check_list[_nid].status = _status;

	}

	// sincronizar status do objeto com o control checkbox
	function uform_check_sync_css(_nid){
		var _id = uform_check_list[_nid].control_id;
		var _r = stdlib.ifcsshave(_id,uform_check_list[_nid].status,'uform_check_checked', 'uform_check_unchecked');
		return(_r);
	}

	// manutençao, destruir slots inutilizados
	function uform_check_clean(){
		var _e = 0; // contador de componentes ativos
		for(var _nid in uform_check_list){
			if('object'!=typeof(uform_check_list[_nid])) continue;
			// componente com domid inexistente
			if(!stdlib.getdom(uform_check_list[_nid].domid)){
				uform_check_list[_nid] = false;
				continue;
			}
			_e++;
		}
		// nenhum componente valido na lista, reseta-la
		if(!_e) uform_check_list = {};
	}

	// destruir input
	function uform_check_destroy(_xid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_check_list[_nid])){ uform_check_clean(); return false; }
		if(stdlib.getdom(uform_check_list[_nid].domid)){
			// destruir
			stdlib.domdelete(uform_check_list[_nid].control_id);
			stdlib.set_html(uform_check_list[_nid].domid, '');
		}
		uform_check_list[_nid] = false;
		uform_check_clean();
		return true;
	}
