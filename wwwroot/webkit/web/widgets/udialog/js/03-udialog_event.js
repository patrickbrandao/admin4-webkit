

// clique em qualquer botao da barra
function udialog_click(_nid, _ubtn_nid, _ubtn_item_id, _ubtn_item_obj){
	if(!udialog_checkup(_nid)){
		return(-1);
	}
	//stdlib.debug("nid["+_nid+"] ubtn_nid["+_ubtn_nid+"] ubtn_item_id["+_ubtn_item_id+"] ubtn_item_obj["+stdlib.debugobj(_ubtn_item_obj)+"]", true);
	
	// evento do programador
	var _ev = true;
	var _close = false;
	if('function'==typeof(udialog_list[_nid].onclick)){
		_ev = udialog_list[_nid].onclick(_nid, _ubtn_item_id, _ubtn_item_obj);
		if('boolean'!=typeof(_ev)) _ev = true;
	}
	
	// evento de confirmacao/cancelamento
	if(_ev){
		// ativar close padrao apenas se onclick permitir fechamento
		_close = true;
		switch(_ubtn_item_obj.status){
			case 'default':
				// tipo conclusivo afirmativo
				if('object'==typeof(udialog_list[_nid]) && 'function'==typeof(udialog_list[_nid].onconfirm)){
					_close = udialog_list[_nid].onconfirm(_nid, _ubtn_item_id, _ubtn_item_obj);
					if('boolean'!=typeof(_close)) _close = true;
				}
				break;
			case 'cancel':
				// tipo conclusivo afirmativo
				if('object'==typeof(udialog_list[_nid]) && 'function'==typeof(udialog_list[_nid].oncancel)){
					_close = udialog_list[_nid].oncancel(_nid, _ubtn_item_id, _ubtn_item_obj);
					if('boolean'!=typeof(_close)) _close = true;
				}
				break;
		}
	}
	
	// analisar fechamento
	if(_close){
		// fechar udialog
		udialog_close(_nid);
	}
	
	// retornar saidas das funçoes do programador para o evento onclick do ubuttons
	return(_ev);
	
}

