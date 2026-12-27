

	// verificar se há udialog em execuçao
	function udialog_status(){
		return(stdlib.getdom('udialog')? 1:0);
	}
	
	// verificar se a udialog visivel ja foi fechada e esta apenas sumindo (fade do udialog_drop)
	function udialog_is_closing(){
		var _box = stdlib.getdom(udialog_sid);
		return((_box && 'object'==typeof(_box._fade))? 1:0);
	}

	// cancelar o fade em andamento, para o timer dele nao atingir a proxima udialog
	function udialog_stop_fade(){
		if(!udialog_is_closing()) return;
		var _box = stdlib.getdom(udialog_sid);
		if(_box._fade._st) window.clearTimeout(_box._fade._st);
	}

	// verificar se uma udialog esta registrada
	function udialog_checkup(_xid){
		var _nid = stdlib.importxid(_xid);
		if('object'==typeof(udialog_list[_nid])) return(1);
		return(0);
	}

	// remover udialog do cenario neutralidando-a
	function udialog_drop(_nid){

		// destruir ubuttons
		ubuttons_destroy(udialog_list[_nid].ubtn_sid);
		
		// eventos de destruição relacionado
		if('function'==typeof(udialog_list[_nid].ondestroy)) udialog_list[_nid].ondestroy(_nid, udialog_list[_nid]);
		
		// destruir box do udialog - tentar fade
		if(!anim.fade(udialog_list[_nid].sid, {time: 100, drop: true, ondrop: function(){ stdlib.domdelete('udialog'); } })){
			// deletar dom da janela
			stdlib.domdelete(udialog_list[_nid].sid);
			// destruir pelicula modal
			stdlib.domdelete('udialog');
		}
		// destruir slot
		udialog_list[_nid] = false;

	}

	// chamar destroy de dentro do VM (so por causa do IE isso é necesessario)
	function udialog_inside_destroy(_nid){udialog_destroy(udialog_destroy);}

	// destruir udialog - janela box apenas, mantem pelicula
	function udialog_destroy(_xid){
		var _nid = stdlib.importxid(_xid);

		var _sid = '';
		if('object'==typeof(udialog_list[_nid])) _sid = udialog_list[_nid].sid;
		
		// desmontar udialog
		udialog_drop(_nid);
		
		// procurar proxima udialog enfileirada
		var _next_nid = 0;
		var _next_order = 0;
		var _idx_nid;
		for(_idx_nid in udialog_list){
			// slot morto
			if('object'!=typeof(udialog_list[_idx_nid])) continue;
			
			// testar procurando menor prioridade
			if(!_next_order || udialog_list[_idx_nid].order < _next_order){
				_next_order = udialog_list[_idx_nid].order;
				_next_nid = _idx_nid;
			}
		}
		// executar udialog na espera
		if(udialog_checkup(_next_nid)){
			var _sid = udialog_list[_next_nid].sid;
			udialog(_sid, udialog_list[_next_nid]);
		}
		
			
	}



	// Reiniciar lista vazia na ausencia de componentes
	function udialog_cleanup(_nid){
		if(!stdlib.objcountobj(udialog_list)) udialog_list = {};
	}

	// Limpar registro do componente
	function udialog_clean(_nid){
		if('undefined'!=typeof(udialog_list[_nid])) udialog_list[_nid] = false;
	}










