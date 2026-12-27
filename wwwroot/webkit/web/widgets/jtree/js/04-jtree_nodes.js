/*
	Hierarquia da arvore

	O menu e' uma lista plana em que cada item aponta para o pai (.parent).
	Aqui ela vira um conjunto de nos em que cada pai conhece os filhos:

		_tree.nodes['main']  = raiz
		_tree.nodes[item_id] = {
			id:        id do item no menu
			number:    numero sequencial, usado nos ids do html
			item:      propriedades do item (jtree_item_properties)
			children:  ids dos filhos, na ordem do menu
			is_open:   pasta aberta?
			is_last:   ultimo filho do pai? (a linha vertical termina nele)
		}
*/

	function jtree_build_nodes(_tree){
		// Object.create(null): ids como "constructor" nao confundem com heranca
		_tree.nodes = Object.create(null);
		_tree.node_ids = [];

		// 1 - criar a raiz e um no por item
		jtree_add_node(_tree, 'main', {label: _tree.title, icon: _tree.icon});
		for(var _item_id in _tree.menu){
			if(_item_id!='main') jtree_add_node(_tree, _item_id, _tree.menu[_item_id]);
		}
		_tree.count = _tree.node_ids.length - 1;

		// 2 - ligar cada item ao pai. Item com pai inexistente nao aparece na arvore
		for(var _id in _tree.nodes){
			var _parent = _tree.nodes[_tree.nodes[_id].item.parent];
			if(_id!='main' && _parent) _parent.children.push(_id);
		}

		// 3 - com os filhos conhecidos, marcar o ultimo de cada pai e o estado das pastas
		for(var _id in _tree.nodes){
			var _node = _tree.nodes[_id];
			if(!jtree_is_folder(_node)) continue;
			var _last_id = _node.children[_node.children.length-1];
			_tree.nodes[_last_id].is_last = true;
			_node.is_open = jtree_starts_open(_tree, _node);
		}
	}

	function jtree_add_node(_tree, _item_id, _input){
		_tree.nodes[_item_id] = {
			id: _item_id,
			number: _tree.node_ids.length,
			item: jtree_item_properties(_item_id, _input),
			children: [],
			is_open: false,
			is_last: false
		};
		_tree.node_ids.push(_item_id);
	}

	// Pasta e' todo no que possui filhos
	function jtree_is_folder(_node){
		return (_node.children.length > 0);
	}

	// Estado inicial da pasta: escolha do usuario > expand da arvore > start_open do item
	function jtree_starts_open(_tree, _node){
		if(_node.id=='main') return true;
		if(Object.prototype.hasOwnProperty.call(_tree.memory, _node.id)) return !!_tree.memory[_node.id];
		if('boolean'==typeof(_tree.expand)) return _tree.expand;
		return !!_node.item.start_open;
	}

	// id do elemento html de uma parte do no: row (linha), icon ou children
	function jtree_dom_id(_tree, _node, _part){
		return 'jtree_' + _tree.nid + '_' + _part + '_' + _node.number;
	}
