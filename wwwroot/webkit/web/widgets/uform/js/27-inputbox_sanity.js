
	// verificar se o campo ainda existe
	function uform_input_checkup(_nid){
		if('object'!=typeof(uform_input_list[_nid])) return(false);
		if(!stdlib.getdom(uform_input_list[_nid].domid)) return(false);
		return(true);
	}

	// manutençao, destruir slots inutilizados
	function uform_input_clean(){
		var _e = 0; // contador de componentes ativos
		for(var _nid in uform_input_list){
			if('object'!=typeof(uform_input_list[_nid])) continue;
			// componente com domid inexistente
			if(!stdlib.getdom(uform_input_list[_nid].domid)){
				uform_input_list[_nid] = false;
				continue;
			}
			_e++;
		}
		// nenhum componente valido na lista, reseta-la
		if(!_e) uform_input_list = {};
	}

	// destruir input
	function uform_input_destroy(_xid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_input_list[_nid])){ uform_input_clean(); return false; }
		if(stdlib.getdom(uform_input_list[_nid].domid)){
			// destruir
			stdlib.domdelete(uform_input_list[_nid].control_id);
			stdlib.domdelete(uform_input_list[_nid].error_id);
			stdlib.domdelete(uform_input_list[_nid].auto_id);
			stdlib.domdelete(uform_input_list[_nid].control_type);
			stdlib.set_html(uform_input_list[_nid].domid, '');
		}
		uform_input_list[_nid] = false;
		uform_input_clean();
		return true;
	}

	// Reiniciar lista vazia na ausencia de componentes
	function uform_input_cleanup(_nid){
		if(!stdlib.objcountobj(uform_input_list)) uform_input_list = {};
	}




