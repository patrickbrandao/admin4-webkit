
	// construir input
	function uform_input_build(_nid){	
		var html = '';
		var _id = uform_input_list[_nid].control_id;
		var _err_id = uform_input_list[_nid].error_id;
		var _spn_id = uform_input_list[_nid].spinner_id;
		var _auto_id = uform_input_list[_nid].auto_id;
		var _type = uform_input_list[_nid].control_type;
		var _fontsize = uform_input_list[_nid].fontsize;
		var _style = '';
		var _v =  uform_input_list[_nid].validation;

		// css para suporte a icone
		var _css = 'uform_input_'+_type;
		if(uform_input_list[_nid].icon!='') _css += ' uform_inputbox_icon '+stdlib.icon_class(uform_input_list[_nid].icon, uform_input_list[_nid].icon_prefix);
		if(uform_input_list[_nid].type=='date') _css += ' uform_inputbox_date';

		// propriedades de tipo text
		var _adds = '';
		if('object'==typeof(_v) && (_type=='text'||_type=='password'))
			if(_v.max) _adds += ' maxlength="'+_v.max+'"';

		// tipo textarea
		if(_type=='textarea'){
			if(uform_input_list[_nid].width) _style += 'width: '+stdlib.parse_style_size(uform_input_list[_nid].width)+';';
			if(uform_input_list[_nid].height) _style += 'height: '+stdlib.parse_style_size(uform_input_list[_nid].height)+';';
			if(!uform_input_list[_nid].resize) _style += 'resize: none;';
		}else if(_fontsize > -1){
			// permitir personalizar inputbox quando houver definicao do tamanho da fonte
			_style  = 'width: '+stdlib.parse_style_size(uform_input_list[_nid].width)+';';
			_style += 'height: '+stdlib.parse_style_size(uform_input_list[_nid].height)+';';
			_style += 'font-size: '+_fontsize+'px;';
		}

		// alinhamento
		_css += ' uform_textalign_'+uform_input_list[_nid].align;
		//stdlib.logit(uform_input_list[_nid].sid+" == "+_css);
		
		// estilo personalizado
		if('string'==typeof(uform_input_list[_nid]._style) && uform_input_list[_nid]._style!='')_style+=uform_input_list[_nid]._style;
		
		// mensagem de input vazio
		if(uform_input_list[_nid].placeholder!='') _adds += ' placeholder="'+uform_input_list[_nid].placeholder+'"';
		
		// somente leitura
		if(uform_input_list[_nid].readonly) _adds += ' readonly="readonly"';

		// desativado
		if(!uform_input_list[_nid].enabled) _adds += ' disabled="disabled"';		
		
		var _ev = '';
		for(var _xev in uform_input_events){
			var _xevn = uform_input_events[_xev];
			_ev += ' ';
			_ev += _xevn+'="';
			//if(_xevn=='onkeypress') continue;
			if(_xevn=='onkeypress' || _xevn=='onkeydown') _ev+='return ';
			_ev += 'uform_input_event('+_nid+','+_xev+',this, event)"';
		}

// start control
		html+='<span class="uform_control">';
		//stdlib.debug("Type: "+_type, true);
		
		if(_type=='textarea'){
			html+='<textarea '+_ev+' id="'+_id+'" name="'+_id+'" style="'+_style+'" class="'+_css+'"'+_adds+'>'+stdlib.htmlentities(uform_input_list[_nid].value)+'</textarea>';
		}else{
			
			// ajustes html5
			if(uform_input_list[_nid].spinner && _type=='text'){
				if('object'==typeof(_v)){
					if(_v.max) _adds += ' max="'+_v.max+'"';
					if(_v.min) _adds += ' min="'+_v.min+'"';
					if(_v.step) _adds += ' step="'+_v.step+'"';
				}
				_type = 'number';
			}
			
			
			html+='<input '+_ev+' type="'+_type+'" id="'+_id+'" name="'+_id+'" value="'+stdlib.htmlentities(uform_input_list[_nid].value)+'" class="'+_css+'"'+_adds+' style="'+_style+'">';
		}
		//html+='<div class="uform_erricon" id="'+_err_id+'"></div>';
		//html+='<div class="uform_erricon" onclick="uform_input_event('+_nid+', 2, stdlib.getdom('+"'"+_id+"'"+'), false)" id="'+_err_id+'"></div>';
		
		// icone de erro na validacao
		html+='<div class="uform_erricon" onclick="stdlib.setfocus('+"'"+_id+"'"+');" id="'+_err_id+'"></div>';
		
		// spinner numerico
		/*
		FALTA
		if(uform_input_list[_nid].spinner==2){
			html += '<div class="uform_spinner" id="'+_err_id+'">';
				html += '<div class="uform_spinner_up" onclick="stdlib.logit(\'spinner event UP!\');"></div>';
				html += '<div class="uform_spinner_down" onclick="stdlib.logit(\'spinner event DOWN!\');"></div>';
			html += '</div>';
		}
		*/

		// espaco para autoselect
		if('object'==typeof(uform_input_list[_nid].autocomplete)){
			//stdlib.logit("Auto complete ON");
			html+='<div class="uform_input_autocomplete" id="'+_auto_id+'" style="display: none;';

			// impor tamanhos ao menu de selecao
			if(uform_input_list[_nid].autocomplete.max_width) html+= 'max-width:'+uform_input_list[_nid].autocomplete.max_width+'px;';
			if(uform_input_list[_nid].autocomplete.width) html+= 'width:'+uform_input_list[_nid].autocomplete.width+'px;';
			if(uform_input_list[_nid].autocomplete.height)html+= 'height:'+uform_input_list[_nid].autocomplete.height+'px;';
			
			// respeitar tamanho minimo igualando tamanho do input
			if(uform_input_list[_nid].width)html+='min-width:'+uform_input_list[_nid].width+'px;';
			
			html+='">';

			//var c=0;
			//var m=stdlib.rrandom(2,10);
			//while(c++<m) html+='<div><b>O rato</b> roeu a roupa</div>';
			html+='</div>';
//		}else{
//			stdlib.logit("Auto complete disabled");
		}

// end control
		html+='</span>';

		// criar componentes html
		stdlib.set_html(uform_input_list[_nid].domid, html);

	}


