// Destaque (selecao) de um item


	// Destacar item, abrindo as pastas ate ele. Nao dispara onclick
	function jtree_select(_xid, _item_id){
		var _tree = jtree_obj(_xid);
		if(!_tree || !jtree_change_selection(_tree, _item_id)) return false;
		jtree_open_to(_xid, _item_id);
		return true;
	}

	function jtree_unselect(_xid){
		var _tree = jtree_obj(_xid);
		if(!_tree) return false;
		var _old = _tree.nodes[_tree.selected];
		_tree.selected = '';
		if(_old) jtree_redraw_node(_tree, _old);
		return true;
	}

	function jtree_get_selected(_xid){
		var _tree = jtree_obj(_xid);
		return (_tree ? _tree.selected : '');
	}

	// Pastas nao sao destacadas: o clique nelas abre e fecha
	function jtree_can_select(_tree, _node){
		return !!(_node && _node.id!='main' && _tree.use_selection && _node.item.select && !jtree_is_folder(_node));
	}

	// Mover o destaque para outro item
	function jtree_change_selection(_tree, _item_id){
		var _new = _tree.nodes[_item_id];
		var _old = _tree.nodes[_tree.selected];
		if(!jtree_can_select(_tree, _new)) return false;
		_tree.selected = _new.id;
		if(_old) jtree_redraw_node(_tree, _old);
		jtree_redraw_node(_tree, _new);
		return true;
	}

	// Na construcao: manter o destaque atual ou usar o primeiro item com start_selected
	function jtree_restore_selection(_tree){
		if(jtree_can_select(_tree, _tree.nodes[_tree.selected])) return;
		_tree.selected = '';
		for(var _id in _tree.nodes){
			var _node = _tree.nodes[_id];
			if(_node.item.start_selected && jtree_can_select(_tree, _node)){
				_tree.selected = _id;
				return;
			}
		}
	}
