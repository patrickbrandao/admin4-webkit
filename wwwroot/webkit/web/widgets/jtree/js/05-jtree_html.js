/*
	HTML da arvore

	Cada linha e' uma sequencia de celulas de mesma largura, seguida do link:

		[ recuo ][ recuo ][ juncao ][ icone + texto ]
		    |        |       |--

		recuo:  um por pasta superior, com a linha vertical se ela continua para baixo
		juncao: liga o item a linha do pai; nas pastas contem a caixa [+] / [-]

	As linhas e a caixa sao desenhadas em css, para acompanhar qualquer tamanho de icone.
*/

	function jtree_html_loading(){
		return '<div class="jtree_loading">' + jlang_detect('$loading') + '...</div>';
	}

	// Arvore completa
	function jtree_html(_tree){
		var _root = _tree.nodes['main'];
		var _css = 'jtree_inside' + (_tree.use_lines ? ' jtree_with_lines' : '');
		return '<div class="' + _css + '">'
			+ '<div class="jtree_row">'
			+ '<span class="jtree_root">' + jtree_html_label(_tree, _root) + '</span>'
			+ '</div>'
			+ jtree_html_children(_tree, _root, '')
			+ '</div>';
	}

	// Filhos de uma pasta. _indent = html das celulas de recuo que antecedem os filhos
	function jtree_html_children(_tree, _folder, _indent){
		var _html = '';
		for(var _i=0; _i<_folder.children.length; _i++){
			var _node = _tree.nodes[_folder.children[_i]];
			_html += jtree_html_row(_tree, _node, _indent);

			if(jtree_is_folder(_node)){
				// abaixo do ultimo filho a linha vertical nao continua
				var _cell = '<span class="jtree_cell' + (_node.is_last ? '' : ' jtree_line') + '"></span>';
				_html += '<div id="' + jtree_dom_id(_tree, _node, 'children') + '"'
					+ ' class="' + jtree_css_children(_node) + '">'
					+ jtree_html_children(_tree, _node, _indent + _cell)
					+ '</div>';
			}
		}
		return _html;
	}

	// Linha de um item ou pasta
	function jtree_html_row(_tree, _node, _indent){
		var _title = '';
		if(!jtree_is_empty(_node.item.description))
			_title = ' title="' + stdlib.htmlentities(_node.item.description, 'ENT_COMPAT', '', false) + '"';

		return '<div class="' + jtree_css_row(_tree, _node) + '"'
			+ ' id="' + jtree_dom_id(_tree, _node, 'row') + '" data-node="' + _node.number + '">'
			+ _indent
			+ jtree_html_junction(_node)
			+ '<a class="jtree_link"' + _title + '>' + jtree_html_label(_tree, _node) + '</a>'
			+ '</div>';
	}

	// Celula que liga o item a linha do pai, com a caixa [+] / [-] nas pastas
	function jtree_html_junction(_node){
		var _css = 'jtree_cell jtree_junction' + (_node.is_last ? ' jtree_junction_last' : '');
		if(!jtree_is_folder(_node)) return '<span class="' + _css + '"></span>';
		return '<span class="' + _css + ' jtree_fold"><span class="jtree_box"></span></span>';
	}

	// Icone e texto
	function jtree_html_label(_tree, _node){
		return '<span id="' + jtree_dom_id(_tree, _node, 'icon') + '"'
			+ ' class="' + jtree_css_icon(_tree, _node) + '"></span>'
			+ '<span class="jtree_label">' + _node.item.label + '</span>';
	}


	// Classes css que dependem do estado do no. Usadas para gerar o html e
	// tambem para atualiza-lo quando o estado muda (jtree_redraw_node)

	function jtree_css_row(_tree, _node){
		var _css = 'jtree_row';
		if(jtree_is_folder(_node)) _css += (_node.is_open ? ' jtree_opened' : ' jtree_closed');
		if(_tree.selected===_node.id) _css += ' jtree_selected';
		return _css;
	}

	function jtree_css_children(_node){
		return 'jtree_children' + (_node.is_open ? '' : ' jtree_hidden');
	}

	function jtree_css_icon(_tree, _node){
		var _is_folder = (_node.id=='main' || jtree_is_folder(_node));
		var _is_open = (_node.id=='main' || (_is_folder && _node.is_open));

		// icone definido no item
		var _css = jtree_icon_class(_tree, _is_open ? _node.item.icon_open : _node.item.icon);
		if(_css!='') return 'jtree_icon ' + _css;

		// icone padrao: da familia da arvore ou, se ela nao tiver, imagem do estilo
		var _type = (_is_folder ? (_is_open ? 'folder_open' : 'folder') : 'page');
		var _defaults = jtree_global.default_icons[stdlib.icon_prefix(_tree.icon_prefix)];
		if(_defaults) return 'jtree_icon ' + jtree_icon_class(_tree, _defaults[_type]);
		return 'jtree_icon jtree_icon_' + _type;
	}

	// Classe do icone pelo nome ('' se vazio ou invalido)
	function jtree_icon_class(_tree, _icon){
		if('string'!=typeof(_icon) || _icon=='') return '';
		return stdlib.icon_class(_icon, _tree.icon_prefix);
	}

	// Atualizar na tela uma linha cujo estado mudou (aberta/fechada, destacada)
	function jtree_redraw_node(_tree, _node){
		stdlib.css(jtree_dom_id(_tree, _node, 'row'), jtree_css_row(_tree, _node));
		stdlib.css(jtree_dom_id(_tree, _node, 'icon'), jtree_css_icon(_tree, _node));
		stdlib.css(jtree_dom_id(_tree, _node, 'children'), jtree_css_children(_node));
	}


	// Medidas da arvore em pixels, todas derivadas do tamanho do icone.
	// Larguras e alturas sao pares para o pontilhado (1px sim, 1px nao) casar entre as linhas
	function jtree_sizes(_tree){
		var _icon = _tree.icon_size;
		var _row_min = _icon + 2;		// icone + 1px de borda em cima e embaixo
		var _row = stdlib.toint(_tree.row_height);
		var _font = stdlib.toint(_tree.font_size);
		var _growth = Math.max(0, _icon - 16);	// quanto passa do tamanho classico

		if(_row <= 0) _row = Math.max(18, _row_min);
		if(_font <= 0) _font = 11 + Math.floor(_growth / 4);
		return {
			icon: _icon,
			row: jtree_even(Math.max(_row, _row_min)),
			cell: jtree_even(Math.max(16, _icon)),
			box: 9 + 2 * Math.floor(_growth / 8),	// impar, para o sinal [+] ter centro
			font: _font
		};
	}

	// Arredondar para cima ate um numero par
	function jtree_even(_number){
		return _number + (_number % 2);
	}

	// Publicar as medidas como variaveis css (--jtree-icon, --jtree-row...)
	function jtree_apply_sizes(_tree){
		var _dom = stdlib.getdom(_tree.domid);
		if(!_dom) return;
		var _sizes = jtree_sizes(_tree);
		for(var _name in _sizes) _dom.style.setProperty('--jtree-' + _name, _sizes[_name] + 'px');
	}
