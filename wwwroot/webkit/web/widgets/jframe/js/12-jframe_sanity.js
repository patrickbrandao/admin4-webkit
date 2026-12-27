/* avaliar sanidade dos frames e limpar memoria dispensavel */


	// avaliar se um frame existe
	function jframe_checkup(xid){
		var _nid = stdlib.importxid(xid);

		// verificar se o objeto existe
		if('object'!=typeof(jframe_list[_nid])) return(false);

		// verificar se o DOM existe
		var domid = jframe_list[_nid].domid;
		var obj = stdlib.getdom(domid);
		if(!obj) return(false);

		// objeto OK e frame existe, retornar OK!
		return(true);	
	}

	// avaliar se um frame existe e uma frame existe dentro dele
	function jframe_frame_checkup(_nid, frame_id){
		if(!jframe_checkup(_nid)) return(false);

		// verificar se o objeto frames existe
		if('object'!=typeof(jframe_list[_nid].frames)) return(false);

		// verificar se a frame exista na lista de frames
		if('object'!=typeof(jframe_list[_nid].frames[frame_id])) return(false);

		// objeto OK e frame existe, retornar OK!
		return(true);	
	}

	// limpar dados armazenados do frame
	function jframe_clean(xid){
		var _nid = stdlib.importxid(xid);
		if(_nid){
			jframe_list[_nid]=false;
			return(true);
		}
		return(false);
	}


	// destruir frame
	function jframe_destroy(_nid){
		if(!jframe_checkup(_nid)) return(true);
	
		// destruir objeto frame
		if('object'==typeof(jframe_list[_nid].frame)) jframe_list[_nid].frame=null;

		// remover conteudo dos objetos html alvo
		stdlib.set_html(jframe_list[_nid].domid, '');

		// destruir task
		jframe_clean(_nid);	

	}
	
	// procurar por frames abandonados e destrui-los
	function jframe_cleanup(){
		// numero de componentes validos
		var _c = 0;
		var _nid;
		for(_nid in jframe_list){
			// ignorar slots vazios
			if(!jframe_checkup(_nid)) continue;
			
			// verificar se o dom foi destruido
			if(!stdlib.getdom(jframe_list[_nid].domid)){
				// dom mestre associados nao existem, destruir geral
				 jframe_destroy(_nid);
				 continue;
			}
			// contar componente valido
			_c++;

		}
		// instalar/desinstalar captura global de eventos de acordo com a necessidade, economizar CPU
		jframe_install(_c);
	}



	// Reiniciar lista vazia na ausencia de componentes
	function jframe_frm_cleanup(_nid){
		if(!stdlib.objcountobj(jframe_frm_list)) jframe_frm_list = {};
	}

	// Limpar registro do componente
	function jframe_frm_clean(_nid){
		if('undefined'!=typeof(jframe_frm_list[_nid])) jframe_frm_list[_nid] = false;
	}

	// Obter objeto do componente
	function jframe_frm_component_get(_nid){
		if('object'==typeof(jframe_frm_list[_nid])) return jframe_frm_list[_nid];
		return false;
	}















