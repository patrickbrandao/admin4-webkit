
/* analise de sanidade do unotify para limpeza de tarefas mortas */

	/* verifica se o item da barra unotify é valido */
	function unotify_checkup(_xid){
		var _nid = _xid;
		if( typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		var _en = 0;
		if( 'object'!=typeof(unotify_list[_nid]) ){
			// objeto ausente
			_en = 20;
		}else if(!stdlib.domexist(unotify_list[_nid].domid)){
			// domid nao existe mais
			_en = 1;
		}
		return(_en);
	}


	// verificar se um item da barra deve ser destruido
	function unotify_test(_xid){
		var _nid = _xid;
		if( typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		// testar se tarefa esta exibida
		if(!unotify_checkup(_nid))return(true);

		// checkup retorno codigo de erro, destruir notificacao
		unotify_destroy(_nid);

		return(false);
	}

	// limpar item da barraes unotify fantasmas
	function unotify_cleanup(){
		var _nid;
		var _c = 0; // contador de slots invalidos
		var _t = 0; // contador total de slots
		for(_nid in unotify_list){
			_t++;
			var _idx;
			if(typeof(unotify_list[_nid])!='object'){
				_c++;
				continue;
			}
			// slot preenchido, testar se esta em trabalho
			if(!unotify_test(_nid)) _c++;
		}
		// todos mortos, zerar lista
		if(_c==_t) unotify_list = {};
	}


	// destruir todos os itens da barra de tarefas de forma silenciosa
	function unotify_flush(){
		
		// destruir um por um
		if('object'==typeof(unotify_list)) for(var _x in unotify_list) unotify_clean(_x);
		
		// manter sanidade da lista global
		unotify_cleanup();

	}

	// destruir todos os itens da barra de forma educada, permitir evento ondestroy
	function unotify_shutdown(){
		// desligar um por um
		if('object'==typeof(unotify_list)) for(var _x in unotify_list) unotify_destroy(_x);
		// manter sanidade da lista global
		unotify_cleanup();
	}

	// limpar slot unotify
	function unotify_clean(_xid){
		var _nid = _xid;
		if( typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(!_nid) return(false);
		if(typeof(unotify_list[_nid])!='object') return(false);

		// remover da barra
		stdlib.domdelete(unotify_list[_nid].domid);

		// zerar propriedades liberando memoria
		for(var _uidx in unotify_list[_nid]) unotify_list[_nid][_uidx] = false;

		// destruir slot
		unotify_list[_nid] = false;

		// executar limpeza geral
		unotify_cleanup();

		return(true);
	}

	/* limpar slot unotify */
	function unotify_destroy(_xid){
		var _nid = _xid;
		if( typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(!_nid) return(false);
		if(typeof(unotify_list[_nid])!='object') return(false);

		// invocar on-destroy
		unotify_event(_nid, 'ondestroy');

		// limpar item da barra
		unotify_clean(_nid);

		return(true);
	}




	// analiquilar item da barra desnecessario?
	function unotify_autoclean(_nid){
		// item da barra com auto-limpeza ativo
		if(unotify_list[_nid].cleanup){
			var _do = 0;

			// com interval
			if(unotify_list[_nid].interval){

				//  - limitado a repeat, numero de requisicoes atendidas
				if(unotify_list[_nid].repeat && unotify_list[_nid].stats.replies >= unotify_list[_nid].repeat){
					_do=10;
				}

			}else{
			// sem interval
				// requisicao atendida e sem necessidade de repeticao
				if(unotify_list[_nid].stats.replies) _do = 20;
		
				// - sem interval e com falha de retries
				if(unotify_list[_nid].stats.retries >= unotify_list[_nid].retries) _do = 21;
			}

			if(_do){
				// item da barra inutil, exterminar
				unotify_destroy(_nid);
				//stdlib.logit("Cleanup destroy "+_nid+" beause "+_do);
				return(_do);
			}
		}
		return(0);
	}



	// verificar objeto e tomar acao de oculta-lo
	function unotify_hideshow(_xid){
		var _nid = _xid;
		var _show = true;
		var _off = false;
		var _destroy = false;
		var _itens = 0;
		var _have_queue = false;

		if( typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		
		// analise de existencia
		if('object'!=typeof(unotify_list[_nid])) return(false);
		
		// contar itens
		if('object'==typeof(unotify_list[_nid].queue)) _have_queue = true;
		if(_have_queue) _itens = stdlib.objcount(unotify_list[_nid].queue);

		// analise de auto-hide
		switch(unotify_list[_nid].type){
			case 'auto':
				_show = false;
				if(_have_queue){
					if(_itens) _show = true;
				}else{
					// nao tem objeto, manter exibido
					_show = true;
				}
				break;
			case 'temp':
				if(!_have_queue || !_itens) _destroy = true;
				break;
			default:
				_show = true;
		}
		
		// se for para destruir, finalizar
		if(_destroy){
			unotify_destroy(_nid);
			return(false);
		}
		
		// parametro de exibicao forçada
		switch(unotify_list[_nid].show){
			case 1:
				// exibir condicionado as configuracoes do componente
				break;
			case 0:
				// ocultar totalmente, forçado
				_show = 0;
				break;
		}

		// aplicar exibir/ocultar
		if(_show){
			// instalar icone
			stdlib.css(unotify_list[_nid].domid, 'unotify_item sm-icon '+stdlib.icon_class(unotify_list[_nid].icon, unotify_list[_nid].icon_prefix));
		}else{
			
			// ocultar ou exibir icon-off?
			var _act = 0;
			switch(typeof(unotify_list[_nid].icon_off)){
				case 'boolean': _act = (unotify_list[_nid].icon_off?1:2); break;
				case 'string': _act = 3;
			}

			// mover para ocultacao total
			if(!unotify_list[_nid].show) _act = 2;
			
			// acao com icone oculto
			switch(_act){
				case 1:
					// exibir icone em modo alpha reduzido
					stdlib.css(unotify_list[_nid].domid, 'unotify_item_off sm-icon '+stdlib.icon_class(unotify_list[_nid].icon, unotify_list[_nid].icon_prefix));
					break;

				case 3:
					// exibir outro icone
					stdlib.css(unotify_list[_nid].domid, 'unotify_item sm-icon '+stdlib.icon_class(unotify_list[_nid].icon_off, unotify_list[_nid].icon_prefix));
					break;

				case 2:
				// default para propriedade arbritaria .show em zero
				default:
					// ocultar icone da barra
					stdlib.css(unotify_list[_nid].domid, 'unotify_item_hide');
					break;

					
			}
			
		}
		
		
		return(true);
	}



