// Propriedades da arvore e dos itens do menu


	// Objeto da arvore com os valores padroes + configuracao do usuario
	function jtree_properties(_sid, _config){
		var _tree = {
			// identificacao
			sid: '',					// id em texto, informado pelo usuario
			nid: 0,						// id numerico, chave em jtree_list
			domid: '',					// elemento que recebe a arvore (padrao: o proprio sid)

			// raiz da arvore
			title: 'Menu',				// texto da raiz
			icon: '',					// icone da raiz

			// conteudo
			loadmethod: 'static',		// static: usa .menu / json: busca o menu em .url
			menu: {},					// itens: {id: {label, parent, icon, ...}}, ver jtree_item_properties()

			// aparencia
			style: 'simple',			// estilo css
			use_lines: true,			// linhas pontilhadas ligando os itens
			icon_prefix: 'sm',			// familia dos icones sem prefixo (sm, lu, bi...)
			icon_size: jtree_global.icon_size_default,	// tamanho dos icones em pixels
			row_height: 0,				// altura da linha em pixels, 0 = conforme o icone
			font_size: 0,				// tamanho do texto em pixels, 0 = conforme o icone

			// comportamento
			expand: -1,					// true: inicia aberta / false: fechada / -1: start_open de cada item
			remember: true,				// lembrar pastas abertas/fechadas ao recarregar a pagina
			use_selection: true,		// destacar o item clicado

			// eventos: function(_nid, _item_id, _item)
			onclick: false,				// clique em item
			ondblclick: false,			// duplo clique em item
			onmouseover: false,			// mouse entrou no item
			onmouseout: false,			// mouse saiu do item
			onfolderclick: false,		// clique no nome da pasta; retornar false impede abrir/fechar
			onload: false,				// arvore construida: function(_nid)
			onreply: false,				// JSON recebido: function(_nid, _json)
										//   retornar false cancela; retornar objeto substitui o JSON

			// uso interno
			nodes: {},					// hierarquia montada por jtree_build_nodes()
			node_ids: [],				// numero do no => id do item
			count: 0,					// quantidade de itens
			selected: '',				// id do item destacado
			memory: {}					// pastas mexidas pelo usuario: {id: 1 aberta / 0 fechada}
		};

		jtree_import(_tree, _config);

		_tree.sid = _sid;
		_tree.nid = stdlib.importxid(_sid);
		if('string'!=typeof(_tree.domid) || _tree.domid=='') _tree.domid = _sid;

		jtree_normalize(_tree);
		_tree.memory = jtree_memory_load(_tree);
		return _tree;
	}

	// Copiar propriedades de _source para _target
	function jtree_import(_target, _source){
		if(!_source || 'object'!=typeof(_source)) return;
		for(var _name in _source) _target[_name] = _source[_name];
	}

	// Corrigir valores informados pelo usuario
	function jtree_normalize(_tree){
		if(!_tree.menu || 'object'!=typeof(_tree.menu)) _tree.menu = {};
		if(_tree.loadmethod!='json') _tree.loadmethod = 'static';
		_tree.icon_size = jtree_sanity_icon_size(_tree.icon_size);
		_tree.title = jlang_detect(_tree.title);

		// o motor cm_* tambem chama .onreply, depois da arvore pronta. Guardar em outro
		// nome garante uma unica chamada, antes da construcao (ver jtree_reply)
		if('function'==typeof(_tree.onreply)){
			_tree.onreply_menu = _tree.onreply;
			_tree.onreply = false;
		}
	}


	// Item do menu com valores padroes. Propriedades extras do usuario sao mantidas
	// e chegam aos eventos. O objeto original do usuario nao e' alterado
	function jtree_item_properties(_item_id, _input){
		var _item = {
			label: '',				// texto (aceita html), padrao: o id
			description: '',		// dica exibida com o mouse parado
			parent: 'main',			// id da pasta superior, 'main' = raiz
			value: '',				// valor livre
			icon: '',				// icone, ver stdlib.icon_class
			icon_open: '',			// icone da pasta aberta, padrao: o mesmo de .icon
			select: true,			// pode ser destacado?
			start_open: 0,			// pasta inicia aberta?
			start_selected: 0,		// item inicia destacado?

			// eventos do item, executados apos os da arvore
			onclick: false,
			ondblclick: false,
			onmouseover: false,
			onmouseout: false
		};
		jtree_import(_item, _input);

		_item.id = _item_id;
		if(jtree_is_empty(_item.label)) _item.label = _item_id;
		if(jtree_is_empty(_item.parent)) _item.parent = 'main';
		if(jtree_is_empty(_item.icon_open)) _item.icon_open = _item.icon;
		_item.label = jlang_detect(_item.label);
		_item.description = jlang_detect(_item.description);
		return _item;
	}

	// Valor nao informado? (zero e' um valor valido)
	function jtree_is_empty(_value){
		return (_value==='' || _value===false || _value===null || 'undefined'==typeof(_value));
	}
