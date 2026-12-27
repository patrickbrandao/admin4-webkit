


	// Reiniciar lista vazia na ausencia de componentes
	function jpage_cleanup(_nid){
		if(!stdlib.objcountobj(jpage_list)) jpage_list = {};
	}

	// Limpar registro do componente
	function jpage_clean(_nid){
		if('undefined'!=typeof(jpage_list[_nid])) jpage_list[_nid] = false;
	}



