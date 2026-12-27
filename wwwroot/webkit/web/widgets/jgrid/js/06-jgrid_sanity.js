


	// verificar se uma colmedia existe
	function jgrid_checkup(_nid){
		// verificar se o objeto existe
		if('object'!=typeof(jgrid_list[_nid])) return(false);

		// verificar se o DOM existe
		var domid = jgrid_list[_nid].domid;
		var obj = stdlib.getdom(domid);
		if(!obj) return(false);

		// objeto OK e tab existe, retornar OK!
		return(true);
	}

	// destruir tab
	function jgrid_destroy(_xid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jgrid_list[_nid])){ jgrid_clean(); return false; }
		if(stdlib.getdom(jgrid_list[_nid].domid)){
			stdlib.set_html(jgrid_list[_nid].domid, '');
			stdlib.css(jgrid_list[_nid].domid, '');
			stdlib.style(jgrid_list[_nid].domid, '');
		}
		jgrid_list[_nid] = false;
		jgrid_clean();
		return true;
	}


	// manutençao, destruir slots inutilizados
	function jgrid_clean(){
		var _e = 0; // contador de componentes ativos
		for(var _nid in jgrid_list){
			if('object'!=typeof(jgrid_list[_nid])) continue;
			// componente com domid inexistente
			if(!stdlib.getdom(jgrid_list[_nid].domid)){
				jgrid_list[_nid] = false;
				continue;
			}
			_e++;
		}
		// nenhum componente valido na lista, reseta-la
		if(!_e) jgrid_list = {};
	}


	// Reiniciar lista vazia na ausencia de componentes
	function jgrid_cleanup(_nid){
		if(!stdlib.objcountobj(jgrid_list)) jgrid_list = {};
	}


