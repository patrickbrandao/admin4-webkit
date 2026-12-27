/*
	Eventos

	oncellclick: ao clicar na celula
	jgrid_oncelldblclick: duplo clique na celula

*/

	/* ao clicar na celula */
	function jgrid_oncellclick(_nid, _cel_id){
		if('object'!=typeof(jgrid_list[_nid])) return;

		jgrid_list[_nid].cell_click_return = true;

		// invocar evento no click da celula
		if(typeof(jgrid_list[_nid].oncellclick)=='function'){
			var _cell_obj = {};
			// obter objeto com linha inteira
			if(typeof(jgrid_list[_nid].list[_cel_id])=='object')
				_cell_obj = jgrid_list[_nid].list[_cel_id];
			//-
			var _r = jgrid_list[_nid].oncellclick(_nid, _cel_id, _cell_obj);
			if(typeof(_r)=='boolean') jgrid_list[_nid].cell_click_return = _r;
		}

	}
	/* duplo click sobre a celula */
	function jgrid_oncelldblclick(_nid, _cel_id){
		if('object'!=typeof(jgrid_list[_nid])) return;

		jgrid_list[_nid].cell_click_return = true;

		// invocar evento no click da celula
		if(typeof(jgrid_list[_nid].oncelldblclick)=='function'){
			var _cell_obj = {};
			// obter objeto com linha inteira
			if(typeof(jgrid_list[_nid].list[_cel_id])=='object')
				_cell_obj = jgrid_list[_nid].list[_cel_id];
			//-
			var _r = jgrid_list[_nid].oncelldblclick(_nid, _cel_id, _cell_obj);
			if(typeof(_r)=='boolean') jgrid_list[_nid].cell_click_return = _r;
		}
	}

	/* mouse passado encima da celula */
	function jgrid_onmouseover(_nid, _cel_id){
		if('object'!=typeof(jgrid_list[_nid])) return;
		// obter objeto com linha inteira
		if(typeof(jgrid_list[_nid].list[_cel_id])=='object'){
			var _cell_obj = jgrid_list[_nid].list[_cel_id];
			var _r = jgrid_list[_nid].onmouseover(_nid, _cel_id, _cell_obj);
		}
	}

	/* mouse retirado de cima da celula */
	function jgrid_onmouseout(_nid, _cel_id){
		if('object'!=typeof(jgrid_list[_nid])) return;
		// obter objeto com linha inteira
		if(typeof(jgrid_list[_nid].list[_cel_id])=='object'){
			var _cell_obj = jgrid_list[_nid].list[_cel_id];
			var _r = jgrid_list[_nid].onmouseout(_nid, _cel_id, _cell_obj);
		}
	}


/* controle de selecao de linhas --------------------------------------------------------------------------- */

	// obter selecao
	function jgrid_getselect(_xid){
		var _ret = {
			count: 0,						// numero de itens
			selmode: 0,						// modo de selecao
			selected: false, value:false,	// valor quando selmode=1
			selecteds: false				// objeto com valores, quando selmode=2
		};
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jgrid_list[_nid])) return(_ret);

		// modo de selecao
		_ret.selmode = jgrid_list[_nid].selmode;
		_ret.count = jgrid_list[_nid].selcount;
		_ret.index = jgrid_list[_nid].index;
		if(_ret.selmode==1){
			if(_ret.count) _ret.selected = jgrid_list[_nid].selected;
			_ret.value = _ret.selected;
		}else{
			_ret.value = _ret.selecteds;
		}
		return(_ret);
	}

	// remover selecao da(s) linha(s)
	function jgrid_unselect(_xid){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jgrid_list[_nid])) return false;

		// proibido desmarcar
		if(!jgrid_list[_nid].unselect) return false;

		// desmarcar
		jgrid_list[_nid].selected = false;
		stdlib.css(jgrid_list[_nid].selected_domid, 'jgrid_row');
		stdlib.css(jgrid_list[_nid].selected_domid, '');
		jgrid_list[_nid].selcount = 0;
		jgrid_list[_nid].selected_domid = '';
		jgrid_list[_nid].selecteds = false;
	
		return true;
	}

	// selecionar celula
	// informar ID do objeto
	function jgrid_select(_nid, _cell_idx){
		var _value = false;

		return _value;
	}





