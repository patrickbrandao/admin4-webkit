

// manipulacão de objetos tipo coluna
	function jstab_tabs_properties(_tab_id, _input_obj, _sid, _nid){
		var _tabobj = {
	
			// informacoes do componente
			nid: 0,
			sid: '',
	
			id: _tab_id,
			label: '',				// texto a ser exibido
	
			icon: _tab_id,			// nome da classe do icone
			show_icon: false,		// exibir o icone? sobrepoe opcao global do tabe caso desativado
			special: false,			// usar estilo especial de destaque?
			html: '',				// html estatico da tab
	
			comid: '',				// nome do domid que contera o conteudo console
			tabid: '',				// nome do domid que identifica a aba
			xdom: false,			// interno, objeto dom do console
			tablabel_id: '',		// id do dom que contem o label
			tabicon_id: '',			// id do dom que contem o icone
	
			loadmethod: 'html',
			// metodo de carregamento: html: obtem o array de .html | xhr/http: obtem conteudo remoto via XHR | iframe: carrega um iframe

			// controle de inicializacao
			startup: false,			// flag de construção do conteudo dessa tab
	
			// suporte a fechamento e clonagem
			closeable: false,		// ativar/desativar fechamento da aba
			clonable: false,		// ativar/desativar suporte a clonagem da aba
	
			// barra de rolagem
			scroll: -1,				// ativar barra de rolagem? 1=sim(padrao), 0=nao, 2=ocultar conteudo excedente
	
			// ordem na lista
			order: 0,
			click_count: 0,
	
			// eventos da tab
			onclick: false,			// evento ao clicar sobre a aba
			ondblclick: false,		// evento ao receber duplo clique a aba
			onselect: false,		// evento ao selecionar aba (com açao de carregamento ja disparada)
			onquit: false,			// evento ao selecionar outra aba e abandonar esta aba
			onclose: false,			// evento ao fechar a aba
			onclosed: false, 		// evento apos fechamento da aba
			oncreated: false,		// evento ao criar a aba
			onload: false,			// evento ao preencher o conteudo com html
			onreply: false,			// evento ao receber dados remotos

			// metodo de caregamento
			preload: -1,			// carregar antes do click? true=sim, false=nao, -1=usar do objeto superior, padrao: -1
			unload: -1,				// descarregar contudo quando aba perder foco?
	
			// sempre recarregar ao clicar?
			renew: 0,

			// registro timestamp+micro da ultimo foco nesta guia
			activity: 0,
	
			// registro do ultimo preenchimento do conteudo (antigo content_time)
			ctime: 0,				// timestamp do momento em que o conteudo foi preenchido, zero=a preencher
	
			// propriedades de carregamento remoto
			remote_sid: 0,			// sid do componente motor remoto hospedado em jstab_tabs_list
			remote_nid: 0,			// nid do componente motor remoto hospedado em jstab_tabs_list

			// exibir tab
			visible: true,

			// Estilo a colocar no style da DIV do conteudo
			style: ''
		};



		// importar propriedades do parametro
		if('object'==typeof(_input_obj))
			for(var _kx in _input_obj)
				_tabobj[_kx]=_input_obj[_kx];

		// criticas basicas
		if('string'==typeof(_tabobj['title']) && _tabobj['title'] !='')_tabobj.label = _tabobj.title;
		if(_tabobj.label=='')
			_tabobj.label = '$unamed_tab';

		// sanidade do loadmethod*/
		switch(_tabobj.loadmethod){
			case 'xhr':
			case 'x':
			case 'http':
				_tabobj.loadmethod = 'xhr';
				break;

			case 'url':
			case 'iframe':
				_tabobj.loadmethod = 'iframe';
				break;

			default:
				_tabobj.loadmethod = 'html';
		}

		// modo especial
		_tabobj.special = (_tabobj.special?true:false);
		_tabobj.show_icon = (_tabobj.show_icon?true:false);

		// travar dados do componente na aba
		_tabobj.nid = _nid;
		_tabobj.sid = _sid;

		// id do dom container
		_tabobj.comid = _sid + '_console_' + _tab_id;
		_tabobj.tabid = _sid + '_tab_' + _tab_id;
		_tabobj.tablabel_id = _sid + '_label_'+ _tab_id;
		_tabobj.tabicon_id = _sid + '_icon_'+ _tab_id;

		// tempo do ultimo click na aba
		_tabobj.activetime = 0;

		// id de componente motor
		_tabobj.remote_sid = _sid + '_remote_' + _tab_id;
		_tabobj.remote_nid = (100000 + _nid) + stdlib.str2number(_tab_id);

		// validar funcoes
		if('function'!=typeof(_tabobj.onclick)) _tabobj.onclick = false;
		if('function'!=typeof(_tabobj.onselect)) _tabobj.onselect = false;
		if('function'!=typeof(_tabobj.onquit)) _tabobj.onquit = false;
		if('function'!=typeof(_tabobj.onclose)) _tabobj.onclose = false;
		if('function'!=typeof(_tabobj.oncreated)) _tabobj.oncreated = false;
		if('function'!=typeof(_tabobj.onload)) _tabobj.onload = false;
		if('function'!=typeof(_tabobj.onreply)) _tabobj.onreply = false;

		// scroll numerico 
		_tabobj.scroll = stdlib.toint(_tabobj.scroll);
		if(_tabobj.scroll<0){
			if(_tabobj.loadmethod=='iframe'){
				_tabobj.scroll = 0;
			}else{
				// ativar por padrao 
				_tabobj.scroll = 1;
			}
		}

		// importar opcoes globais caso opcoes locais sejam omitidas
		if(_nid && _tabobj.preload == -1) _tabobj.preload = jstab_list[_nid].preload;
		if(_nid && _tabobj.unload == -1) _tabobj.unload = jstab_list[_nid].unload;
		_tabobj.renew = (_tabobj.renew?true:false);
		return(_tabobj);
	}

	// fazer consolidação dos dados oficiais de tabs visiveis
	function jstab_sync_tabs(_nid){
		var _idx;
		// tratar colunas e preparar cabeçalho, capturar guias par avariavel local
		var _tabs = (typeof(jstab_list[_nid].tabs)=='object' ? jstab_list[_nid].tabs : {} );
		
		// zerar guias oficiais
		jstab_list[_nid].tabs = {};
		jstab_list[_nid].tabs_count = 0;
		
		// percorrer uma a uma, sanatizar e publicar de volta
		for(_idx in _tabs){
			// propriedades basicas fixas
			_tabs[_idx].order = jstab_list[_nid].tabs_count++;

			var _tab = jstab_tabs_properties(_idx, _tabs[_idx], jstab_list[_nid].sid, _nid);

			// criticar propriedades
			jstab_list[_nid].tabs[_idx] = (_tab);

		}
	}

	// adicionar tab ao componente
	function jstab_addtab(_xid, _tab_id, _tab_obj, _set_focus){
		// obter nid do componente
		var _nid = stdlib.importxid(_xid);
		
		// impedir erros obvios
		if(!_nid) return(false);
		_tab_id = stdlib.trim(_tab_id);
		if(_tab_id=='') return(false);
		
		// objeto com opcoes da tab inexistente
		if('object'!=typeof(_tab_obj)) return(false);
		
		// componente inexistente
		if(!jstab_checkup(_nid)) return(false);
		
		// obter sid seguro
		var _sid = jstab_list[_nid].sid;
		
		// sanatizar propriedades do objeto
		var _obj = jstab_tabs_properties(_tab_id, _tab_obj, _sid, _nid);
		
		// ordem
		_obj.order = jstab_list[_nid].tabs_count++;
		
		// registrar tab
		jstab_list[_nid].tabs[_tab_id] = _obj;
		
		// garantir registro da tab no componente
		// preencher tabs
		jstab_load_tabs(_nid);

		// preencher consoles
		jstab_load_consoles(_nid);
		
		// foco nessa nova aba?
		if(!jstab_list[_nid].tabs_count) _set_focus = true;
		if('boolean'==typeof(_set_focus) && _set_focus){
			// foco na nova aba
			jstab_do_select(_nid, _tab_id);
		}else{
			// garantir foco na tab ja selecionada
			jstab_do_select(_nid, jstab_list[_nid].selected);
		}

		return(true);
	}

	// retorna o tab_id da proxima tab a receber o foco
	/*
	function jstab_get_nexttab(_nid){
		var _idx;

		// testar na ordem
		var _list = {};
		var _tab_id = '';
		_list.last = jstab_list[_nid].last;
		_list.first = jstab_list[_nid].first;
		_list.old = jstab_list[_nid].selected_old;

		for(_idx in _list){
			var _t = _list[_idx];
			if(!jstab_tab_checkup(_nid, _t)) continue;
			_tab_id = _t;
		}
		// nada, nenhuma das tres principais existe, procurar qualquer outra valida
		if(_tab_id=='') for(_idx in jstab_list[_nid].tabs){
			if(!jstab_tab_checkup(_nid, _idx)) continue;
			_tab_id = _idx;
			break;
		}
		return(_tab_id);
	}
	*/







