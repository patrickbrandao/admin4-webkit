/* avaliar sanidade dos menus e limpar memoria dispensavel */


	// avaliar se um tree existe
	function jstree_checkup(_nid){
		
		// verificar se o objeto existe
		if('object'!=typeof(jstree_list[_nid])) return(false);

		// verificar se o DOM existe
		var domid = jstree_list[_nid].domid;
		var obj = stdlib.getdom(domid);
		if(!obj) return(false);
	
		// objeto OK e tree existe, retornar OK!
		return(true);	
	}

	// limpar dados armazenados do tree
	function jstree_clean(xid){
		var _nid = stdlib.importxid(xid);
		if(_nid){
			jstree_list[_nid]=false;
			return(true);
		}
		return(false);
	}

	// destruir tree
	function jstree_destroy(_nid){

		if(!jstree_checkup(_nid)) return(true);

		// destruir objetos ta task
		if('object'==typeof(jstree_list[_nid].menu)){
			var xid;
			for(xid in jstree_list[_nid])jstree_list[_nid][xid]=false;
		}

		// remover conteudo dos objetos html alvo
		stdlib.set_html(jstree_list[_nid].domid, '');

		// destruir task
		jstree_clean(_nid);	

	}
	
	// procurar por trees abandonados e destrui-los
	function jstree_cleanup(){
		var _nid;
		for(_nid in jstree_list){
			// ignorar slots vazios
			if(!jstree_checkup(_nid)) continue;
			// verificar se o dom foi destruido
			if(!stdlib.getdom(jstree_list[_nid].domid)){
				// dom mestre associados nao existem, destruir geral
				 jstree_destroy(_nid);
			}
		}
	}




