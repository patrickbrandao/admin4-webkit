
/* recarregar uma tab */
	function jstab_reloadtab(_xid, _tab_id, _replace_obj, _set_focus){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jstab_list[_nid]) || 'object'!=typeof(jstab_list[_nid].tabs[_tab_id])) return false;
		var _idx;
		if('object'==typeof(_replace_obj))
			// subscrever variaveis da tab
			for(_idx in _replace_obj)
				jstab_list[_nid].tabs[_tab_id][_idx] = _replace_obj[_idx];

		// alteracao no titulo
		if('string'==typeof(_replace_obj['label']))
			stdlib.set_html(jstab_list[_nid].tabs[_tab_id].tablabel_id, jlang_detect(_replace_obj.label) );
		
		// recarregar tab
		jstab_list[_nid].tabs[_tab_id].ctime = 0;
		var _r = jstab_content_play(_nid, _tab_id);
		
		// focar
		if('boolean'==typeof(_set_focus) && _set_focus){
			// foco na nova aba
			jstab_do_select(_nid, _tab_id);
		}
		return(_r);
	}


// funcao para preencher conteudo do console da tab
	function jstab_content_play(_nid, _tab_id){		
		if('object'!=typeof(jstab_list[_nid].tabs)) return(-1);
		if('object'!=typeof(jstab_list[_nid].tabs[_tab_id])) return(-2);
		var _r = 1;

		// nao preencher campo ja preenchido
		if(jstab_list[_nid].tabs[_tab_id].ctime && !jstab_list[_nid].tabs[_tab_id].renew) return(-3);

		// preencher por tipo
		switch(jstab_list[_nid].tabs[_tab_id].loadmethod){
			// html nao deve ser preenchido, isso ja foi feito antes
			case 'html':
				jstab_onload(_nid, _tab_id);
				return false;
				break;

			// preencher tag iframe, o navegador fara o resto
			case 'iframe':
				_r = jstab_set_content(_nid, _tab_id, '<iframe src="'+jstab_list[_nid].tabs[_tab_id].url+'"></iframe>');
				jstab_onload(_nid, _tab_id);
				break;
				
			// acionar motor
			case 'xhr':
				_r = jstab_xhrtab_up(_nid, _tab_id);
				break;
		}
		return(_r);
	}

/* simplesmente preencher conteudo de uma tab */
	function jstab_set_content(_nid, _tab_id, _html){
		if('object'!=typeof(jstab_list[_nid].tabs) || 'object'!=typeof(jstab_list[_nid].tabs[_tab_id])) return false;
		return(stdlib.set_html(jstab_list[_nid].tabs[_tab_id].comid, _html));
	}







