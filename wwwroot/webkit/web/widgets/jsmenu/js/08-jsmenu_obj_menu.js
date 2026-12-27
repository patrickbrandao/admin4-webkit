

/* manipulacão de objetos tipo coluna */
	function jsmenu_menu_properties(_menu_id, _input_obj, _sid, _nid){
		var menu_obj = {

			id: _menu_id,
			label: '',			/* texto a ser exibido */
	
			icon: _menu_id,		/* nome da classe do icone */
			show_icon: false,		/* exibir o icone? sobrepoe opcao global do menue caso desativado */
			parent: '',			/* menu a que esta associado */
			value: _menu_id,		/* valor do item em si */
	
			/* menu ativo */
			enabled: true,
	
			/* separador */
			separator: 0,		/* 0=nenhum, 1=antes, 2=depois, 3=antes e depois */
	
			/* eventos da menu */
			onclick: false		/* evento ao clicar sobre a aba */

		};
		
		/* importar propriedades do parametro */
		if('object'==typeof(_input_obj)) for(var _kx in _input_obj) menu_obj[_kx]=_input_obj[_kx];

		// criticas basicas
		if(menu_obj.label=='') menu_obj.label = 'Unamed menu';
		menu_obj.enabled = (menu_obj.enabled?true:false);
	
	
		switch(menu_obj.separator){
			case 1: case '1': case 'before':
				menu_obj.separator = 1;
				break;
			case 2: case '2': case 'after':
				menu_obj.separator = 2;
				break;
			case 3: case '3': case 'both':
				menu_obj.separator = 3;
				break;
			default:
				menu_obj.separator = 0;
				break;
		}	
		menu_obj.separator = stdlib.toint(menu_obj.separator);
		
		// traducao automatica do menu
		menu_obj.label = jlang_detect(menu_obj.label);

		return(menu_obj);
	}


/* fazer consolidação dos dados oficiais de colunas visiveis */
	function jsmenu_sync_menu(_nid){

		/* tratar colunas e preparar cabeçalho */
		var _menu = jsmenu_list[_nid].menu;
		jsmenu_list[_nid].menu = {};
		if('object'!=typeof(_menu)) _menu = {};
		jsmenu_list[_nid].menu_count = 0;

		for(var _kx in _menu){
			var _sid = jsmenu_list[_nid].sid;
			// propriedades basicas fixas
			_menu[_kx].order = jsmenu_list[_nid].menu_count;
			_menu[_kx].sid = jsmenu_list[_nid].sid;

			// criticar propriedades
			jsmenu_list[_nid].menu[_kx]=jsmenu_menu_properties(_kx, _menu[_kx], _sid, _nid);
			
			// ordem da menu no indice
			jsmenu_list[_nid].menu_count++;	
		}

	}

