
// Manutencao de componentes uform reunidos

	// destruir formulario
	function uform_destroy(_xid){
		var _nid = stdlib.importxid(_xid);
		if(!_nid || 'object'!=typeof(uform_list[_nid])) return;

		// limpar motor de comunicacao do componente
		cm_engine_autoclean(_nid, 'uform');
		
		// iniciar destruicao de cada componente interno do formulario		
		var _sid = uform_list[_nid].sid;
		uform_list[_nid].count = stdlib.objcountobj(uform_list[_nid].fields);


		if(uform_list[_nid].count)
			for(var _kx in uform_list[_nid].fields){
				// sanatizar campo
				var _fd = uform_list[_nid].fields[_kx];
				if('object'!=typeof(_fd)) continue;
				
				// destruir sub-componente com funcao propria
				var _ret = 0;
				switch(_fd.comp){
					case 'hidden': break;
					case 'input': uform_input_destroy(_fd.id); break;
					case 'select': uform_select_destroy(_fd.id); break;
					case 'rating': uform_rating_destroy(_fd.id); break;
					case 'radio': uform_radio_destroy(_fd.id); break;
					case 'check': uform_check_destroy(_fd.id); break;
					case 'checklist': uform_checklist_destroy(_fd.id); break;
					case 'slider': jslider_destroy(_fd.id); break;
					case 'jwtable': jwtable_destroy(_fd.id); break;
					case 'text': uform_text_destroy(_fd.id); break;
					case 'ubuttons': ubuttons_destroy(_fd.id); break;
				}				
			}
		// - if count

		// destruir motores
		if(uform_list[_nid].dsrc_nid) uajax_destroy(uform_list[_nid].dsrc_nid);
		if(uform_list[_nid].dset_nid) uajax_destroy(uform_list[_nid].dset_nid);	
	}

	// Reiniciar lista vazia na ausencia de componentes
	function uform_cleanup(_nid){
		if(!stdlib.objcountobj(uform_list)) uform_list = {};
	}

	// Limpar registro do componente
	function uform_clean(_nid){
		if('undefined'!=typeof(uform_list[_nid])) uform_list[_nid] = false;
	}


