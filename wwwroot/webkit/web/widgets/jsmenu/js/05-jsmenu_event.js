
/* eventos do menu MESTRE */

	// mouse sobre o menu
	function jsmenu_master_mouseover(_nid){
		// zerar contador de timeout e tarefa de fechamento automatico

	}
	// mouse se movendo sobre o menu, garantir que nao sera fechado
	function jsmenu_master_mousemove(_nid){
		jsmenu_list[_nid].autoclose_status = 0;
	}
	
	// mouse para fora do menu
	function jsmenu_master_mouseout(_nid){
		// iniciar contador de timeout e terefa de fechamento automatico
		jsmenu_timeout_start(_nid);

	}

	// click global do documento, fechar o menu caso o ponteiro esteja fora do menu
	function jsmenu_master_click(_nid){
		jsmenu_autoclose_all();
	}
	
	

/* eventos dos itens de menu */
	/* mouse com click de botao afundado sobre o item do menu */
	function jsmenu_mousedown(_nid, _menu_id){
		jsmenu_timeout_stop(_nid);
		//document.onselectstart=new Function ("return false");
	}

	/* click sobre o item do menu */
	function jsmenu_click(_nid, _menu_id){
		var _close = true;
		
		// invocar evento general do menu
		if(jsmenu_checkup(_nid)){
			if('function'==typeof(jsmenu_list[_nid].onclick)){
				_close = jsmenu_list[_nid].onclick(_nid, _menu_id, jsmenu_list[_nid].menu[_menu_id]);
				if('boolean'!=typeof(_close)) _close = true;
			}
		}

		// invocar evento do item de menu
		if(jsmenu_menu_checkup(_nid, _menu_id)){
			if('function'==typeof(jsmenu_list[_nid].menu[_menu_id].onclick)){
				_close = jsmenu_list[_nid].menu[_menu_id].onclick(_nid, _menu_id, jsmenu_list[_nid].menu[_menu_id]);
				if('boolean'!=typeof(_close)) _close = true;
			}
		}
		// salvar valor escolhido
		jsmenu_list[_nid].value = _menu_id;
		
		// preencher valor
		stdlib.setvalue(jsmenu_list[_nid].setid, _menu_id);
		
		// fechar menu
		if(_close) jsmenu_close(_nid);
	}
	
	/* fechar o menu */
	function jsmenu_close(_nid){
		jsmenu_timeout_stop(_nid);
		stdlib.domdelete(jsmenu_list[_nid].domid);
	}

	// funcoes de fechamento automatico
	function jsmenu_timeout_stop(_nid){
		if(jsmenu_list[_nid].autoclose_interval) clearInterval(jsmenu_list[_nid].autoclose_interval);
		jsmenu_list[_nid].autoclose_interval = 0;
		jsmenu_list[_nid].autoclose_status = 0;
	}
	function jsmenu_timeout_start(_nid){
		// forçar zerar intervalo
		if(jsmenu_list[_nid].autoclose_interval) clearInterval(jsmenu_list[_nid].autoclose_interval);
		jsmenu_list[_nid].autoclose_interval = 0;	
		// iniciar status de fechamento ativo
		jsmenu_list[_nid].autoclose_status = 1;
		jsmenu_list[_nid].autoclose_interval = window.setTimeout(function(){ jsmenu_autoclose_timeout(_nid); }, jsmenu_list[_nid].autoclose_timeout);
	}
	
	
	// fechar menu por timeout
	function jsmenu_autoclose_timeout(_nid){
		//stdlib.debug("Auto close timeout:"+_nid+" status:"+jsmenu_list[_nid].autoclose_status, true);
		if(jsmenu_list[_nid].autoclose_status) jsmenu_close(_nid);
	}
	// fechar todos os menus em modo de fechamento automatico ativo
	function jsmenu_autoclose_all(){
		var _nid;
		for(_nid in jsmenu_list){
			if(jsmenu_checkup(_nid) && jsmenu_list[_nid].autoclose_status){
				if(jsmenu_list[_nid].autoclose_status>1){
					jsmenu_list[_nid].autoclose_status--;
					continue;
				}
				jsmenu_close(_nid);
			}
		}
	}

	// Fechar todos os menus
	function jsmenu_close_all(){
		var _nid;
		for(_nid in jsmenu_list){
			if(jsmenu_checkup(_nid) && jsmenu_list[_nid].autoclose_status){
				if(jsmenu_list[_nid].autoclose_status>1){
					jsmenu_list[_nid].autoclose_status--;
					continue;
				}
				jsmenu_close(_nid);
			}
		}
	}





