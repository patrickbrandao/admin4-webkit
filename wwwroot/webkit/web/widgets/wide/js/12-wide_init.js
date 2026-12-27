
	// funcao principal de criacao de janela
	function wide(_sid, _input_options){

		// instalar wide nos eventos do navegador caso nao esteja instalado
		wide_install();

		//stdlib.logit('[wide()] 0 - nid='+_nid+' width='+_input_options['width']+' height='+_input_options['height']);
	
		// reescrita de parametros que sao preenchidos para tamanhos com porcentagens
		_input_options = wide_sizeize(_input_options);

		//stdlib.logit('[wide()] 1 - nid='+_nid+' width='+_input_options['width']+' height='+_input_options['height']);

		// importar objeto: propriedades
		var _wide = wide_properties(_sid, _input_options);
		var _nid = _wide.nid;
	
		//stdlib.logit('[wide()] A - nid='+_nid+' offset_width='+_wide['offset_width']+' offset_height='+_wide['offset_height']);
		//stdlib.logit('[wide()] A - nid='+_nid+' width='+_wide['width']+' height='+_wide['height']);

		// caso sid tenha sido reescrito
		_sid = _wide.sid;

		// verificar existencia
		_wide._exist = wide_exist(_sid);

		//stdlib.logit('[wide()] B - nid='+_nid+' offset_width='+_wide['offset_width']+' offset_height='+_wide['offset_height']);
		//stdlib.logit('[wide()] B - nid='+_nid+' width='+_wide['width']+' height='+_wide['height']);

		// nao criar, foco apenas
		if(_wide._exist){
			if(_wide.reload) wide_reload(_sid, _wide); else wide_setfocus(_nid);
			return _nid;
		}


		//stdlib.logit('[wide()] C1 - nid='+_nid+' offset_width='+_wide['offset_width']+' offset_height='+_wide['offset_height']);

		// exportar objeto para lista de componentes tipo WIDE
		wide_list[_nid]=_wide; // _wide = false;

		//stdlib.logit('[wide()] C2 - nid='+_nid+' wide_list[_nid]._top='+wide_list[_nid]._top+'/'+_wide._top+' wide_list[_nid]._left='+wide_list[_nid]._left+'/'+_wide._left);


		// criar div do menu
		var _body = document.getElementsByTagName('body')[0];
		var _xdiv = document.createElement('div');


		// criar tag e colocar html nela ou preencher janela existente
		var _wide_style = '';

		// inserir html da janela ja com medidas e posicoes preparadas, variaveis novas na lista
		_xdiv.innerHTML = wide_create_xwindow(_nid);

		//stdlib.logit('[wide()] C3 - nid='+_nid+' wide_list[_nid]._top='+wide_list[_nid]._top+'/'+_wide._top+' wide_list[_nid]._left='+wide_list[_nid]._left+'/'+_wide._left);

		_wide_style += "left:" + wide_list[_nid]._left + "px;";
		_wide_style += "top:" + wide_list[_nid]._top + "px;";
		_wide_style += "width:" + (wide_list[_nid].width + wide_list[_nid].offset_width) + "px;";
		_wide_style += "height:" + (wide_list[_nid].height + wide_list[_nid].offset_height) + "px;";

		// Jogar nova janela 1z acima
		wide_global.z++;
		_wide_style += "z-index:" + wide_global.z + ";";

		// Estilo adicional do programador
		_wide_style += wide_list[_nid].wstyle + ";";

		// preencher atributos
		_xdiv.setAttribute('id', _sid);
		_xdiv.setAttribute('style', _wide_style);
		_xdiv.setAttribute('class', wide_style_class(_nid, 1));

		// preencher eventos
		//_xdiv.setAttribute("onmousedown", "wide_setfocus(" + _nid + ");return false;");
		_xdiv.onmousedown = function(){ wide_setfocus(_nid); };

		// afiliar janela a DOM wide
		_body.appendChild(_xdiv);

		// jogar foco sobre outras janelas
		wide_setfocus(_nid);

		//stdlib.logit('[wide()] D - nid='+_nid+' wide_list[_nid]._top='+wide_list[_nid]._top+' wide_list[_nid]._left='+wide_list[_nid]._left);

		// carregar conteudo
		//stdlib.logit("LOADMETHOD="+wide_list[_nid].loadmethod);
		wide_reload(_nid, false);

		//stdlib.logit('[wide()] E - nid='+_nid+' wide_list[_nid]._top='+wide_list[_nid]._top+' wide_list[_nid]._left='+wide_list[_nid]._left);

		return(_nid);
	
	}


	// Reiniciar lista vazia na ausencia de componentes
	function wide_cleanup(_nid){
		if(!stdlib.objcountobj(wide_list)) wide_list = {};
	}

	// Limpar registro do componente
	function wide_clean(_nid){
		if('undefined'!=typeof(wide_list[_nid])) wide_list[_nid] = false;
	}

	// Obter objeto do componente
	function wide_component_get(_nid){
		if('object'==typeof(wide_list[_nid])) return wide_list[_nid];
		return false;
	}

	// instalar WIDE nos eventos do navegador
	function wide_install(){
		if(!wide_global._installed){
			wide_global._installed=true;
			// capturar movimentos do mouse via stdlib_mouse
			stdlib_mouse.slots_move[1] = wide_mousemove;
			stdlib_mouse.slots_down[1] = wide_mousedown;
			stdlib_mouse.slots_up[1] = wide_mouseup;
		}
	}

	// Retornar propriedade especifica do componente wide
	function wide_var(_xid, _propertie_name){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'wide')) return false;
		if(!cm_checkup(_nid, 'wide')) return false;
		var _obj = wide_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		var _propertie_value = (_obj[_propertie_name]);
		return _propertie_value;
	}

	// Retornar objeto de configuracao da wide
	function wide_obj(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'wide')) return false;
		if(!cm_checkup(_nid, 'wide')) return false;
		var _obj = wide_list[_nid];
		return _obj;
	}

	// Definir propriedade da wide
	function wide_set(_xid, _replace_config){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'wide')) return false;
		if(!cm_checkup(_nid, 'wide')) return false;
		if('object'!=typeof(_replace_config)) return false;
		for(var _idx in _replace_config) wide_list[_nid][_idx] = (_replace_config[_idx]);
		return true;
	}

	// recarregar conteudo da janela
	function wide_reload(_xid, _replace_config){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		
		if(cm_engine_autoclean(_nid, 'wide')){
			//stdlib.logit("cm_engine_autoclean MATCH");
			return false;
		}
		if(!cm_checkup(_nid, 'wide')){
			//stdlib.logit("cm_checkup MATCH");
			return false;
		}

		// reposicao de parametros
		//if('object'==typeof(_replace_config)){
		var _ridx;
		if(typeof(_replace_config)=='object'){
			for(_ridx in _replace_config) wide_list[_nid][_ridx] = _replace_config[_ridx];
		}
		// atualizar titulo
		wide_title(_nid, wide_list[_nid].title);

		// carregar metodo
		var _call_onload = false; // executar on-load agora de uma vez!?
		var _call_onbuild = false; // executar on-build agora de uma vez!?
		switch(wide_list[_nid].loadmethod){
			case 'iframe':
			case 'i':
			case 'url':
				wide_list[_nid].loadmethod = 'iframe';
				stdlib.set_html(wide_list[_nid].domid, '<iframe frameborder="0" height="100%" width="100%" hspace="0" marginheight="0" marginwidth="0" scrolling="auto" vspace="0" src="' + wide_list[_nid].url + '"></iframe>');
				_call_onload = true;
				_call_onbuild = true;
				break;

			case 'xhr':
			case 'x':
			case 'ajah':
			case 'http':
				// anexar motor a janela - Text/Js
				wide_list[_nid].loadmethod = 'xhr';
				wide_list[_nid].agent = 'wide';
				cm_engine_play(_nid, 'wide');
				break;

			case 'html': case 'htm': case 'text': case 'txt':
			default:
				wide_list[_nid].loadmethod = 'html';

				// html estatico sempre setado
				stdlib.set_html(wide_list[_nid].domid, wide_list[_nid].html);
				_call_onload = true;
				_call_onbuild = true;
				break;
		}
		// onload em modo html
		if(_call_onload && 'function'==typeof(wide_list[_nid].onload)) wide_list[_nid].onload(_nid);
			//wide_event(_nid, 'onload');

		// onbuild em modo html
		if(_call_onbuild && !wide_list[_nid].builded){
			wide_list[_nid].builded = true;
			if('function'==typeof(wide_list[_nid].onbuild)) wide_list[_nid].onbuild(_nid);
		}
		return(true);
	}



	// funcao que processa retorno remoto
	function wide_reply(_nid){
		if('object'!=typeof(wide_list[_nid])) return;
		if(!wide_list[_nid].builded){
			wide_list[_nid].builded = true;
			cm_event(_nid, 'wide', 'onbuild');
			//wide_event(_nid, 'onbuild');
		}
	}


