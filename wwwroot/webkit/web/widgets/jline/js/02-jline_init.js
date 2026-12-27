
	// funcao principal de criacao de janela
	function jline(_sid, _input_options){

		// importar objeto: propriedades
		var _jline = jline_properties(_sid, _input_options);
		var _nid = _jline.nid;
		// caso sid tenha sido reescrito
		_sid = _jline.sid;

		// verificar existencia
		_jline._exist = jline_exist(_sid);

		// nao criar, foco apenas
		if(_jline._exist){
			if(_jline.reload) jline_reload(_sid, _jline); //--else jline_setfocus(_nid);
			return _nid;
		}

		// exportar objeto para lista de componentes tipo WIDE
		jline_list[_nid]=_jline; // _jline = false;

		// construir objeto palco
		jline_build(_nid);

		return(_nid);

	}

	// Obter objeto do componente
	function jline_component_get(_nid){
		if('object'==typeof(jline_list[_nid])) return jline_list[_nid];
		return false;
	}

	// Reiniciar lista vazia na ausencia de componentes
	function jline_cleanup(_nid){
		if(!stdlib.objcountobj(jline_list)) jline_list = {};
	}

	// Limpar registro do componente
	function jline_clean(_nid){
		if('undefined'!=typeof(jline_list[_nid])) jline_list[_nid] = false;
	}


	// garantir objeto svg
	function jline_build(_nid){
		if(typeof(jline_list[_nid])!='object') return 0;

		// importar objeto: propriedades
		var _jline = jline_list[_nid];

		// id do objeto principal
		var _sid = jline_list[_nid].sid;

		// verificar existencia
		var _exist = jline_exist(_sid);

		// Objeto existe?
		var _xsvg = document.getElementById(_sid);
		var _exist = _xsvg ? 1 : 0;
		if(!_exist){
			// nao existe, criar
			//_xsvg = document.createElement('svg');
			_xsvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
			_xsvg.setAttribute('id', _sid);
		}

		var _jline_style = '';
		_jline_style += "left:" + jline_list[_nid]._left + "px;";
		_jline_style += "top:" + jline_list[_nid]._top + "px;";
		//_jline_style += "width:" + (jline_list[_nid].width + jline_list[_nid].offset_width) + "px;";
		//_jline_style += "height:" + (jline_list[_nid].height + jline_list[_nid].offset_height) + "px;";
		_jline_style += "width:100%;";
		_jline_style += "height:100%;";
		_jline_style += "z-index:" + jline_list[_nid].z + ";";

		// Estilo adicional do programador
		if(jline_list[_nid].wstyle!='') _jline_style += jline_list[_nid].wstyle + ";";

		// preencher atributos
		_xsvg.setAttribute('style', _jline_style);
		_xsvg.setAttribute('class', 'jline jline_'+jline_list[_nid].style+' jline_id_'+_nid);

		// Objeto novo, adicionar a body
		if(!_exist){
			// criar div do menu
			var _body = document.getElementsByTagName('body')[0];
			// afiliar janela a DOM jline
			_body.appendChild(_xsvg);
		}

		// construir linha
		jline_build_line(_nid);

		// construir label
		jline_build_label(_nid);

		return(_nid);

	}

	// Construir linha
	function jline_build_line(_nid){
		if(typeof(jline_list[_nid])!='object') return 0;
		//var _jline = jline_list[_nid];
		var _sid = jline_list[_nid].sid;
		var _xsvg = document.getElementById(_sid);
		if(!_xsvg) return;

		// stdlib.logit("["+_nid+"] build "+_jline.type);
		// tipo de linha
		switch(jline_list[_nid].type){
			case 1:
				// linha de dois pontos
				var _sline = document.getElementById(jline_list[_nid].line_id);
				var _exist = _sline ? 1 : 0;
				if(!_exist){
					_sline = document.createElementNS('http://www.w3.org/2000/svg', 'line');
					_sline.setAttribute('id', jline_list[_nid].line_id);
					_sline.setAttribute('class', 'jline_line1');
				}
				_sline.setAttribute('x1', jline_list[_nid].x1);
				_sline.setAttribute('y1', jline_list[_nid].y1);
				_sline.setAttribute('x2', jline_list[_nid].x2);
				_sline.setAttribute('y2', jline_list[_nid].y2);
				_sline.setAttribute("stroke-width", jline_list[_nid].width);
				_sline.setAttribute("stroke-linecap", jline_list[_nid].linecap);
				_sline.setAttribute("stroke-dasharray", jline_list[_nid].dasharray);
				_sline.setAttribute("stroke-dashoffset", 1);
				_sline.setAttribute("stroke", jline_list[_nid].color);
				if(!_exist) _xsvg.appendChild(_sline);

				// animacao de linha simples
				//- limpar intervalo atual
				if(jline_list[_nid].timer0) window.clearInterval(jline_list[_nid].timer0);
				// definir intervalo
				if(jline_list[_nid].flowrate > 0 && jline_list[_nid].flowint){
					var _fnc = eval("(function(){ var _s = document.getElementById('"+jline_list[_nid].line_id+"'); var _v = _s.style.strokeDashoffset; _v-="+jline_list[_nid].flowrate+"; _s.style.strokeDashoffset = _v; })");
					jline_list[_nid].timer0 = window.setInterval(_fnc, jline_list[_nid].flowint);
				}
				break;
		}
		return;
	}

	// Preencher label de valor da linha
	function jline_build_label(_nid){
		if(typeof(jline_list[_nid])!='object') return 0;

		var _xsvg = document.getElementById(jline_list[_nid].sid);
		if(!_xsvg) return;

		switch(jline_list[_nid].type){
			case 1:
				// - <rect x="20" y="20" width="170" height="28" style="fill: none; stroke-width: 2; stroke: rgb(0, 0, 0);"></rect>

				// label simples
				var _label = stdlib.trim(jline_list[_nid].label);

				// colocar no meio da linha
				// X
				var _max_x = stdlib.max(jline_list[_nid].x1,  jline_list[_nid].x2);
				var _min_x = stdlib.min(jline_list[_nid].x1,  jline_list[_nid].x2);
				var _dif_x = _max_x - _min_x;
				// Y
				var _max_y = stdlib.max(jline_list[_nid].y1,  jline_list[_nid].y2);
				var _min_y = stdlib.min(jline_list[_nid].y1,  jline_list[_nid].y2);
				var _dif_y = _max_y - _min_y;

				var _label_x = _min_x + _dif_x/2 - 20; // 20 de offset pela largura do label
				var _label_y = _min_y + _dif_y/2 + 5;  // 5 de offset pela altura do label

				stdlib.set_html('info', "build_label "+jline_list[_nid].type+' label '+_label+' _max_x='+_max_x+' _min_x='+_min_x+' _dif_x='+_dif_x+' _max_y='+_max_y+' _min_y='+_min_y+' _dif_y='+_dif_y+' == _label_x='+_label_x+' _label_y='+_label_y);


				var _tlabel = document.getElementById(jline_list[_nid].label_id);
				var _exist = _tlabel ? 1 : 0;
				if(_label==''){
					// sem label, deletar se existir
					if(_exist) stdlib.domdelete(jline_list[_nid].label_id);
				}else{
					// com label, sincronizar
					if(!_exist){
						_tlabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
						_tlabel.setAttribute('id', jline_list[_nid].label_id);
						_tlabel.setAttribute('class', 'jline_text');
					}
					_tlabel.setAttribute('fill', jline_list[_nid].label_color);
					_tlabel.setAttribute('stroke', jline_list[_nid].label_color);
					_tlabel.setAttribute('style', 'font-size: '+jline_list[_nid].label_size+'px; font-family: '+jline_list[_nid].label_family+';');
					_tlabel.setAttribute("stroke-width", 1);
					//_tlabel.setAttribute('x', jline_list[_nid].x1);
					//_tlabel.setAttribute('y', jline_list[_nid].y1);
					_tlabel.setAttribute('x', _label_x);
					_tlabel.setAttribute('y', _label_y);
					_tlabel.innerHTML = _label;
					if(!_exist) _xsvg.appendChild(_tlabel);
				}
				break;
		}
		
	}


	// Obter propriedade
	function jline_get(_xid, _prop_name){
		var _vle = false;
		var _nid = _nid = stdlib.importxid(_xid);
		if(typeof(jline_list[_nid])!='object') return _vle;
		if(typeof(jline_list[_nid][_prop_name])!='undefined') _vle = jline_list[_nid][_prop_name];
		return _vle;
	}

	// Definir propriedade da jline
	function jline_set(_xid, _replace_config){
		var _nid = _nid = stdlib.importxid(_xid);
		if(typeof(jline_list[_nid])!='object') return false;
		if('object'!=typeof(_replace_config)) return false;
		for(var _idx in _replace_config) jline_list[_nid][_idx] = (_replace_config[_idx]);
		jline_build_line(_nid);
		return true;
	}

	// Acionar edicao da linha
	// action: 1=iniciar, 0=desligar
	function jline_edit(_xid, _action){
		var _nid = _nid = stdlib.importxid(_xid);
		if(typeof(jline_list[_nid])!='object') return false;

		// modo linha simples
		switch(jline_list[_nid].type){
			case 1:
				if(_action){
					// Primeira ponta
					var _x1 = jline_list[_nid].x1;
					var _y1 = jline_list[_nid].y1;
					jitem('jline_edit_p1_'+_nid, {
						store: { jline_nid: _nid },
						x: _x1 - 15,
						y: _y1 - 15,
						style: 'circle',
						wstyle: 'border: 2px solid #ddd; background-color: rgba(255,255,255,0.1);',
						width: 30,
						height: 30,
						scroll: false,
						onmove: function(_nid, _x, _y){
							var _jline_nid = jitem_store(_nid, 'jline_nid');
							//stdlib.set_html('info', "jline "+_jline_nid+": pos1: moving "+_nid+" to "+_x+"/"+_y);
							jline_set(_jline_nid, {x1: _x+15, y1: _y+15});
							jline_build_label(_jline_nid);
						},
						onmoved: function(_nid, _x, _y){
							var _jline_nid = jitem_store(_nid, 'jline_nid');
							// evento onchange da linha
							jline_event(_jline_nid, 'onchange');
							//stdlib.set_html('info', "jline "+_jline_nid+": pos1: moved "+_nid+" to "+_x+"/"+_y);
						}
					});

					// Segunda ponta
					var _x2 = jline_list[_nid].x2;
					var _y2 = jline_list[_nid].y2;
					jitem('jline_edit_p2_'+_nid, {
						store: { jline_nid: _nid },
						x: _x2 - 15,
						y: _y2 - 15,
						style: 'circle',
						wstyle: 'border: 2px solid #ddd; background-color: rgba(255,255,255,0.1);',
						width: 30,
						height: 30,
						scroll: false,
						onmove: function(_nid, _x, _y){
							var _jline_nid = jitem_store(_nid, 'jline_nid');
							//stdlib.set_html('info', "jline "+_jline_nid+": pos2: moving "+_nid+" to "+_x+"/"+_y);
							jline_set(_jline_nid, {x2: _x+15, y2: _y+15});
							jline_build_label(_jline_nid);
						},
						onmoved: function(_nid, _x, _y){
							var _jline_nid = jitem_store(_nid, 'jline_nid');
							jline_event(_jline_nid, 'onchange');
							//stdlib.set_html('info', "jline "+_jline_nid+": pos2: moved "+_nid+" to "+_x+"/"+_y);
						},

					});
				}else{
					// fechar jitem de edicao
					jitem_destroy('jline_edit_p1_'+_nid);
					jitem_destroy('jline_edit_p2_'+_nid);
				}
				break;
		}


	}


