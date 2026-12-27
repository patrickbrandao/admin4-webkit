/* gerenciamento de conexao remota para preenchimento de conteudo das frames via XHR (html remoto com suporte a eval) */

	/* iniciar motor XHR para obtencão de conteudo de uma frame */
	function jframe_xhrframe_up(_nid, _frame_id){
/*
		if('object'!=typeof(jframe_list[_nid].frames)) return(false);
		if('object'!=typeof(jframe_list[_nid].frames[_frame_id])) return(false);

		// limpar antes de iniciar
		jframe_xhrframe_clean(_nid, _frame_id);

		// iniciar carregamento
		jframe_xhrframe_play(_nid, _frame_id);

		// ativar monitor em modo interval
		jframe_xhrframe_engine(_nid, true);
*/
// @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
		if('object'!=typeof(jframe_list[_nid].frames)) return false;
		if('object'!=typeof(jframe_list[_nid].frames[_frame_id])) return false;

		var _idx;
		var _frame = jframe_list[_nid].frames[_frame_id];
		var _remote_sid = jframe_list[_nid].frames[_frame_id].remote_sid;
		var _remote_nid = jframe_list[_nid].frames[_frame_id].remote_nid;

		// montar prototipo de motor
		var _frame_engine = (_frame);

		// identificacao		
		_frame_engine.sid = _remote_sid;
		_frame_engine.nid = _remote_nid;

		// propriedades remotas
		//_frame_engine.domid = jframe_list[_nid].frames[_frame_id].comid;
		_frame_engine.loadmethod = 'xhr';
		_frame_engine.exec = true;
		_frame_engine.inner = true;
		_frame_engine.onreply = (jframe_list[_nid].frames[_frame_id].onreply);

		// propriedades para callback, voltar dados para o componente principal
		_frame_engine.__nid = _nid;
		_frame_engine.__frame_id = _frame_id;

		// instalar em jframe_frm_list
		jframe_frm_list[_remote_nid] = _frame_engine;

		// disparar
		cm_engine_play(_remote_nid, 'jframe_frm');
	}


	// funcao de retorno remoto
	function jframe_frm_reply(_nid, _dt){
		var _frame_engine = jframe_frm_list[_nid];
		
		var __nid = _frame_engine.__nid;
		var __frame_id = _frame_engine.__frame_id;
		
		// confirmar existencia
		if('object'!=typeof(jframe_list[__nid])) return;
		if('object'!=typeof(jframe_list[__nid].frames[__frame_id])) return;

		// preencher variaveis sinalizando retorno
		jframe_list[__nid].frames[__frame_id].ctime = stdlib.utime();

	}



