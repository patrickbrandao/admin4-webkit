
/*
	variaveis globais e objetos

*/


function jmainmenu_properties(_sid, _config){

		var _mnu = {
		/* --------------------------------- PROPRIEDADES --------------------------------- */
			/* identificacao da janela */
			nid: 0,						/* identificador da janela - numerico */
			sid: '',						/* identificador de janela - string */
			domid: '',						/* preenche o DOM com esse id caso ele seja especificado e exista */
			
			// espacamentos
			top: 10,					// distancia do topo
			left: 10,					// distancia da lateral
			
			/* stilo: like (baixakijogos) */
			style: 'like',
	
			/* eventos locais */
			onload: false,					/* funcao quando o mainmenu estiver pronto para uso */
	
			/* eventos */
			onclick: false,				/* quando qualquer menu for clicado, posterior ao onclick do item */
	
			// metodo de carregamento
			// - static - propriedade .menu pre-definida
			// - json - invoca motor para obter conteudo remotamente
			loadmethod: 'static',
	
			// tempo do preenchimento quando loadmethod: json
			ctime: 0,
	
			/* objeto de menus */
			menu: {},

			// profundidade
			z: 5000111
		};

		/* importar propriedades do parametro */
		if('object'==typeof(_config)) for(var _kx in _config) _mnu[_kx]=_config[_kx];

		/* dados devem estar em forma de objeto */
		if('object'!=typeof(_mnu.menu)) _mnu.menu = {};

		/* identificador de objeto */
		_mnu.sid = _sid;
		_mnu.nid = stdlib.str2number(_sid);

		/* dom sem espacoes */
		if('string'!=typeof(_mnu.domid) || _mnu.domid=='') _mnu.domid = _mnu.sid;

		// critica de estilos
		if('string'!=typeof(_mnu.style) || _mnu.style == '') _mnu.style = 'like';

		// ids internos
		_mnu._core_id = _mnu.sid+'_core';
		_mnu._main_id = _mnu.sid+'_main';
		_mnu._options_id = _mnu.sid+'_options';

		if(_mnu.loadmethod!='json') _mnu.loadmethod = 'static';

		return(_mnu);
}


// formatar objeto de opcao do menu
function jmainmenu_item_properties(_nid, _sid, _menu_id, _input_obj){

	var _mnu_item = {
		id: _sid+'_'+_menu_id,
		nid: _nid,
		sid: _sid,
	
		label: '',				// texto a ser exibido
	
		icon: '',				// nome da classe do icone
		show_icon: false,		// exibir o icone? sobrepoe opcao global do menue caso desativado
		value: _menu_id,		// valor do item em si
	
		enabled: true,			// menu ativo
		
		// menu pai
		parent: false,
		order: 0,
		
		// permitir multiplas instancias da acao?
		multi: 0,
		
		// permitir resize de wide?
		resizable: false,
	
		// cor de destaque
		color: 'hblue',
		
		// tipo:
		// - group: agrupa itens
		// - option: opcao clicavel
		type: 'option',
	
	
		// acao padronizada ao clicar (caso onclick nao anule a continuacao)
		// - url 		- abre nova janela blank
		// - wide		- padrao, abre janela wide
		// - window     - abrir nova janela com window.open
		// - jrpc       - executar procedimento remoto javascript
		action: '',
	
		// separador
		// 0=nenhum
		// 1=antes
		// 2=depois
		// 3=antes e depois
		separator: 0,

		// eventos da menu
		onclick: false		// evento ao clicar sobre a aba

	};

	// importar propriedades do parametro
	if('object'==typeof(_input_obj))
		for(var _kx in _input_obj)
			_mnu_item[_kx]=_input_obj[_kx];
		//-
	//-

	// criticas basicas
	if(_mnu_item.label=='') _mnu_item.label = 'Unamed menu';

	switch(_mnu_item.separator){
		case 1: case '1': case 'before':
			_mnu_item.separator = 1;
			break;
		case 2: case '2': case 'after':
			_mnu_item.separator = 2;
			break;
		case 3: case '3': case 'both':
			_mnu_item.separator = 3;
			break;
		default:
			_mnu_item.separator = 0;
			break;
	}	
	_mnu_item.separator = stdlib.toint(_mnu_item.separator);
	
	// sem icone
	if('string'!=typeof(_mnu_item.icon) || _mnu_item.icon == '') _mnu_item.show_icon = false;

	// acao
	switch(_mnu_item.action){
		case 'url':
		case 'wide':
		case 'window':
		case 'jrpc': break;
		default:
			_mnu_item.action = 'jrpc';
	}

	// critica de cor
	switch(_mnu_item.color){
		case 'hblue':
		case 'blue':
		case 'mblue':
		case 'dblue':
		case 'pool':
		case 'red':
		case 'purple':
		case 'orange':
		case 'green':
		case 'gray':
		case 'dark':
		case 'yellow':
			break;
		default:
			_mnu_item.color = 'red';
	}
	if(_mnu_item.type!='group') _mnu_item.type='option';

	// traducao automatica do titulo
	_mnu_item.label = jlang_detect(_mnu_item.label);
	_mnu_item.title = jlang_detect(_mnu_item.title);

	// domid
	_mnu_item.domid = (_mnu_item.id);

	return(_mnu_item);
}

