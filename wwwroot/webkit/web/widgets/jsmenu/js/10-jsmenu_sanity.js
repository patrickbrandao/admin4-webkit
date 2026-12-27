/* avaliar sanidade dos menus e limpar memoria dispensavel */


	// avaliar se um menu existe
	function jsmenu_checkup(_nid){

		// verificar se o objeto existe
		if('object'!=typeof(jsmenu_list[_nid])) return(false);

		// verificar se o DOM existe
		var domid = jsmenu_list[_nid].domid;
		var obj = stdlib.getdom(domid);
		if(!obj) return(false);

		// objeto OK e menu existe, retornar OK!
		return(true);	
	}

	// avaliar se um menu existe e uma menu existe dentro dele
	function jsmenu_menu_checkup(_nid, menu_id){
		if(!jsmenu_checkup(_nid)) return(false);

		// verificar se o objeto menus existe
		if('object'!=typeof(jsmenu_list[_nid].menu)) return(false);

		// verificar se a menu exista na lista de menus
		if('object'!=typeof(jsmenu_list[_nid].menu[menu_id])) return(false);

		// objeto OK e menu existe, retornar OK!
		return(true);	
	}

	// limpar dados armazenados do menu
	function jsmenu_clean(xid){
		var _nid = stdlib.importxid(xid);
		if(_nid){
			jsmenu_list[_nid]=false;
			return(true);
		}
		return(false);
	}


	// destruir menu
	function jsmenu_destroy(_nid){
		if(!jsmenu_checkup(_nid)) return(true);
	
		// destruir objeto menu
		if('object'==typeof(jsmenu_list[_nid].menu)) jsmenu_list[_nid].menu=null;

		// remover conteudo dos objetos html alvo
		stdlib.set_html(jsmenu_list[_nid].domid, '');

		// destruir domid alvo
		stdlib.domdelete(jsmenu_list[_nid].domid);

		// destruir task
		jsmenu_clean(_nid);	

	}
	
	// procurar por menus abandonados e destrui-los
	function jsmenu_cleanup(){
	
		var _nid;
		for(_nid in jsmenu_list){
			// ignorar slots vazios
			if(!jsmenu_checkup(_nid)) continue;
			
			// verificar se o dom foi destruido
			if(!stdlib.getdom(jsmenu_list[_nid].domid)){
				// dom mestre associados nao existem, destruir geral
				 jsmenu_destroy(_nid);
			}

		}

	}

	// depurar menus exitentes
	function jsmenu_debug(){
		var _nid;
		for(_nid in jsmenu_list){
			stdlib.debug("jsMENU: "+_nid+" = "+jsmenu_list[_nid], true);
		}
	}


