


	// evento envolvendo INPUT
	_ii = 0;
	function uform_input_event(_nid, _eventid, _this, _event){
		
		// obter valor atual
		var _code = 0;
		var _chr = '';
		var _autocomplete = true;

		var _eventname;
		_eventname = uform_input_events[_eventid];
		
		/*
		var _log = false;
		// DEBUG de tipo de eventos - NAO REMOVER POIS PODE CONTER BUGS
		switch(_eventid){
			//case 0: // onblur
			//case 3: // dbl click
			//case 4: // focus
			case 5: // onkeydown
			//case 8: // mouse down
			//case 9: // mouse move
			//case 10: // mouse out
			//case 11: // mouse over
			//case 12: // mouse up
			//case 13: // select
				_log = true;
				break;	
		}
		//if(_log) stdlib.logit('['+_nid+'] BOOT eventid='+_eventid+' evname='+_eventname);
		//if(_log) stdlib.set_html('debug', stdlib.utime()+' ['+_nid+'] BOOT eventid='+_eventid+' evname='+_eventname);
		//if(_ii) window.clearTimeout(_ii);
		//_ii= window.setTimeout("stdlib.set_html('debug', '');", 4000);
		*/

		// coletar caracter digitado em eventos *key*
		var _keyevent = false;
		switch(_eventid){
			case 5: //'onkeydown'
			case 6: //'onkeypress'
			case 7: //'onkeyup'
				if(navigator.appName == "Netscape"){
					_code = parseInt(_event.which, 10);
				}else{
					_code = parseInt(_event.keyCode, 10);
				}
				_chr = stdlib.chr(_code);
				_keyevent = true;
				break;
		}
		//if(_log) stdlib.set_html('debug', stdlib.time()+' ['+_nid+'] BOOT eventid='+_eventid+' evname='+_eventname+' chr=['+_code+'/'+_chr+']');

		// detectar on esc (up e down executam)
		if(_code==27){
			var _x = 0;
			if(_eventid==5) return;
			if(_eventid==7){
				var _vle = uform_input_get(_nid, 'esc');
				// onesc do campo
				if('function'==typeof(uform_input_list[_nid].onesc))
					_x = uform_input_list[_nid].onesc(_nid, _vle);
				//-
				// onesc do form mestre
				if('function'==typeof(uform_input_list[_nid].onformesc))
					uform_input_list[_nid].onformesc(_nid, _vle);
				//-
			}
			if('boolean'==typeof(_x)) return(_x);
			return;
		}
		//if(_log) stdlib.logit(stdlib.time()+' ['+_nid+'] NEXT1 eventid='+_eventid+' evname='+_eventname);

		//if(_log) stdlib.set_html('debug', stdlib.time()+' ['+_nid+'] BOOT eventid='+_eventid+' evname='+_eventname+' chr=['+_code+'/'+_chr+']');

		// consultar autocomplete
		if('object'==typeof(uform_input_list[_nid].autocomplete)){
			var _doa = uform_input_autokey(_nid, _eventid, _code);
			// 0 - nao executar autoselect
			// 1 - executar auto select
			// 2 - nao executar autoselect e abortar digitacao da chave no input
			// 3 - executar auto select e abortar digitacao da chave no input
			// 4 - voltar ao normal ignorando menu de navegao
			switch(_doa){
				case 0: break;
				case 1: uform_input_autocomplete(_nid); break;
				case 2: return false;
				case 3: uform_input_autocomplete(_nid); return false; break;
				case 4: break;
			}			
		}
		//if(_log) stdlib.logit(stdlib.time()+' ['+_nid+'] NEXT2 eventid='+_eventid+' evname='+_eventname);

		// casos em que a tecla nao deve ser criticada
		//if(_keyevent && (_code==8||!_code)) return;
		if(_keyevent && !_code) return;
		//if(_log) stdlib.logit(stdlib.time()+' ['+_nid+'] NEXT3 eventid='+_eventid+' evname='+_eventname);
		// stdlib.logit(stdlib.time()+' ['+_nid+'] NEXT3 eventid='+_eventid+' evname='+_eventname);

		// detectar onenter (up, down e press)
		if(_code==13){
			var _x = 0;
			// permitir que onkeydown intercepte atalhos com Enter (ex: Cmd+Enter / Ctrl+Enter)
			if(_eventid==5){
				if('function'==typeof(uform_input_list[_nid].onkeydown)){
					var _kd = uform_input_list[_nid].onkeydown(_nid, uform_input_get(_nid, 'onkeydown'), _event);
					if('boolean'==typeof(_kd)) return(_kd);
				}
				return;
			}
			if(_eventid==6) return;
			// executar evento on-enter apenas no onkeyup
			if(_code==13){
				var _vle = uform_input_get(_nid, 'enter');
				// usuario apertou enter estando fora do contexo do autoselect, remove-lo
				// usar primeira opcao caso enterfirst ativo
				uform_input_auto_enter(_nid);
				
				if('function'==typeof(uform_input_list[_nid].onenter))
					_x = uform_input_list[_nid].onenter(_nid, _vle, _event);
				//-

				// onenter do form mestre
				if('function'==typeof(uform_input_list[_nid].onformenter))
					uform_input_list[_nid].onformenter(_nid, _vle, _event);
				//-
			}
			if('boolean'==typeof(_x)) return(_x);
			return;
		}

		//if(_log) stdlib.logit(stdlib.time()+' ['+_nid+'] NEXT4 eventid='+_eventid+' evname='+_eventname);

		// flag para invocar calendario do tipo date
		var _open_cal = false;
		var _do_propertie_call = false;	// invocar funcao hospedada nessa propriedade apos o switch a seguir?
		switch(_eventid){
			case 0: //'onblur',
				_do_propertie_call = true;
				break;
			case 1: //'onchange',
				// onchange do programador
				var _iv = uform_input_get(_nid);
				if('function'==typeof(uform_input_list[_nid].onchange)) uform_input_list[_nid].onchange(_nid, _iv);
				// onchange do form mestre
				if('function'==typeof(uform_input_list[_nid].onformchange)) uform_input_list[_nid].onformchange(_nid, _iv, 'onchange');
				break;
			case 2: //'onclick',
				_open_cal = true;
				_do_propertie_call = true;
				break;
			case 3: //'ondblclick',
				_do_propertie_call = true;
				break;
			case 4: //'onfocus',
				//_open_cal = true;
				uform_input_focus(_nid, false);
				_open_cal = true;
				_do_propertie_call = true;
				//if('function'==typeof(uform_input_list[_nid].onfocus)) uform_input_list[_nid].onfocus(_nid, uform_input_get(_nid, 'focus'));
				break;
			case 5: //'onkeydown',
				_open_cal = true;
				_do_propertie_call = true;
				// if('function'==typeof(uform_input_list[_nid].onkeydown)) uform_input_list[_nid].onkeydown(_nid, uform_input_get(_nid, 'kdown'), _chr);
				break;
			case 6: //'onkeypress',
				if('object'==typeof(uform_input_list[_nid].validation)){
					// verificar se caracter é permitido, 0=ok, >=1 contem o codigo de erro
					if(vlib.test_char(_chr, uform_input_list[_nid].validation)) return(false);
				}
				// evento do usuario
				if('function'==typeof(uform_input_list[_nid].onkeypress)){
					var _x = uform_input_list[_nid].onkeypress(_nid, uform_input_get(_nid, 'kpress'), _chr);
					if('boolean'==typeof(_x)) return(_x);
				}
				break;
			case 7: //'onkeyup',
			case 8: //'onmousedown',
			case 9: //'onmousemove',
			case 10: //'onmouseout',
			case 11: //'onmouseover',
			case 12: //'onmouseup',
			case 13: //'onselect'
			case 14: //'oninput'
				// consultar evento hospedado
				_do_propertie_call = true;
				//return;
				break;
		}
		if(_do_propertie_call){
			if('function'==typeof(uform_input_list[_nid][_eventname])){
				var _f = uform_input_list[_nid][_eventname];
				var _r;
				_r = _f(_nid, uform_input_get(_nid, _eventname), _event);
				//if(_log) stdlib.logit("Called ["+_eventname+"] ret="+_r);
				if('boolean'==typeof(_r)) return(_r);
			//}else{
			//	if(_log) stdlib.logit("Unknow Propertie ["+_eventname+"]");
			}
		//}else{
		//	if(_log) stdlib.logit("do propertie disabled ["+_eventname+"]");
		}

		//if(_log) stdlib.logit(stdlib.time()+' ['+_nid+'] NEXT5 eventid='+_eventid+' evname='+_eventname);

		// analise de autocomplete
		/*
		if(_autocomplete && 'object'==typeof(uform_input_list[_nid].autocomplete)){
			stdlib.logit("autocomplete _eventid="+_eventid);
			
			// obter valor do input
			if(_code>30){
				uform_input_autocomplete(_nid);
			}
		}
		//--
		*/
		
		// abrir calendario do tipo date
		if(_open_cal){
			if(uform_input_list[_nid].type=='date'){
				// evitar duplo evento seguido
				var _dif = 0;
				var _open = true;
				var _last = uform_input_list[_nid].lastcalevent;
				var _now = stdlib.utime();
				if(uform_input_list[_nid].lastcalevent){
					if(_last >= _now){
						_dif = _last - _now;
					}else{
						_dif = _now - _last;
					}
					if(_dif && _dif<50) _open = false;
				}
				// uform_input_list[_nid].lastevent
				if(_open){
					//stdlib.debug("Abrir calendario _eventid="+_eventid, true);
					var _calobj = stdlib.objcopy(uform_input_list[_nid].input_options);
					_calobj.setid = uform_input_list[_nid].control_id;
					_calobj.position = uform_input_list[_nid].control_id;
					_calobj.module = 'calendar';
					if(stdlib.nothing(_calobj.align)) _calobj.align = 'right';
					if(stdlib.nothing(_calobj.valign)) _calobj.valign = 'top';
					_calobj.domid = false;
					_calobj.inputid = _nid;

					// revalidacao ao alterar data
					_calobj.onchange=function(){
					//	stdlib.debug("onchange jsmenu", true);
					}

					jsmenu(uform_input_list[_nid].sid+"_calendar", _calobj);

				}
			}
			uform_input_list[_nid].lastcalevent = stdlib.utime();
		}

		uform_input_sync(_nid, 'event');	
		uform_input_list[_nid].lastevent = stdlib.utime();
	}


	// atualizar funcao de evento em um componente input
	function uform_input_listen(_xid, _eventid, fnc){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_input_list[_nid])) return(false);
		if('number'==typeof(_eventid) || stdlib.is_numeric(_eventid)) _eventid = stdlib.toint(_eventid);
		// funcao
		if('function'!=typeof(fnc) && 'string'==typeof(fnc)) fnc = eval("("+fnc+")");
		if('function'!=typeof(fnc)) fnc = false;
		// eventos
		switch(_eventid){
			case 1: case 'onchange':
				uform_input_list[_nid].onchange = fnc;
				break;
			case 2: case 'onclick':
			case 3: case 'ondblclick':
				uform_input_list[_nid].onclick = fnc;
				break;
			case 5: case 'onkeydown':
				uform_input_list[_nid].onkeydown = fnc;
				break;
			case 6: case 'onkeypress':
				uform_input_list[_nid].onkeypress = fnc;
				break;
			case 7: case 'onkeyup':
				uform_input_list[_nid].onkeyup = fnc;
				break;
			case 14: case 'oninput':
				uform_input_list[_nid].oninput = fnc;
				break;
			case 30: case 'onenter':
				uform_input_list[_nid].onenter = fnc;
				break;
			case 31: case 'onesc':
				uform_input_list[_nid].onesc = fnc;
				break;
			default:
				return(false);
		}
		return(true);
	}

	// sincronizar validacao e status
	function uform_input_sync(_xid, _src){

		var _nid = stdlib.importxid(_xid);

		if(!uform_input_checkup(_nid)) return(false);

		//var _value = stdlib.getvalue(uform_input_list[_nid].control_id);
		var _value = uform_input_get(_nid, 'sync');
		//stdlib.set_html('info', "Value="+_value);
		var _css = 'uform_inputbox '+uform_style_class('uform_input', uform_input_list[_nid].style);

		// validar
		var _valid = true;
		if('object'==typeof(uform_input_list[_nid].validation))
			_css += ' '+(uform_input_list[_nid].error > 0 ? 'uform_error' : 'uform_sucess');
		else
			_css += ' uform_normal';
		
		// campo vazio: permite ao estilo nao acusar erro antes do preenchimento
		if(_value==='') _css += ' uform_blank';
		//-
		if(uform_input_list[_nid].focus) _css += ' uform_focus';

		// alterar css - error, sucess, normal, empty, focus
		stdlib.css(uform_input_list[_nid].domid,_css);

	}

	// selecionar texto de uma imput
	function uform_input_seltext(_xid){
		var _nid = stdlib.importxid(_xid);

		// jogar foco no input
		stdlib.seltext(uform_input_list[_nid].control_id);
	}

	// verificador de validacao do campo
	function uform_input_error(_xid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_input_list[_nid])) return '';
		// obter valor e atualizar validacao
		uform_input_get(_xid, 'error');
		return(uform_input_list[_nid].error);
	}


	// jogar foco no input
	function uform_input_focus(_xid, upcss){
		var _nid = stdlib.importxid(_xid);
		if(stdlib.nothing(upcss)) upcss = true;
		// jogar foco no input
		stdlib.setfocus(uform_input_list[_nid].control_id);
		// retirar foco de todos os inputs cadastrados
		for(var _kx in uform_input_list) if('object'==typeof(uform_input_list[_kx])){
			uform_input_list[_kx].focus = false;
			stdlib.delcss(uform_input_list[_kx].domid, 'uform_focus');
		}

		// registrar foco ativo
		uform_input_list[_nid].focus = true;

		// alterar CSS de foco
		if(upcss) uform_input_sync(_nid, 'focus');
	}




