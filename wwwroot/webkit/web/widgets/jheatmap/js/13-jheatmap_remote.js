// Carga remota dos dados pelo motor XHR (cm_engine_*)


	function jheatmap_remote_up(_nid){
		var _map = jheatmap_component_get(_nid);
		if(!_map) return false;

		// a resposta e' tratada em jheatmap_reply(): o motor nao deve inserir o texto no
		// elemento, executar scripts nem destruir o mapa ao terminar
		_map.inner = false;
		_map.exec = false;
		_map.cleanup = false;
		cm_engine_play(_nid, 'jheatmap');
		return true;
	}

	// Receber o JSON do servidor: os mesmos campos de jheatmap_set()
	function jheatmap_reply(_nid, _json){
		return jheatmap_set(_nid, _json);
	}
