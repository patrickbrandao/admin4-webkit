
	// funcao principal de criacao de janela
	function jitem(_sid, _input_options){

		// instalar jitem nos eventos do navegador caso nao esteja instalado
		jitem_install();

		//stdlib.logit('[jitem()] 0 - nid='+_nid+' width='+_input_options['width']+' height='+_input_options['height']);

		// importar objeto: propriedades
		var _jitem = jitem_properties(_sid, _input_options);
		var _nid = _jitem.nid;
	
		//stdlib.logit('[jitem()] A - nid='+_nid+' offset_width='+_jitem['offset_width']+' offset_height='+_jitem['offset_height']);
		//stdlib.logit('[jitem()] A - nid='+_nid+' width='+_jitem['width']+' height='+_jitem['height']);

		// caso sid tenha sido reescrito
		_sid = _jitem.sid;

		// verificar existencia
		_jitem._exist = jitem_exist(_sid);

		//stdlib.logit('[jitem()] B - nid='+_nid+' offset_width='+_jitem['offset_width']+' offset_height='+_jitem['offset_height']);
		//stdlib.logit('[jitem()] B - nid='+_nid+' width='+_jitem['width']+' height='+_jitem['height']);

		// nao criar, foco apenas
		if(_jitem._exist){
			if(_jitem.reload) jitem_reload(_sid, _jitem); //--else jitem_setfocus(_nid);
			return _nid;
		}


		//stdlib.logit('[jitem()] C1 - nid='+_nid+' offset_width='+_jitem['offset_width']+' offset_height='+_jitem['offset_height']);

		// exportar objeto para lista de componentes tipo WIDE
		jitem_list[_nid]=_jitem; // _jitem = false;

		//stdlib.logit('[jitem()] C2 - nid='+_nid+' jitem_list[_nid]._top='+jitem_list[_nid]._top+'/'+_jitem._top+' jitem_list[_nid]._left='+jitem_list[_nid]._left+'/'+_jitem._left);


		// criar div do menu
		var _body = document.getElementsByTagName('body')[0];
		var _xdiv = document.createElement('div');

		// suporte a drag-and-drop 
		var drag_flag='';
		if(jitem_list[_nid].drag) drag_flag=' dragable ' + _nid;

		// suporte a selecao de texto
		var select_flag='';
		if(!jitem_list[_nid].selectable) select_flag=' blockselect';

		// criar tag e colocar html nela ou preencher janela existente
		var _jitem_style = '';

		// inserir html da janela ja com medidas e posicoes preparadas, variaveis novas na lista
		_xdiv.innerHTML = jitem_create_xwindow(_nid);

		//stdlib.logit('[jitem()] C3 - nid='+_nid+' jitem_list[_nid]._top='+jitem_list[_nid]._top+'/'+_jitem._top+' jitem_list[_nid]._left='+jitem_list[_nid]._left+'/'+_jitem._left);

		_jitem_style += "left:" + jitem_list[_nid]._left + "px;";
		_jitem_style += "top:" + jitem_list[_nid]._top + "px;";
		_jitem_style += "width:" + (jitem_list[_nid].width + jitem_list[_nid].offset_width) + "px;";
		_jitem_style += "height:" + (jitem_list[_nid].height + jitem_list[_nid].offset_height) + "px;";

		// Jogar nova janela 1z acima
		jitem_global.z++;
		_jitem_style += "z-index:" + jitem_global.z + ";";

		// Estilo adicional do programador
		_jitem_style += jitem_list[_nid].wstyle + ";";

		// preencher atributos
		_xdiv.setAttribute('id', _sid);
		_xdiv.setAttribute('style', _jitem_style);
		_xdiv.setAttribute('class', 'jitem jitem_'+jitem_list[_nid].style+' jitem_enabled jitem_id_'+_nid+' '+drag_flag+select_flag);

		// preencher eventos
		//_xdiv.setAttribute("onmousedown", "jitem_setfocus(" + _nid + ");return false;");
		_xdiv.onmousedown = function(){ jitem_start_drag(_nid); };

		// afiliar janela a DOM jitem
		_body.appendChild(_xdiv);

		// jogar foco sobre outras janelas
		jitem_setfocus(_nid);

		//stdlib.logit('[jitem()] D - nid='+_nid+' jitem_list[_nid]._top='+jitem_list[_nid]._top+' jitem_list[_nid]._left='+jitem_list[_nid]._left);

		// carregar conteudo
		//stdlib.logit("LOADMETHOD="+jitem_list[_nid].loadmethod);
		jitem_reload(_nid, false);

		//stdlib.logit('[jitem()] E - nid='+_nid+' jitem_list[_nid]._top='+jitem_list[_nid]._top+' jitem_list[_nid]._left='+jitem_list[_nid]._left);

		return(_nid);
	
	}


	// Obter objeto do componente
	function jitem_component_get(_nid){
		if('object'==typeof(jitem_list[_nid])) return jitem_list[_nid];
		return false;
	}


	// Reiniciar lista vazia na ausencia de componentes
	function jitem_cleanup(_nid){
		if(!stdlib.objcountobj(jitem_list)) jitem_list = {};
	}

	// Limpar registro do componente
	function jitem_clean(_nid){
		if('undefined'!=typeof(jitem_list[_nid])) jitem_list[_nid] = false;
	}


	// instalar WIDE nos eventos do navegador
	function jitem_install(){
		if(!jitem_global._installed){
			jitem_global._installed=true;
			// capturar movimentos do mouse via stdlib_mouse
			stdlib_mouse.slots_move[3] = jitem_mousemove;
			stdlib_mouse.slots_down[3] = jitem_mousedown;
			stdlib_mouse.slots_up[3] = jitem_mouseup;
		}
	}

	// Retornar propriedade especifica do componente jitem
	function jitem_var(_xid, _propertie_name){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'jitem')) return false;
		if(!cm_checkup(_nid, 'jitem')) return false;
		var _obj = jitem_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		var _propertie_value = (_obj[_propertie_name]);
		return _propertie_value;
	}

	// Retornar objeto de configuracao da jitem
	function jitem_obj(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'jitem')) return false;
		if(!cm_checkup(_nid, 'jitem')) return false;
		var _obj = jitem_list[_nid];
		return _obj;
	}

	// Definir propriedade da jitem
	function jitem_set(_xid, _replace_config){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'jitem')) return false;
		if(!cm_checkup(_nid, 'jitem')) return false;
		if('object'!=typeof(_replace_config)) return false;
		for(var _idx in _replace_config) jitem_list[_nid][_idx] = (_replace_config[_idx]);
		return true;
	}

	// recarregar conteudo da janela
	function jitem_reload(_xid, _replace_config){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		
		if(cm_engine_autoclean(_nid, 'jitem')){
			//stdlib.logit("cm_engine_autoclean MATCH");
			return false;
		}
		if(!cm_checkup(_nid, 'jitem')){
			//stdlib.logit("cm_checkup MATCH");
			return false;
		}

		// reposicao de parametros
		//if('object'==typeof(_replace_config)){
		var _ridx;
		if(typeof(_replace_config)=='object'){
			for(_ridx in _replace_config) jitem_list[_nid][_ridx] = _replace_config[_ridx];
		}

		// carregar metodo
		var _call_onload = false; // executar on-load agora de uma vez!?
		var _call_onbuild = false; // executar on-build agora de uma vez!?
		switch(jitem_list[_nid].loadmethod){
			case 'iframe':
			case 'i':
			case 'url':
				jitem_list[_nid].loadmethod = 'iframe';
				stdlib.set_html(jitem_list[_nid].domid, '<iframe frameborder="0" height="100%" width="100%" hspace="0" marginheight="0" marginwidth="0" scrolling="auto" vspace="0" src="' + jitem_list[_nid].url + '"></iframe>');
				_call_onload = true;
				_call_onbuild = true;
				break;

			case 'xhr':
			case 'x':
			case 'ajah':
			case 'http':
				// anexar motor a janela - Text/Js
				jitem_list[_nid].loadmethod = 'xhr';
				jitem_list[_nid].agent = 'jitem';
				cm_engine_play(_nid, 'jitem');
				break;

			case 'html': case 'htm': case 'text': case 'txt':
			default:
				jitem_list[_nid].loadmethod = 'html';

				// html estatico sempre setado
				stdlib.set_html(jitem_list[_nid].domid, jitem_list[_nid].html);
				_call_onload = true;
				_call_onbuild = true;
				break;
		}
		// onload em modo html
		if(_call_onload && 'function'==typeof(jitem_list[_nid].onload)) jitem_list[_nid].onload(_nid);
			//jitem_event(_nid, 'onload');

		// onbuild em modo html
		if(_call_onbuild && !jitem_list[_nid].builded){
			jitem_list[_nid].builded = true;
			if('function'==typeof(jitem_list[_nid].onbuild)) jitem_list[_nid].onbuild(_nid);
		}
		return(true);
	}

	// funcao que processa retorno remoto
	function jitem_reply(_nid){
		if('object'!=typeof(jitem_list[_nid])) return;
		if(!jitem_list[_nid].builded){
			jitem_list[_nid].builded = true;
			cm_event(_nid, 'jitem', 'onbuild');
			//jitem_event(_nid, 'onbuild');
		}
	}

	







