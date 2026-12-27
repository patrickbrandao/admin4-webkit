
// Manutencao de componentes selectbox


	// verificar se o campo ainda existe
	function uform_select_checkup(_nid){
		if('undefined'==typeof(uform_select_list[_nid])) return(false);
		if('object'!=typeof(uform_select_list[_nid])) return(false);
		return(true);
	}

	// manutençao, destruir slots inutilizados
	function uform_select_clean(){
		var _e = 0; // contador de componentes ativos
		for(var _nid in uform_select_list){
			if('object'!=typeof(uform_select_list[_nid])) continue;
			// componente com domid inexistente
			if(!stdlib.getdom(uform_select_list[_nid].domid)){
				uform_select_list[_nid] = false;
				continue;
			}
			_e++;
		}
		// nenhum componente valido na lista, reseta-la
		if(!_e) uform_select_list = {};
	}

	// destruir input
	function uform_select_destroy(_xid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_select_list[_nid])){ uform_select_clean(); return false; }
		if(stdlib.getdom(uform_select_list[_nid].domid)){
			// destruir
			stdlib.domdelete(uform_select_list[_nid].label_id);
			stdlib.domdelete(uform_select_list[_nid].icon_id);
			stdlib.domdelete(uform_select_list[_nid].menu_id);
			stdlib.domdelete(uform_select_list[_nid].menu_inside_id);
			stdlib.set_html(uform_select_list[_nid].domid, '');
			stdlib.css(uform_select_list[_nid].domid, '');
			stdlib.style(uform_select_list[_nid].domid, '');
		}
		uform_select_list[_nid] = false;
		uform_select_clean();
		return true;
	}


	// Reiniciar lista vazia na ausencia de componentes
	function uform_select_cleanup(_nid){
		if(!stdlib.objcountobj(uform_select_list)) uform_select_list = {};
	}



