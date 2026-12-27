// eventos da tab

	/* colocar foco na tab escolhida e retornar se tal tab foi encontrada */
	function jstab_focus(_xid, _tab_id){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jstab_list[_nid]) || 'object'!=typeof(jstab_list[_nid].tabs[_tab_id])) return false;

		var _r = false;
		var _n = 0;
		for(var _idx in jstab_list[_nid].tabs){
			if(!jstab_tab_checkup(_nid, _idx)) continue;
			var _domtbid = jstab_list[_nid].tabs[_idx].tabid;
			var _domcnid = jstab_list[_nid].tabs[_idx].comid;
	
			// manter atualizado o nome da primeira tab
			if(!_n) jstab_list[_nid].first = _idx;

			var _css_active = (jstab_list[_nid].tabs[_idx].special ? 'jstab_special_active' : 'jstab_active');
			var _css_normal = (jstab_list[_nid].tabs[_idx].special ? 'jstab_special_normal' : 'jstab_normal');

			// mudar css e deixar ativa apenas a aba selecionada
			if(jstab_list[_nid].tabs[_idx].id==_tab_id){
				_r = true;

				// colocar CSS de foco nessa guia!
				stdlib.delcss(_domtbid, _css_normal);
				stdlib.addcss(_domtbid, _css_active);

				// mostrar conteudo
				stdlib.delcss(_domcnid, 'jstab_container_hide');
				stdlib.addcss(_domcnid, 'jstab_container_normal');

			}else{
				// guia nao selecionada, garantir que ela nao ira aparecer
				stdlib.delcss(_domtbid, _css_active);
				stdlib.addcss(_domtbid, _css_normal);
				
				// ocultar conteudo
				stdlib.delcss(_domcnid, 'jstab_container_normal');
				stdlib.addcss(_domcnid, 'jstab_container_hide');

			}			
			// catalogar ultima tab
			jstab_list[_nid].last = _idx;

			// contador de tabs uteis
			_n++;
		}
		// atualizar contador de tabs validas
		jstab_list[_nid].tabs_count = _n;
		return _r;
	}



	/* clique sobre a aba, invoca eventos e selecao */
	function jstab_tab_click(_nid, _tab_id){
		var _r = false;
		if(!jstab_tab_checkup(_nid, _tab_id)) return(false);
	
		// controle de acoes naturais
		var _do_select = true;
		
		// consultar funcao de click da aba
		if('function'==typeof(jstab_list[_nid].onclick)){
			_do_select = jstab_list[_nid].onclick(_nid, _tab_id, jstab_list[_nid].tabs[_tab_id]);
			if('boolean'!=typeof(_do_select)) _do_select = true;
		}

		// consultar funcao de click da aba
		if('function'==typeof(jstab_list[_nid].tabs[_tab_id].onclick)){
			_do_select = jstab_list[_nid].tabs[_tab_id].onclick(_nid, _tab_id, jstab_list[_nid].tabs[_tab_id]);
			if('boolean'!=typeof(_do_select)) _do_select = true;
		}
		
		// selecionar conteudo e aba
		if(_do_select)
			_r = jstab_do_select(_nid, _tab_id);

		return(_r);
	}

	// ordem para fechar a aba
	function jstab_close(_xid, _tab_id){
		var _nid = stdlib.importxid(_xid);
		if(!jstab_tab_checkup(_nid, _tab_id)) return(false);

		// destruir a tab e tudo que ela possui!
		var _do_close = true;
		var _tabobj = jstab_list[_nid].tabs[_tab_id];
		var _tabid = _tabobj.tabid;
		var _comid = _tabobj.comid;

		// armazenar evento oncloseD (pos fechamento)
		var _tab_onclosed = _tabobj.onclosed;

		// consultar evento onclose do componente (pre-fechamento)
		if('function'==typeof(jstab_list[_nid].onclose)){
			_do_close = jstab_list[_nid].onclose(_nid, _tab_id, _tabobj);
			if('boolean'!=typeof(_do_close)) _do_close = true;
		}

		// consultar evento onclose da tab (pre-fechamento)
		if('function'==typeof(_tabobj.onclose)){
			_do_close = _tabobj.onclose(_nid, _tab_id, _tabobj);
			if('boolean'!=typeof(_do_close)) _do_close = true;
		}

		// caso a ultima funcao presente retorne false, abortar fechamento
		if(!_do_close) return false;

		// destruir nucleo xhr
		jstab_xhrtab_clean(_nid, _tab_id);

		// destruir objeto interno
		jstab_list[_nid].tabs[_tab_id] = false;
		
		// destruir dom tab
		stdlib.domdelete(_tabid);
		
		// destruir dom conteudo 
		stdlib.domdelete(_comid);

		// tab foi destruida, colocar ordem na casa passando foco para proxima tab na ordem de preferencia
		var _hot = jstab_tab_gethot(_nid);
		if(_hot) jstab_do_select(_nid, _hot);

		// recontar tabs validas
		jstab_list[_nid].tabs_count = stdlib.objcountobj(jstab_list[_nid].tabs);;

		// consultar evento onclosed - pos fechamento
		if('function'==typeof(_tab_onclosed)) _tab_onclosed(_nid, _tab_id);

		// consultar evento onclose do componente
		if('function'==typeof(jstab_list[_nid].onclosed)) jstab_list[_nid].onclosed(_nid, _tab_id, _tabobj);

		return true;
	}

	// invocar evento recursivo (evento da tab depois evento global)
	function jstab_onload(_xid, _tab_id){
		var _nid = stdlib.importxid(_xid);
		if(!jstab_tab_checkup(_nid, _tab_id)) return(false);

		// verificar se o evento e' aplicavel
		// - se ja foi carregado ou se ja foi mas renew ativo
		if(!jstab_list[_nid].tabs[_tab_id].ctime || jstab_list[_nid].tabs[_tab_id].renew){
			var _do = true;	
			// evento da tab
			if('function'==typeof(jstab_list[_nid].tabs[_tab_id].onload)){
				_do = jstab_list[_nid].tabs[_tab_id].onload(_nid, _tab_id);
			}
			if('boolean'!=typeof(_do)) _do = true;

			// evento do componente
			if(_do && 'function'==typeof(jstab_list[_nid].onload)) _do = jstab_list[_nid].onload(_nid, _tab_id);

			// atualizar tempo de conteudo
			jstab_list[_nid].tabs[_tab_id].ctime = stdlib.time();
		}
	}


