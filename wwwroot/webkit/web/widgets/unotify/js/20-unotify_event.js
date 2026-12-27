/* controle de eventos */


	// eventos do notificador
	function unotify_event(_xid, _event_id){
		var _ret = false;
		var _def = false;
		var _nid = _xid;

		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(_event_id=='onclick'||_event_id=='onmouseover'){ _ret = true; _def = true; }
		if(typeof(unotify_list[_nid])!='object') return(false);
			
		if(typeof(unotify_list[_nid][_event_id])=='function'){
			var _fnc = unotify_list[_nid][_event_id];
			_ret = _fnc(_nid);
			// ajustar tipo da resposta
			if('undefined'==typeof(_ret)) _ret = _def;
		}
	
		// eventos internos apos chamadas do usuario
		switch(_event_id){
			case 'onclick':
				// avaliar fila e eventos baseados em propriedades do notify
				if(_ret){
					
					// 1 - exibir fila
					if(typeof(unotify_list[_nid].queue)=='object' && stdlib.objcount(unotify_list[_nid].queue)){
						
						// fila definida
						
					}
					
					// 2 - outros eventos
					// --> falta projetar
					
				}
				break;
			case 'onmouseover':
				if(_ret){
					// 1 - avaliar acao automatica de exibicao de fila
					if(unotify_globals.autolist){
						
						
						
					}
					
					// 2 - outros eventos
					// --> falta projetar
					
				}
				
				break;
		}
		
		return(_ret);
	}


	// controle de tempo
	
	// remover temporizadores
	function unotify_untimer(_nid){	
		if(unotify_list[_nid].jstimer_blink) window.clearInterval(unotify_list[_nid].jstimer_blink);
		//if(unotify_list[_nid].jstimer_timeout) window.clearTimeout(unotify_list[_nid].jstimer_timeout);
	}

	// rotina de animacao de icone piscante
	function unotify_inside_blink(_nid){
		var _i = (_nid);
		unotify_blink(_i);
	}
	function unotify_blink(_nid){
		if('object'!=typeof(unotify_list[_nid])){ return; }
		var _d = 10;
		// _alpha
		// unotify_list[_nid]._alpha
		if(unotify_list[_nid]._alpha % 2 == 0){
			// par
			unotify_list[_nid]._alpha -= _d;
		}else{
			// impar
			unotify_list[_nid]._alpha += _d;
		}
		if(unotify_list[_nid]._alpha >= 99) unotify_list[_nid]._alpha = 98;
		if(unotify_list[_nid]._alpha <= 1) unotify_list[_nid]._alpha = 1;
		
		// dom
		var _dom = document.getElementById(unotify_list[_nid].domid);
		var _a = unotify_list[_nid]._alpha;
		if(_dom){
			//_dom.style = '-moz-opacity:.'+_a+';-ms-filter:"alpha(opacity='+_a+')"; filter:alpha(opacity='+_a+'); opacity:.'+_a+';';

			_dom.style.opacity = _a;
			_dom.style.filter = 'alpha(opacity = 0.' + (_a) + ')';

			stdlib.set_html('debug', _a);
		}else{
			stdlib.set_html('debug', '!');
		}

	}


