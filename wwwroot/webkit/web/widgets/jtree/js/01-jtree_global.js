/*

	jtree - arvore de pastas e itens

	Usa o mesmo formato de menu e as mesmas opcoes do jstree, mas o codigo e'
	novo e procedural: cada etapa e' uma funcao pequena que recebe a arvore.

	Caminho dos dados, do menu ate a tela:

		menu (do usuario)  ->  nodes (hierarquia)  ->  html  ->  eventos
		                       04-jtree_nodes.js       05       08

	Exemplo:

		jtree('id_do_div', {
			title: 'Projeto',
			icon_prefix: 'lu',		// icones Lucide
			icon_size: 20,			// 16 (padrao), 18, 20, 24...
			menu: {
				src:   {label: 'src'},
				index: {label: 'index.js', icon: 'file-code', parent: 'src'}
			},
			onclick: function(_nid, _item_id, _item){ }
		});

	API (_xid = id do elemento ou _nid):

		jtree(_sid, _config)              criar a arvore, retorna _nid
		jtree_refresh(_xid, _config)      reconstruir (ou buscar o JSON de novo), alterando opcoes
		jtree_update(_xid)                reconstruir sem alterar opcoes
		jtree_destroy(_xid)               remover a arvore
		jtree_obj(_xid)                   objeto da arvore
		jtree_var(_xid, _nome)            uma propriedade da arvore
		jtree_item_exist(_xid, _item_id)  o item existe? (1/0)

		jtree_set_icon_size(_xid, _px)    trocar o tamanho dos icones sem reconstruir

		jtree_open(_xid, _item_id)        abrir pasta
		jtree_close(_xid, _item_id)       fechar pasta
		jtree_toggle(_xid, _item_id)      inverter pasta
		jtree_open_to(_xid, _item_id)     abrir todas as pastas ate o item
		jtree_open_all(_xid)              abrir todas as pastas
		jtree_close_all(_xid)             fechar todas as pastas

		jtree_select(_xid, _item_id)      destacar item (abre as pastas ate ele, nao dispara onclick)
		jtree_unselect(_xid)              remover o destaque
		jtree_get_selected(_xid)          id do item destacado ('' se nenhum)

*/

	// arvores existentes: _nid => objeto da arvore
	jtree_list = {};

	jtree_global = {
		// estilos que possuem css proprio (css/NN-jtree_<estilo>.css)
		styles: {simple: true},

		// limites do tamanho de icone, em pixels
		icon_size_default: 16,
		icon_size_min: 8,
		icon_size_max: 128,

		// icones de quem nao define .icon, por familia (icon_prefix).
		// Familia ausente usa as imagens do proprio estilo (ui/jtree_simple_*.png)
		default_icons: {
			lu: {folder: 'lu:folder', folder_open: 'lu:folder-open', page: 'lu:file'}
		}
	};
