// Eventos do mouse


	// Um unico ouvinte por evento, no elemento que envolve a arvore. Esse elemento e'
	// recriado a cada construcao, entao os ouvintes antigos somem junto com ele
	function jtree_bind_events(_tree){
		var _dom = stdlib.getdom(_tree.domid);
		if(!_dom || !_dom.firstChild) return;
		var _nid = _tree.nid;
		var _inside = _dom.firstChild;
		_inside.onclick = function(_ev){ jtree_on_click(_nid, _ev); };
		_inside.ondblclick = function(_ev){ jtree_on_item_event(_nid, _ev, 'ondblclick'); };
		_inside.onmouseover = function(_ev){ jtree_on_hover(_nid, _ev, 'onmouseover'); };
		_inside.onmouseout = function(_ev){ jtree_on_hover(_nid, _ev, 'onmouseout'); };
	}

	// No correspondente a linha em que esta o elemento html
	function jtree_node_of(_tree, _element){
		var _row = _element.closest('.jtree_row');
		if(!_row || !_row.hasAttribute('data-node')) return false;
		return _tree.nodes[_tree.node_ids[_row.getAttribute('data-node')]];
	}

	// Clique: na caixa [+]/[-], no nome da pasta ou no item
	function jtree_on_click(_nid, _ev){
		var _tree = jtree_component_get(_nid);
		var _node = (_tree ? jtree_node_of(_tree, _ev.target) : false);
		if(!_node) return;

		if(_ev.target.closest('.jtree_fold')){
			jtree_toggle(_nid, _node.id);
			return;
		}
		if(!_ev.target.closest('.jtree_link')) return;

		if(jtree_is_folder(_node)){
			if(jtree_allow_folder_click(_tree, _node)) jtree_toggle(_nid, _node.id);
			return;
		}
		// destacar antes: o evento do usuario pode reconstruir ou destruir a arvore
		jtree_change_selection(_tree, _node.id);
		jtree_fire(_tree, _node, 'onclick');
	}

	// onfolderclick retornando false impede a pasta de abrir/fechar
	function jtree_allow_folder_click(_tree, _node){
		if('function'!=typeof(_tree.onfolderclick)) return true;
		return (_tree.onfolderclick(_tree.nid, _node.id, _node.item)!==false);
	}

	// Entrada e saida do mouse, ignorando a passagem entre icone e texto do mesmo item
	function jtree_on_hover(_nid, _ev, _event_name){
		var _link = _ev.target.closest('.jtree_link');
		if(!_link) return;
		if(_ev.relatedTarget && _link.contains(_ev.relatedTarget)) return;
		jtree_on_item_event(_nid, _ev, _event_name);
	}

	// Evento que vale somente para itens (pastas nao)
	function jtree_on_item_event(_nid, _ev, _event_name){
		var _tree = jtree_component_get(_nid);
		if(!_tree || !_ev.target.closest('.jtree_link')) return;
		var _node = jtree_node_of(_tree, _ev.target);
		if(_node && !jtree_is_folder(_node)) jtree_fire(_tree, _node, _event_name);
	}

	// Executar o evento da arvore e depois o do item
	function jtree_fire(_tree, _node, _event_name){
		var _item = _node.item;
		if('function'==typeof(_tree[_event_name])) _tree[_event_name](_tree.nid, _node.id, _item);
		if('function'==typeof(_item[_event_name])) _item[_event_name](_tree.nid, _node.id, _item);
	}