/*



*/






	// antigo -----------------------------------------------

	function jline_exist(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(typeof(jline_list[_nid])!='object') return(0);
		var _sid = jline_list[_nid].sid;
		if(document.getElementById(_sid)) return(1);
		return(0);
	}

	// Retornar propriedade especifica do componente jline
	function jline_var(_xid, _propertie_name){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'jline')) return false;
		if(!cm_checkup(_nid, 'jline')) return false;
		var _obj = jline_list[_nid];
		if('undefined'==typeof(_obj[_propertie_name])) return false;
		var _propertie_value = (_obj[_propertie_name]);
		return _propertie_value;
	}

	// Retornar objeto de configuracao da jline
	function jline_obj(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(cm_engine_autoclean(_nid, 'jline')) return false;
		if(!cm_checkup(_nid, 'jline')) return false;
		var _obj = jline_list[_nid];
		return _obj;
	}


	// recarregar conteudo da janela
	function jline_reload(_xid, _replace_config){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		
		if(cm_engine_autoclean(_nid, 'jline')){
			//stdlib.logit("cm_engine_autoclean MATCH");
			return false;
		}
		if(!cm_checkup(_nid, 'jline')){
			//stdlib.logit("cm_checkup MATCH");
			return false;
		}

		// reposicao de parametros
		//if('object'==typeof(_replace_config)){
		var _ridx;
		if(typeof(_replace_config)=='object'){
			for(_ridx in _replace_config) jline_list[_nid][_ridx] = _replace_config[_ridx];
		}

		// carregar metodo
		var _call_onload = false; // executar on-load agora de uma vez!?
		var _call_onbuild = false; // executar on-build agora de uma vez!?
		switch(jline_list[_nid].loadmethod){
			case 'json':
			case 'xhr':
			case 'x':
			case 'ajah':
			case 'http':
				// anexar motor a janela - Text/Js
				jline_list[_nid].loadmethod = 'xhr';
				jline_list[_nid].agent = 'jline';
				cm_engine_play(_nid, 'jline');
				break;

			case 'html': case 'htm': case 'text': case 'txt':
			default:
				jline_list[_nid].loadmethod = 'html';
				break;
		}
		// onload em modo html
		if(_call_onload && 'function'==typeof(jline_list[_nid].onload)) jline_list[_nid].onload(_nid);
			//jline_event(_nid, 'onload');

		// onbuild em modo html
		if(_call_onbuild && !jline_list[_nid].builded){
			jline_list[_nid].builded = true;
			if('function'==typeof(jline_list[_nid].onbuild)) jline_list[_nid].onbuild(_nid);
		}
		return(true);
	}

	// funcao que processa retorno remoto
	function jline_reply(_nid){
		if('object'!=typeof(jline_list[_nid])) return;
		if(!jline_list[_nid].builded){
			jline_list[_nid].builded = true;
			cm_event(_nid, 'jline', 'onbuild');
		}
	}


