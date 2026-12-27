/* gerenciamento de conexao remota para preenchimento de conteudo das tabs via XHR (html remoto com suporte a eval) */

	/* iniciar motor XHR para obtencão de conteudo de uma tab */
	function jstab_xhrtab_up(_nid, _tab_id){
		if(!jstab_tab_checkup(_nid, _tab_id)) return(-10);
		var _idx;
		var _tab = jstab_list[_nid].tabs[_tab_id];
		var _remote_sid = jstab_list[_nid].tabs[_tab_id].remote_sid;
		var _remote_nid = jstab_list[_nid].tabs[_tab_id].remote_nid;

		// montar prototipo de motor
		var _tab_engine = (_tab);

		// identificacao		
		_tab_engine.sid = _remote_sid;
		_tab_engine.nid = _remote_nid;

		// propriedades remotas
		_tab_engine.domid = jstab_list[_nid].tabs[_tab_id].comid;
		_tab_engine.loadmethod = 'xhr';
		_tab_engine.exec = true;
		_tab_engine.inner = true;
		_tab_engine.onreply = (jstab_list[_nid].tabs[_tab_id].onreply);

		// propriedades para callback, voltar dados para o componente principal
		_tab_engine.__nid = _nid;
		_tab_engine.__tab_id = _tab_id;

		// instalar em jstab_tabs_list
		jstab_tabs_list[_remote_nid] = _tab_engine;

		// disparar
		cm_engine_play(_remote_nid, 'jstab_tabs');
		//stdlib.logit("Engine TAB Start nid=["+_nid+"] remote_nid=["+_remote_nid+"]");

	}

	// funcao de retorno remoto
	function jstab_tabs_reply(_nid, _dt){
		var _tab_engine = jstab_tabs_list[_nid];
		
		var __nid = _tab_engine.__nid;
		var __tab_id = _tab_engine.__tab_id;
		
		// confirmar existencia
		if('object'!=typeof(jstab_list[__nid])) return;
		if('object'!=typeof(jstab_list[__nid].tabs[__tab_id])) return;
		
		// executar on-load
		jstab_onload(__nid, __tab_id);
		
		// preencher variaveis sinalizando retorno
		jstab_list[__nid].tabs[__tab_id].ctime = stdlib.utime();

	//	stdlib.logit("Engine TAB REPLY from nid="+_nid);
	}

