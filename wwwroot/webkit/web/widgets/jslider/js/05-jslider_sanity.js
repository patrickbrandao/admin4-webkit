/* avaliar sanidade dos sliders e limpar memoria dispensavel */


	// avaliar se um tab existe
	function jslider_checkup(_nid){

		// verificar se o objeto existe
		if('object'!=typeof(jslider_list[_nid])) return(false);

		// verificar se o DOM existe
		var domid = jslider_list[_nid].domid;
		var obj = stdlib.getdom(domid);
		if(!obj) return(false);

		// objeto OK e tab existe, retornar OK!
		return(true);	
	}

	// destruir tab
	function jslider_destroy(_xid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jslider_list[_nid])){ jslider_clean(); return false; }
		if(stdlib.getdom(jslider_list[_nid].domid)){
			// destruir
			stdlib.domdelete(jslider_list[_nid].container);
			stdlib.domdelete(jslider_list[_nid].leftpart);
			stdlib.domdelete(jslider_list[_nid].leftside);
			stdlib.domdelete(jslider_list[_nid].rightside);
			stdlib.domdelete(jslider_list[_nid].rightpart);
			stdlib.domdelete(jslider_list[_nid].selector);
			stdlib.domdelete(jslider_list[_nid].label);

			stdlib.set_html(jslider_list[_nid].domid, '');
			stdlib.css(jslider_list[_nid].domid, '');
			stdlib.style(jslider_list[_nid].domid, '');
		}
		jslider_list[_nid] = false;
		jslider_clean();
		return true;
	}


	// manutençao, destruir slots inutilizados
	function jslider_clean(){
		var _e = 0; // contador de componentes ativos
		for(var _nid in jslider_list){
			if('object'!=typeof(jslider_list[_nid])) continue;
			// componente com domid inexistente
			if(!stdlib.getdom(jslider_list[_nid].domid)){
				jslider_list[_nid] = false;
				continue;
			}
			_e++;
		}
		// nenhum componente valido na lista, reseta-la
		if(!_e) jslider_list = {};
	}


	// Reiniciar lista vazia na ausencia de componentes
	function jslider_cleanup(_nid){
		if(!stdlib.objcountobj(jslider_list)) jslider_list = {};
	}





