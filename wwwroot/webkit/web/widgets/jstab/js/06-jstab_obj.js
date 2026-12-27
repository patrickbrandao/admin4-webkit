	// verificar se o estilo pertence a familia MinUI
	function jstab_is_minui(_style){
		return(_style=='minui' || _style=='minui-light' || _style=='minui-dark');
	}

	// classes CSS do estilo (instaladas no DOM superior)
	function jstab_style_class(_style){
		switch(_style){
			case 'minui-light': return 'jstab_minui minui_light';
			case 'minui-dark': return 'jstab_minui minui_dark';
			default: return 'jstab_' + _style;
		}
	}

	// classes CSS do icone de uma guia
	// nos estilos minui os icones Lucide viram mascara e assumem a cor do texto da guia
	function jstab_icon_class(_nid, _icon){
		var _prefix = jstab_list[_nid].icon_prefix;
		if(jstab_is_minui(jstab_list[_nid].style)){
			var _ip = stdlib.icon_parse(_icon, _prefix);
			if(!_ip || _ip.fam=='lu') return stdlib.icon_class(_icon, _prefix, true, 'lu:app-window');
		}
		return stdlib.icon_class(_icon, _prefix, false, 'sm:tab');
	}

	/* manipulacão de objetos do tipo jstab */
	function jstab_properties(_sid, _joinobj){
		var _mtab_obj = {

		/* --------------------------------- PROPRIEDADES --------------------------------- */
			/* identificacao da janela */
			sid: '',						/* identificador de jstab - string */
			nid: 0,						/* identificador numerico do tab - numerico */
	
			/* metodo de carregamento */
			domid: false,				/* nome id da tag que receberá todo o obojeto tab */
			nav_id: false,					/* dom dentro de domid que contera o div navegador entre tabs */
			console_id: false,				/* dom dentro do domid que conterá o div do conteudo (palco) */
	
			/*
				estilo da tab, aparencia
				win7		windows 7
				winxp		windows xp
				ie9			internet explorar 9
				of11		office 11 on-line
				yoo			estilo painel yootheme
				minui		janelas MinUI (xwhite/xblack/swhite/sblack), herda o tema claro/escuro da janela
				minui-light	minui com tema claro fixo
				minui-dark	minui com tema escuro fixo
			*/
			style: 'win7',

			// familia padrao dos icones das guias (sm, lu, bi...): icon:'add' -> sm:add
			// vazio = padrao do estilo (lu nos estilos minui, sm nos demais)
			icon_prefix: '',

			// posicao do menu, valido apenas para os estilos: zoho (descontinuado)
			position: '',
	
			/* propriedades pos-carregamento do tab */
			tabs: {},			/* objeto com colunas e seus nomes */
			tabs_count: 0,		/* numero corrente de tabs (uso interno) */
	
			/* controle de inicializacao */
			startup: 0,		/* flag de construção do tabframe */
		
			/* icones de enfeite */
			show_tab_icons: 1,		/* mostrar/ocultar icones no cabeçalho, 0=nao, 1=sim, 2=apenas icones */
	
			/* metodo de caregamento */
			preload: false,			/* carregar antes do click? true=sim, false=nao, padrao: false */
			unload: false,			/* descarregar (destruir conteudo da aba) quando perder selecao/foco? */
	
			/* parametro de selecao de tab */
			selected: '',		/* nome id da tab selecionada, a primeira por padrao caso vazio */
			selected_old: '',	/* selecao anterior a atual em .selected */
			first: '',			/* nome id da primeira tab, usada como padrao caso selected seja invalida ou nao exista */
			last: '',			/* nome id da ultima tab */
	
			/* captura de eventos do tab */
			ondblclick: false,	/* funcao a ser executada quando uma tab receber duplo clique */
			onclick: false,		/* funcao a ser executada quando uma tab receber duplo clique */
			onchange: false,	/* funcao a ser executada quando houver mudança de tab */
			onload: false,		/* funcao a ser executada quando o conteudo da tab for carregada */
			onselect: false,	/* funcao a ser executada quando uma tab for oficialmente selecionada */
			onquit: false,		/* funcao a ser executada quando uma tab for abandonada por causa de outra */
			onclose: false,		/* funcao a ser executada quando uma tab for fechada */
			onclosed: false,	/* funcao a ser executada apos uma tab ser totalmente fechada */

			/* dimensoes em pixels ou porcentagem */
			width: "100%",
			height: "100%",
			maximize: 0,		/* 0=usar width/height, 1=usar 100% do DOM superior */
	
			/* outras dimensoes */
			tab_height: 24	/* altura da tab */

		};
		/* importar propriedades do parametro */
		if('object'==typeof(_joinobj))
			for(var _kx in _joinobj)
				_mtab_obj[_kx]=_joinobj[_kx];

		/* ============================================================================= */

		/* usar sid como dom padrao */
		_mtab_obj.sid = _sid;
		if('string'!=typeof(_mtab_obj.domid)||_mtab_obj.domid=='') _mtab_obj.domid = _sid;

		// identificador do menu de selecao
		_mtab_obj.nav_id = "jstab_"+_sid+"_nav";
		
		// identificador da area de consoles
		_mtab_obj.console_id = "jstab_"+_sid+"_console";

		/* gerar id */
		_mtab_obj.nid = stdlib.str2number(_sid);
		
		_mtab_obj.show_tab_icons = stdlib.toint(_mtab_obj.show_tab_icons);
		_mtab_obj.preload = !!_mtab_obj.preload;
		_mtab_obj.unload = !!_mtab_obj.unload;

		/* consolidar tamanhos */
		if(_mtab_obj.width == '100%' && _mtab_obj.height == '100%') _mtab_obj.maximize = 1;

		// alinhamento
		switch(_mtab_obj.position){
			case 'left':
			case 'right':
			case 'top':
			case 'bottom':
				break;
			default:
				_mtab_obj.position = 'left';
		}

		switch(_mtab_obj.style){
			case 'ie9':
			case 'of11':
			case 'winxp':
			case 'yoo':
			case 'win7':
			case 'minui':
			case 'minui-light':
			case 'minui-dark':
				break;
			default:
				_mtab_obj.style = 'win7';
		}

		// familia de icones padrao do estilo
		if(!_mtab_obj.icon_prefix) _mtab_obj.icon_prefix = jstab_is_minui(_mtab_obj.style) ? 'lu' : 'sm';

		return(_mtab_obj);
	}

