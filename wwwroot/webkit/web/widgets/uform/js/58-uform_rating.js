
// construção de inputbox
	// construir rating estatico
	function uform_rating_static(_rating_properties){

		// importar objeto: propriedades
		if('object'!=typeof(_rating_properties)) _rating_properties = {};
		var _sid = 'rating_'+stdlib.rrandom(100,999);
		_rating_properties.sid = _sid;
		var _input = uform_rating_properties(_sid, _rating_properties);

		var html = '<div class="uform_rating uform_rating_'+_input.style+'">';

		var _id = _input.control_id;
		var _type = _input.control_type;
		var _selected = _input.selected_id;
		var _style = _input.style;
		var _value =  _input.value;
		var _max = _input.max;

		// calcular largura inicial
		var _width = (100 * _value) / _max;

		// construir controle de votacao
		html+='<div class="uform_rating_container" style="width: '+(_max*10)+'px">';
		html+='<div class="uform_rating_selected" style="width: '+_width+'%"></div>';

		if(_style=='stars'){
			// tipo estrela
			html+='<div>';
			var _i;
			var _m = _input.max;
			for(_i=_m;_i>0;_i--){
				var _style = 'width:'+(_i*10)+'px;cursor: default;';	
				html+='<div class="uform_rating_starhit" style="'+_style+'"></div>';
			}
			html+='</div>';
		}
		html+='</div>';
		return(html);
	}

	// constroi objeto input
	function uform_rating(_sid, _rating_properties){

		// importar objeto: propriedades
		if('object'!=typeof(_rating_properties)) _rating_properties = {};
		_rating_properties.sid = _sid;
		var _input = uform_rating_properties(_sid, _rating_properties);
		var _nid = _input.nid;

		// limpar caso atual esteja em uso
		uform_rating_clean(_nid);

		// caso objeto DOM seja informado, ele precisa existir!
		if(_input.domid=='') return(-1);
		if(!stdlib.getdom(_input.domid)) return(-2);

		// exportar objeto
		uform_rating_list[_nid]=_input; _input = false;

		// aplicar css inicial
		stdlib.css(uform_rating_list[_nid].domid, 'uform_rating uform_rating_'+uform_rating_list[_nid].style);

		// construir inputbox
		uform_rating_build(_nid);

		// sinronizar status
		//uform_rating_sync(_nid);

		return(_nid);
	}

	// constroi objeto input
	function uform_rating_reload(_xid, _obj){
		var _nid = stdlib.importxid(_xid);
		var _sid = '';
		if('object'!=typeof(uform_rating_list[_nid])) return false;
		if('object'!=typeof(_obj)) return false;
		_sid = (uform_rating_list[_nid].sid);

		// unir objeto atual com objeto novo
		var _old_obj = (uform_rating_list[_nid]);
		var _new_obj = (_old_obj);
		// adicionar novas propriedades as anteriores
		for(var _idx in _obj) _new_obj[_idx] = _obj[_idx];

		// importar objeto: propriedades
		var _input = uform_rating_properties(_sid, _new_obj);

		// limpar caso atual esteja em uso
		uform_rating_clean(_nid);

		// exportar objeto
		uform_rating_list[_nid]=_input; _input = false;

		// aplicar css inicial
		stdlib.css(uform_rating_list[_nid].domid, 'uform_rating uform_rating_'+uform_rating_list[_nid].style);

		// construir inputbox
		uform_rating_build(_nid);

		// sinronizar status
		//uform_rating_sync(_nid);

		return(_nid);
	}

	// construir input
	function uform_rating_build(_nid){
		var html = '';
		var _id = uform_rating_list[_nid].control_id;
		var _type = uform_rating_list[_nid].control_type;
		var _selected = uform_rating_list[_nid].selected_id;
		var _style = uform_rating_list[_nid].style;
		var _value =  uform_rating_list[_nid].value;
		var _max = uform_rating_list[_nid].max;
		var _css = 'uform_rating uform_rating_'+_style;

		// construir controle de votacao
		html+='<div class="uform_rating_container" style="width: '+(_max*10)+'px">';
		html+='<div class="uform_rating_selected" id="'+_selected+'" style="width: 12px"></div>';

		if(_style=='stars'){
			// tipo estrela
			
			html+='<div class="'+(uform_rating_list[_nid].enabled?'uform_rating_selection':'')+'">';
			var _i;
			var _m = uform_rating_list[_nid].max;
			for(_i=_m;_i>0;_i--){
				var _css = 'uform_rating_starhit';
				var _style = 'width:'+(_i*10)+'px;';
				var _onclick = '';
				
				// desativado
				if(!uform_rating_list[_nid].enabled) _style+='cursor: default;';
				
				html+='<div class="'+_css+'" style="'+_style+'" title="'+_i+' / 10"';
				if(uform_rating_list[_nid].enabled){
					html+=' onclick="uform_rating_click('+_nid+','+_i+');"';
				}
				html+='></div>';
			}
			html+='</div>';
		}
		html+='</div>';

		// criar componentes html
		stdlib.set_html(uform_rating_list[_nid].domid, html);

		// colocar valor inicial
		uform_rating_set(_nid, uform_rating_list[_nid].value);

	}

	// sincronizar valor armazenado com componente visivel
	function uform_rating_sync(_nid){
		var _value = stdlib.tofloat(uform_rating_list[_nid].value);
		var _max = stdlib.tofloat(uform_rating_list[_nid].max);
		if(uform_rating_list[_nid].style=='stars'){	
			// calcular distancia percentual
			/*
			100%  = _max
			x% = _value
			
			x = 100*_value / max
			*/
			var _w = (100 * _value) / _max;
			stdlib.style(uform_rating_list[_nid].selected_id, {width: _w+'%'});
		}
		
	}

	// click do usuario
	function uform_rating_click(_nid, _value){
		uform_rating_set(_nid, _value);
		// evento onchange do programador
		if('function'==typeof(uform_rating_list[_nid].onchange)){
			uform_rating_list[_nid].onchange(_nid, uform_rating_list[_nid].value);
		}
		// evento onchange do uform mestre
		if('function'==typeof(uform_rating_list[_nid].onformchange)){
			uform_rating_list[_nid].onformchange(_nid, uform_rating_list[_nid].value);
		}

	}

	// obter valor
	function uform_rating_get(xid){
		var _nid = stdlib.importxid(xid);
		return(stdlib.tofloat(uform_rating_list[_nid].value));
	}
	
	// alterar valor
	function uform_rating_set(_xid, _value, _first){
		var _nid = stdlib.importxid(_xid);
		if('boolean'!=typeof(_first)) _first = false;

		_value = stdlib.tofloat(_value);
		if(_value < uform_rating_list[_nid].min) _value = uform_rating_list[_nid].min;
		if(_value > uform_rating_list[_nid].max) _value = uform_rating_list[_nid].max;
		
		// salvar no objeto
		uform_rating_list[_nid].value = _value;

		// alterar estilo para adequar ao valor selecionado
		uform_rating_sync(_nid);
		
		// exportar valor
		if(stdlib.getdom(uform_rating_list[_nid].setid)){
			stdlib.setvalue(uform_rating_list[_nid].setid, _value);
		}
		
	}

	// propriedades de um objeto input
	function uform_rating_properties(_sid, _input_object){
		var _rt_obj = {
			// id do texbox interno
			control_id: '',
			// estilo - stars
			style: 'stars',
			// dom de instalacao
			domid: false,
			setid: false,					// id do objeto INPUT onde o valor será armazenado
			enabled: true,					// ativo/desativo, ativo permite alteracao
			max: 10,						// nota maxima
			min: 0,							// nota minima
			value: 0,						// valor incial
			// captura de eventos
			onchange: false,				// alterar o valor de um dos inputs
			onformchange: false				// onchange do uform mestre
		};

		// importar propriedades do parametro
		if('object'==typeof(_input_object)) for(var _kx in _input_object) _rt_obj[_kx]=_input_object[_kx];
		_rt_obj.value = stdlib.tofloat(_rt_obj.value);

		// completar SID
		_rt_obj.sid = _sid;
		_rt_obj.nid = stdlib.str2number(_rt_obj.sid);
		if(!_rt_obj.domid) _rt_obj.domid = _sid;
		_rt_obj.control_id = _sid+'_input';
		_rt_obj.selected_id = _sid+'_selected';

		//if(_rt_obj.style!='stars') _rt_obj.style = 'stars';
		// travar estilo unico
		_rt_obj.style = 'stars';
		
		if(_rt_obj.style=='stars'){
			if(_rt_obj.value>_rt_obj.max) _rt_obj.value = _rt_obj.max;
			if(_rt_obj.value<_rt_obj.min) _rt_obj.value = _rt_obj.min;
		}

		return(_rt_obj);
	}

	// manutençao, destruir slots inutilizados
	function uform_rating_clean(){
		var _nid;
		var _e = 0; // contador de componentes ativos
		for(_nid in uform_rating_list){
			if('object'!=typeof(uform_rating_list[_nid])) continue;
			// componente com domid inexistente
			if(!stdlib.getdom(uform_rating_list[_nid].domid)){
				uform_rating_list[_nid] = false;
				continue;
			}
			_e++;
		}
		// nenhum componente valido na lista, reseta-la
		if(!_e) uform_rating_list = {};
	}

	// destruir input
	function uform_rating_destroy(_xid){
		var _nid = stdlib.importxid(_xid);

		if('object'!=typeof(uform_rating_list[_nid])) return false;
		if(stdlib.getdom(uform_rating_list[_nid].domid)){
			// destruir
			stdlib.domdelete(uform_rating_list[_nid].control_id);
			stdlib.domdelete(uform_rating_list[_nid].selected_id);
			stdlib.css(uform_rating_list[_nid].domid, '');
			stdlib.style(uform_rating_list[_nid].domid, '');
		}

		uform_rating_list[_nid] = false;
		uform_rating_clean();
		return true;
	}
