


// Eventos na arvore


	// Click sobre item
	function jstree_onclick(_nid, _item_id){

		//stdlib.logit('jstree_onclick('+_nid+','+_item_id+') start');
		var _err = 0;
		if(!_err && 'object'!=typeof(jstree_list[_nid])) _err=1;
		if(!_err && 'object'!=typeof(jstree_list[_nid].itree)) _err=2;
		if(!_err && 'object'!=typeof(jstree_list[_nid].menu)) _err=3;
		if(!_err && 'object'!=typeof(jstree_list[_nid].menu[_item_id])) _err=4;
		if(_err) return _err;

		var _obj = jstree_list[_nid].menu[_item_id];

		// evento do menu
		if('function'==typeof(jstree_list[_nid].onclick)) jstree_list[_nid].onclick(_nid, _item_id, _obj);
		// evento do item
		if('function'==typeof(jstree_list[_nid].menu[_item_id].onclick)) jstree_list[_nid].menu[_item_id].onclick(_nid, _item_id, _obj);

		return _err;
	}

	// Mouse Over em opcao de menu
	function jstree_mouse_over(_nid, _item_id){
		if(!jstree_item_exist(_nid, _item_id)) return 0;
		var _obj = jstree_list[_nid].menu[_item_id];

		// evento do menu
		if('function'==typeof(jstree_list[_nid].onmouseover)) jstree_list[_nid].onmouseover(_nid, _item_id, _obj);
		// evento do item
		if('function'==typeof(jstree_list[_nid].menu[_item_id].onmouseover)) jstree_list[_nid].menu[_item_id].onmouseover(_nid, _item_id, _obj);

	}

	// Mouse Out em opcao de menu
	function jstree_mouse_out(_nid, _item_id){
		if(!jstree_item_exist(_nid, _item_id)) return 0;
		var _obj = jstree_list[_nid].menu[_item_id];

		// evento do menu
		if('function'==typeof(jstree_list[_nid].onmouseout)) jstree_list[_nid].onmouseout(_nid, _item_id, _obj);
		// evento do item
		if('function'==typeof(jstree_list[_nid].menu[_item_id].onmouseout)) jstree_list[_nid].menu[_item_id].onmouseout(_nid, _item_id, _obj);

	}

	// Click sobre pasta
	function jstree_onfolderclick(_nid, _item_id){
		// evento do item
		var _r = true;
		if('function'==typeof(jstree_list[_nid].onfolderclick)){
			var _obj = jstree_list[_nid].menu[_item_id];
			_r = jstree_list[_nid].onfolderclick(_nid, _item_id, _obj);
			if(typeof(_r)!='boolean') _r = true;
		}
		return _r;
	}





