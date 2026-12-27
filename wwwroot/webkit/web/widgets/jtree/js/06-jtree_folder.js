// Abrir e fechar pastas


	function jtree_open(_xid, _item_id){
		return jtree_set_open(_xid, _item_id, true);
	}

	function jtree_close(_xid, _item_id){
		return jtree_set_open(_xid, _item_id, false);
	}

	function jtree_toggle(_xid, _item_id){
		var _tree = jtree_obj(_xid);
		if(!_tree || !_tree.nodes[_item_id]) return false;
		return jtree_set_open(_xid, _item_id, !_tree.nodes[_item_id].is_open);
	}

	function jtree_set_open(_xid, _item_id, _is_open){
		var _tree = jtree_obj(_xid);
		if(!_tree || !_tree.nodes[_item_id]) return false;
		if(!jtree_change_folder(_tree, _tree.nodes[_item_id], _is_open)) return false;
		jtree_memory_save(_tree);
		return true;
	}

	function jtree_open_all(_xid){
		return jtree_set_open_all(_xid, true);
	}

	function jtree_close_all(_xid){
		return jtree_set_open_all(_xid, false);
	}

	function jtree_set_open_all(_xid, _is_open){
		var _tree = jtree_obj(_xid);
		if(!_tree) return false;
		for(var _id in _tree.nodes) jtree_change_folder(_tree, _tree.nodes[_id], _is_open);
		jtree_memory_save(_tree);
		return true;
	}

	// Abrir todas as pastas que levam ao item
	function jtree_open_to(_xid, _item_id){
		var _tree = jtree_obj(_xid);
		if(!_tree || !_tree.nodes[_item_id]) return false;

		// subir de pai em pai. Parar em pasta ja visitada evita laco infinito
		// se o menu tiver itens que apontam um para o outro
		var _visited = Object.create(null);
		var _parent = _tree.nodes[_tree.nodes[_item_id].item.parent];
		while(_parent && _parent.id!='main' && !_visited[_parent.id]){
			_visited[_parent.id] = true;
			jtree_change_folder(_tree, _parent, true);
			_parent = _tree.nodes[_parent.item.parent];
		}
		jtree_memory_save(_tree);
		return true;
	}

	// Mudar o estado de uma pasta e atualizar a tela. A raiz fica sempre aberta
	function jtree_change_folder(_tree, _node, _is_open){
		if(_node.id=='main' || !jtree_is_folder(_node)) return false;
		_node.is_open = _is_open;
		_tree.memory[_node.id] = (_is_open ? 1 : 0);
		jtree_redraw_node(_tree, _node);
		return true;
	}


	// Memoria das pastas: dura enquanto a guia do navegador estiver aberta

	function jtree_memory_key(_tree){
		return 'jtree:' + location.pathname + ':' + _tree.sid;
	}

	function jtree_memory_load(_tree){
		var _memory = false;
		if(_tree.remember){
			// sessionStorage pode estar bloqueado ou com conteudo invalido
			try{ _memory = JSON.parse(sessionStorage.getItem(jtree_memory_key(_tree))); }catch(_e){}
		}
		return (_memory && 'object'==typeof(_memory) ? _memory : {});
	}

	function jtree_memory_save(_tree){
		if(!_tree.remember) return;
		try{ sessionStorage.setItem(jtree_memory_key(_tree), JSON.stringify(_tree.memory)); }catch(_e){}
	}
