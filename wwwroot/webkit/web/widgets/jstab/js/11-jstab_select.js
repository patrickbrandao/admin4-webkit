
	// retornar aba mais provavel para selecao
	function jstab_tab_gethot(_nid){
		if(!jstab_checkup(_nid)) return false;
		
		// selecao atual
		var _s = jstab_list[_nid].selected;

		// selecao anterior a atual
		var _o = jstab_list[_nid].selected_old;

		// primeiro teste - selected - aba selecionada atualmente deve permanecer como preferencial
		if(jstab_tab_checkup(_nid, _s)) return _s;
		

		// segundo teste - old selected - ultima aba clicada tem a preferencia caso a atual tenha sido fechada
		if(jstab_tab_checkup(_nid, _o)) return _o;

		// terceiro teste - ultima aba ativa
		var _max = 0;
		var _tb = '';
		for(var _idx in jstab_list[_nid].tabs)
			if(jstab_tab_checkup(_nid, _idx))
				// aba existente e com click recente
				if(jstab_list[_nid].tabs[_idx].activity>_max){
					_max = jstab_list[_nid].tabs[_idx].activity;
					_tb = (_idx);
				}
			//-
		//-
		if(_tb!='') return _tb;

		// ferrou, se nao ha aba ativa, nenhuma que tenha sido clicada nem carregada,
		// resta procurar na lista de tabs se tem alguma que preste
		for(var _idx in jstab_list[_nid].tabs) if(jstab_tab_checkup(_nid, _idx)) return _idx;

		return false;
	}

	/* efetivar acao para tornar uma guia ativa (eventos previso associados ja foram executados) */
	function jstab_do_select(xid, _tab_id){
		var _nid = stdlib.importxid(xid);

		// abortar, tab mestre nao existe
		if(!jstab_checkup(_nid)) return(false);
		if(!jstab_tab_checkup(_nid, _tab_id)) return(false);

		// salvar informacoes antes de alterar algo
		var _start_selected = (jstab_list[_nid].selected);
		var _start_selected_old = (jstab_list[_nid].selected_old);
		var _play = true;

		// alterar CSS para colocar foco na guia desejada
		if(jstab_focus(_nid, _tab_id)){
			// sucesso tentando selecionar
			jstab_list[_nid].selected = _tab_id;				// guia ordenada passa a ser atual
		}else{
			// de errado, notificar isso
			jstab_list[_nid].selected = '';
			return false; // erro super inesperado!
		}

		// problema 1 - tentar selecionar uma guia que ja esta selecionada
		if(_tab_id==_start_selected) return false;
		
		var _sel = jstab_list[_nid].selected;

		// mudou, anotar como antigo
		jstab_list[_nid].selected_old = _start_selected;	// atual passa a ser antiga guia
		
		// atualizar tempo de atividade para que quando perder o foco, fique na lista de prioridade para recupera-lo
		jstab_list[_nid].tabs[_sel].activity = stdlib.microtime();

		// consultar funcao onselect do componente
		if('function'==typeof(jstab_list[_nid].onselect)) jstab_list[_nid].onselect(_nid, _sel, jstab_list[_nid].tabs[_sel]);
		
		// consultar funcao onselect da tab
		if('function'==typeof(jstab_list[_nid].tabs[_sel].onselect))
			_play = jstab_list[_nid].tabs[_sel].onselect(_nid, _sel, jstab_list[_nid].tabs[_sel]);
		//--

		// play do conteudo
		// verificar se conteudo da tab nao foi iniciado
		if(!jstab_list[_nid].tabs[_sel].ctime||jstab_list[_nid].tabs[_sel].renew) _play=true;

		// disparar preenchedor de conteudo
		if(_play) jstab_content_play(_nid, _sel);

		return true;

	}

	/* efetivar acao para tornar uma guia ativa (eventos previso associados ja foram executados) */
	function jstab_do_select_old(xid, _tab_id){
		var _nid = stdlib.importxid(xid);
		// abortar, tab mestre nao existe
		if(!jstab_checkup(_nid)) return(false);

		// variaveis uteis
		var _play = false;								// dar play no conteudo?
		var _sel_tab_id = '';							// tab_id da tab a ser selecionada
		var _r = false;									// retorno da tentativa de foco
		var _new_tabid = _tab_id;						// tab a ser focada
		var _startsel_tabid = jstab_list[_nid].selected;		// armazenar antiga opcao antes de salvar a nova
		var _old_tabid = '';							// armazenar antiga opcao antes de salvar a nova

		// tentar focar janela informada na funcao
		_r = jstab_focus(_nid, _new_tabid);
		if(_r){
			// encontrado na tab_id informada
			_sel_tab_id = _new_tabid; 
			_old_tabid = _startsel_tabid;
		}else{
			return(-1);
		}
		
		// armazenar!
		jstab_list[_nid].selected = _sel_tab_id;
		jstab_list[_nid].selected_old = _old_tabid;

		// se a janela selecionada for a mesma que ja esta armazenada, abortar para evitar
		// duplo disparo dos eventos
		if(_sel_tab_id==_startsel_tabid) return(-2);

		// executar evento onselect da tab escolhida
		if(_sel_tab_id!=_startsel_tabid){
			// disparar play de preenchimento de conteudo
			var play = true;

			// consultar funcao noselect do componente
			if('function'==typeof(jstab_list[_nid].onselect)){
				jstab_list[_nid].onselect(_nid, _sel_tab_id, jstab_list[_nid].tabs[_sel_tab_id]);
			}
			
			// consultar funcao onselect da tab
			if('function'==typeof(jstab_list[_nid].tabs[_sel_tab_id].onselect)){
				var _x;
				_x = jstab_list[_nid].tabs[_sel_tab_id].onselect(_nid, _sel_tab_id, jstab_list[_nid].tabs[_sel_tab_id]);
				if('boolean'==typeof(_x)) play = _x;
			}

			// play do conteudo
			// verificar se conteudo da tab nao foi iniciado
			if(!jstab_list[_nid].tabs[_sel_tab_id].ctime||jstab_list[_nid].tabs[_sel_tab_id].renew) play=true;

			// disparar preenchedor de conteudo
			if(play) jstab_content_play(_nid, _sel_tab_id);

		}

		// procurar antiga tab e invocar evento onquit
		if(jstab_tab_checkup(_nid, _old_tabid) && _old_tabid!=_sel_tab_id){
			
			// consultar funcao onquit do componente
			if('function'==typeof(jstab_list[_nid].onquit)){
				jstab_list[_nid].onquit(_nid, _old_tabid, _sel_tab_id);
			}

			// consultar funcao onquit da tab
			if('function'==typeof(jstab_list[_nid].tabs[_old_tabid].onquit)){
				jstab_list[_nid].tabs[_old_tabid].onquit(_nid, _old_tabid, _sel_tab_id);
			}
		}

		return(_r);

	}

	/* funcao API para selecionar tab */
	function jstab_select(xid, _tab_id){
		var _nid = stdlib.importxid(xid);
		// abortar, tab mestre nao existe
		if(!jstab_checkup(_nid)) return(false);
		
		// dar click interno
		var _r = jstab_tab_click(_nid, _tab_id);
		return(_r);
	}
