/* avaliar sanidade dos progress e limpar memoria dispensavel */


	// avaliar se um tab existe
	function jprogress_checkup(xid){
		var _nid = stdlib.importxid(xid);

		// verificar se o objeto existe
		if('object'!=typeof(jprogress_list[_nid])) return(false);

		// verificar se o DOM existe
		var domid = jprogress_list[_nid].domid;
		var obj = stdlib.getdom(domid);
		if(!obj) return(false);

		// objeto OK e tab existe, retornar OK!
		return(true);	
	}

	// limpar dados armazenados do tab
	function jprogress_clean(xid){
		var _nid = stdlib.importxid(xid);
		if(_nid){
			jprogress_list[_nid]=false;
			return(true);
		}
		return(false);
	}


	// destruir tab
	function jprogress_destroy(_nid){
		if(!jprogress_checkup(_nid)) return(true);

		// remover conteudo dos objetos html alvo
		stdlib.set_html(jprogress_list[_nid].domid, '');

		// destruir task
		jprogress_clean(_nid);	

	}
	
	// procurar por tabs abandonados e destrui-los
	function jprogress_cleanup(){
	
		var _nid;
		for(_nid in jprogress_list){
			// ignorar slots vazios
			if(!jprogress_checkup(_nid)) continue;
			
			// verificar se o dom foi destruido
			if(!stdlib.getdom(jprogress_list[_nid].domid)){
				// dom mestre associados nao existem, destruir geral
				 jprogress_destroy(_nid);
			}

		}

	}