// fazer consolidação dos dados oficiais de colunas visiveis
	function jmainmenu_sync_menu(_nid){

		/* tratar colunas e preparar cabeçalho */
		var _sid = jmainmenu_list[_nid].sid;
		var _menu = (jmainmenu_list[_nid].menu);

		var _item_id;
		var _i;
		if('object'!=typeof(_menu)) _menu = {};

		var _c = 0;
		for(_item_id in _menu){
			var _sid = jmainmenu_list[_nid].sid;
			var _opt = _menu[_item_id];
			// propriedades basicas fixas
			_opt.order = _c++;
			_opt.sid = jmainmenu_list[_nid].sid;

			// criticar propriedades
			_opt = jmainmenu_item_properties(_nid, _sid, _item_id, _menu[_item_id]);	
			_menu[_item_id] = _opt;
		}

		// itens de menu mestre
		jmainmenu_list[_nid].root_menu = {};

		// remover itens cujos pais nao constam
		for(_i = 0; _i < 3; _i++)
		for(_item_id in _menu){
			var _p = _menu[_item_id].parent;
			if('boolean'==typeof(_p) && !_p){
				// item root
				jmainmenu_list[_nid].root_menu[_item_id] = (_menu[_item_id]);
				continue;
			}

			// parent existe
			//stdlib.logit('menu: ');
			if('object'==typeof(_menu[_p])) continue;
			//if(stdlib.keyexist(_menu, _p)) continue;

			// parent nao existe!
			_menu[_item_id] = false;
			
		}

		// copiar para menu global
		jmainmenu_list[_nid].menu = {};
		jmainmenu_list[_nid].menu_count = 0;
		for(_item_id in _menu){
			if('boolean'==typeof(_menu[_item_id]) && !_menu[_item_id] ) continue;

			_menu[_item_id].order = (jmainmenu_list[_nid].menu_count);
			jmainmenu_list[_nid].menu[_item_id] = _menu[_item_id];

			// ordem da menu no indice
			jmainmenu_list[_nid].menu_count++;	
		}

	}


	// retorna objeto com todos os filhos de um determinado menu
	function jmainmenu_children(_nid, _parent_name){
		var _menu = {};
		for(var _kx in jmainmenu_list[_nid].menu)
			if(jmainmenu_list[_nid].menu[_kx].parent===_parent_name && jmainmenu_list[_nid].menu[_kx].type=='option')
				_menu[_kx] = jmainmenu_list[_nid].menu[_kx];
			
		
		return(_menu);
	}

	// retorna objeto com todos os grupos filhos de um determinado menu
	function jmainmenu_groups(_nid, _parent_name){
		var _menu = {};
		for(var _kx in jmainmenu_list[_nid].menu)
			if(jmainmenu_list[_nid].menu[_kx].parent===_parent_name && jmainmenu_list[_nid].menu[_kx].type=='group')
				_menu[_kx] = jmainmenu_list[_nid].menu[_kx];
		
		return(_menu);
	}




