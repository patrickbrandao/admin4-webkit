/* avaliar sanidade dos tabs e limpar memoria dispensavel */


	// avaliar se um tab existe
	function jstab_checkup(xid){
		var _nid = stdlib.importxid(xid);

		// verificar se o objeto existe
		if('object'!=typeof(jstab_list[_nid])) return(false);

		// verificar se o DOM existe
		var domid = jstab_list[_nid].domid;
		var obj = stdlib.getdom(domid);
		if(!obj) return(false);

		// objeto OK e tab existe, retornar OK!
		return(true);	
	}

	// avaliar se um tab existe e uma tab existe dentro dele
	function jstab_tab_checkup(xid, tab_id){
		var _nid = stdlib.importxid(xid);
		if(!jstab_checkup(_nid)) return(false);

		// verificar se o objeto tabs existe
		if('object'!=typeof(jstab_list[_nid].tabs)) return(false);

		// verificar se a tab exista na lista de tabs
		if('object'!=typeof(jstab_list[_nid].tabs[tab_id])) return(false);

		// objeto OK e tab existe, retornar OK!
		return(true);	
	}

	// limpar tab
	function jstab_xhrtab_clean(_nid, _tab_id){
		if('object'!=typeof(jstab_list[_nid].tabs)) return(false);
		if('object'!=typeof(jstab_list[_nid].tabs[_tab_id])) return(false);

		jstab_list[_nid].tabs[_tab_id].time = stdlib.time();
		jstab_list[_nid].tabs[_tab_id].process = 0;
		jstab_list[_nid].tabs[_tab_id].xhr_icount = 0;
		jstab_list[_nid].tabs[_tab_id].xhttp = null;
		return(true);
	}


	// limpar dados armazenados do tab
	function jstab_clean(xid){
		var _nid = stdlib.importxid(xid);
		if(_nid){
			jstab_list[_nid]=false;
			return(true);
		}
		return(false);
	}


	// destruir tab
	function jstab_destroy(_nid){
		if(!jstab_checkup(_nid)) return(true);
	
		// destruir objeto tab
		if('object'==typeof(jstab_list[_nid].tab)) jstab_list[_nid].tab=null;

		// remover conteudo dos objetos html alvo
		stdlib.set_html(jstab_list[_nid].domid, '');

		// destruir task
		jstab_clean(_nid);	

	}

	// procurar por tabs abandonados e destrui-los
	function jstab_cleanup(){
	
		var _nid;
		for(_nid in jstab_list){
			// ignorar slots vazios
			if(!jstab_checkup(_nid)) continue;
			
			// verificar se o dom foi destruido
			if(!stdlib.getdom(jstab_list[_nid].domid)){
				// dom mestre associados nao existem, destruir geral
				 jstab_destroy(_nid);
			}

		}

	}

	// depurar tabs exitentes
	function jstab_debug(){
		var _nid;
		for(_nid in jstab_list){
			stdlib.debug("jsTAB: "+_nid+" = "+jstab_list[_nid], true);
		}
	}

	// Reiniciar lista vazia na ausencia de componentes
	function jstab_tabs_cleanup(_nid){
		if(!stdlib.objcountobj(jstab_tabs_list)) jstab_tabs_list = {};
	}

	// Limpar registro do componente
	function jstab_tabs_clean(_nid){
		if('undefined'!=typeof(jstab_tabs_list[_nid])) jstab_tabs_list[_nid] = false;
	}

















