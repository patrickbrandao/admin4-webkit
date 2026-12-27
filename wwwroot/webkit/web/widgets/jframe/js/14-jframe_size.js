


	/* aplicar configuracao de tamanho no div que contem o componente */	
	function jframe_sync_size(_nid){
		if(!jframe_checkup(_nid)) return(false);

		var _domid = jframe_list[_nid].domid;	
		var _w = jframe_list[_nid].width;
		var _h = jframe_list[_nid].height;
		if(jframe_list[_nid].maximize){
			_w='100%';
			_h='100%';
		}

		// setar tamanho
		var _rs = stdlib.setdomsize(_domid,_w,_h);
	}

