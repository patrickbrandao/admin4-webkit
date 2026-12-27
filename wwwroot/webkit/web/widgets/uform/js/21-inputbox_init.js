
// construção de inputbox
	// constroi objeto input
	function uform_input(sid, input_options){

		// importar objeto: propriedades
		var _input = uform_input_properties(sid, input_options);
		var _nid = _input.nid;

		// limpar caso atual esteja em uso
		uform_input_clean(_nid);

		// criar container dentro de parent se informado
		if(_input.parent!='' && _input.domid!='') uform_ensure_dom(_input.parent, _input.domid);

		// caso objeto DOM seja informado, ele precisa existir!
		if(_input.domid=='') return(-1);
		if(!stdlib.getdom(_input.domid)) return(-2);

		// exportar objeto
		uform_input_list[_nid]=(_input);
		uform_input_list[_nid].input_options = (input_options);

		//stdlib.logit(input_options);

		// aplicar css inicial
		stdlib.css(uform_input_list[_nid].domid, 'uform_inputbox '+uform_style_class('uform_input', uform_input_list[_nid].style));

		// construir inputbox
		uform_input_build(_nid);

		// aplicar tamanho
		if(uform_input_list[_nid].width) stdlib.style(uform_input_list[_nid].control_id, {width: uform_input_list[_nid].width});

		// sinronizar status
		uform_input_sync(_nid, 'start');

		return(_nid);
	}


	// Obter propriedade do slider
	function uform_input_var(_xid, _propertie_name){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_input_list[_nid])) return false;
		var _obj = uform_input_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		return (_obj[_propertie_name]);
	}

	
	
	// Obter objeto do componente
	function uform_input_component_get(_nid){
		if('object'==typeof(uform_input_list[_nid])) return uform_input_list[_nid];
		return false;
	}


	// alterar valor
	function uform_input_set(_xid, _value){
		var _nid = stdlib.importxid(_xid);
		
		// salvar 
		stdlib.setvalue(uform_input_list[_nid].control_id, uform_input_translate_show(_nid, _value));

		// atualizar valor interno
		uform_input_list[_nid].value = _value;

		// sincronizar validacao
		uform_input_sync(_nid, 'set');
	}

	// obter valor do input e sincronizar internamente
	function uform_input_get(_xid, _src){
		var _nid = stdlib.importxid(_xid);
		//stdlib.debug("uform_input_get start in="+_xid+" src=["+_src+"]", true);

		// input nao existe mais
		if('object'!=typeof(uform_input_list[_nid])) return '';
		
		// input sem domid valido
		if(!stdlib.getdom(uform_input_list[_nid].control_id)) return '';

		var _value = stdlib.getvalue(uform_input_list[_nid].control_id);
		var _valid = 0;
		if('object'==typeof(uform_input_list[_nid].validation)){

			// validar campo
			_valid = vlib.test(_value, uform_input_list[_nid].validation);
			//stdlib.logit("input "+_nid+" value="+_value+" valid="+_valid+"<br>"+stdlib.debugobj(uform_input_list[_nid].validation));

			// salvar erro internamente
			uform_input_list[_nid].error = _valid;

			// aplicar lower/upper
			var _nv = _value;
			if(uform_input_list[_nid].validation.lower>0)
				_nv = stdlib.strtolower(_value);
			else
				if(uform_input_list[_nid].validation.upper>0) _nv = stdlib.strtoupper(_value);
			//-
			
			if(_nv!=_value){
				// atualizar controle com valor sanatizado
				stdlib.setvalue(uform_input_list[_nid].control_id, _nv);
				_value = _nv;
			}
		}

		// conversao de tipo
		switch(uform_input_list[_nid].type){
			case 'time':
			case 'stime':
				_value = time.readseconds(_value);
				break;
		}

		// atualizar valor interno
		uform_input_list[_nid].value = _value;
		return(_value);
	}

	// retorna valor a ser exibido no campo, camada de interpretação
	// valor a ser armazenado
	function uform_input_translate_save(_nid, _value){
		switch(uform_input_list[_nid].type){
			case 'time':
			case 'stime':
				_value = time.readseconds(_value);
				break;
		}
		return(_value);
	}

	// valor a ser exibido
	function uform_input_translate_show(_nid, _value){
		switch(uform_input_list[_nid].type){
			case 'time':
				_value = time.readseconds(_value);
				_value = time.sec2time(_value);
			break;
			case 'stime':
				_value = time.readseconds(_value);
				_value = time.sec2timetext(_value);
				break;
		}
		return(_value);
	}

	// recarregar com novas propriedades
	function uform_input_reload(_xid, _obj){
		var _nid = stdlib.importxid(_xid);
		var _sid = '';
		if('object'!=typeof(uform_input_list[_nid])) return false;
		if('object'!=typeof(_obj)) return false;
		_sid = (uform_input_list[_nid].sid);

		// unir objeto atual com objeto novo
		var _old_obj = (uform_input_list[_nid]);
		var _new_obj = (_old_obj);
		// adicionar novas propriedades as anteriores
		for(var _idx in _obj) _new_obj[_idx] = _obj[_idx];

		// importar objeto: propriedades
		var _input = uform_input_properties(_sid, _new_obj);

		// limpar caso atual esteja em uso
		uform_input_clean(_nid);

		// exportar objeto
		uform_input_list[_nid]=(_input);
		//stdlib.logit(_input);

		// aplicar css inicial
		stdlib.css(uform_input_list[_nid].domid, 'uform_inputbox '+uform_style_class('uform_input', uform_input_list[_nid].style));

		// construir inputbox
		uform_input_build(_nid);

		// aplicar tamanho
		if(uform_input_list[_nid].width){
			var _st = stdlib.mkstyle({width: uform_input_list[_nid].width}) + uform_input_list[_nid]._style;
			stdlib.style(uform_input_list[_nid].control_id, _st);
			//stdlib.style(uform_input_list[_nid].control_id, {width: uform_input_list[_nid].width});
		}

		// sinronizar status
		uform_input_sync(_nid, 'start');
		return true;

	}
