
	// aplicar configuracao de tamanho no div que contem o componente
	function jstab_sync_size(_nid){
		if(!jstab_checkup(_nid)) return false;
		var _w = jstab_list[_nid].width;
		var _h = jstab_list[_nid].height;

		if(jstab_list[_nid].maximize){
			_w='100%';
			_h='100%';
		}
		jstab_setsize(_nid, _w, _h);
	}

	// apenas altera o .style do dom mestre que contem o componente
	function jstab_setsize(_nid, _w, _h){
		if(!jstab_checkup(_nid)) return false;
		// setar tamanho e salvar tamanhos no objeto
		if(stdlib.setdomsize(jstab_list[_nid].domid,_w,_h)){
			jstab_list[_nid].width = _w;
			jstab_list[_nid].height = _h;
		}
	}