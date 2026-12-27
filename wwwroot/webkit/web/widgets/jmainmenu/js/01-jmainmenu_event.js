

/* evento no menu mestre
	1 - onclick
	2 - onmouseover
	3 - onmousedown
	4 - onmouseout

*/
function jmainmenu_main_event(_nid, _evid, _menu_id){
	if('object'!=typeof(jmainmenu_list[_nid])) return 1;
	if('object'!=typeof(jmainmenu_list[_nid].menu[_menu_id])) return 2;
	
	// status atual da aba de menu
	var _menu = jmainmenu_list[_nid].menu[_menu_id];
	var _domid = _menu.id;

	// obter os nomes css do menu
	var _css = stdlib.getcss(_domid);

	var _active = (stdlib.str_replace('jmm_active',"",_css)==_css?0:1);
	var _todo = 0; // 0=nada, 1=abre este, 2=fecha esse
	switch(_evid){	
		case 1: _todo = 1; break; // onclick
		case 2: _todo = 1; break; // onmouseover
		case 3: _todo = 0; break; // onmousedown
		case 4: _todo = 2; break; // onmouseout
	}
	// executar acoes
	//stdlib.debug("main evid=["+_evid+"] event="+_todo, true);
	switch(_todo){
		case 1:
			if(_active){
				stdlib.delcss(_domid, 'jmm_active');
			}else{
				stdlib.addcss(_domid, 'jmm_active');
			}
			break;
		case 2:
			stdlib.delcss(_domid, 'jmm_active');
			break;
	}
	return 0;
}

// evento de clique sobre item de menu
function jmainmenu_click(_nid, _menu_id){
	if('object'!=typeof(jmainmenu_list[_nid])) return;
	if('object'!=typeof(jmainmenu_list[_nid].menu[_menu_id])) return;

	var _menu_obj = jmainmenu_list[_nid].menu[_menu_id];
	var _do_onclick = true;

	// onclick do item
	if( 'object'==typeof(_menu_obj) && 'function'==typeof(_menu_obj.onclick) ){
		_do_onclick = _menu_obj.onclick(_nid, _menu_id, _menu_obj);
		if('boolean'!=typeof(_do_onclick)) _do_onclick = true;
	}

	// onclick principal
	if(_do_onclick && 'function'==typeof(jmainmenu_list[_nid].onclick)){
		_do_onclick = jmainmenu_list[_nid].onclick(_nid, _menu_id, _menu_obj);
		if('boolean'!=typeof(_do_onclick)) _do_onclick = true;
	}

	// evento registrado com propriedades de acao
	if(_do_onclick){
		jmainmenu_action_exec(_nid, _menu_id);
	}

}



// executa acao padrao baseado em objeto de acao
// ----------------------------------------------------------------------------------------------

function jmainmenu_action_exec(_nid, _menu_id){
	var _act = {};
	var _l;
	var _item = jmainmenu_list[_nid].menu[_menu_id];
	var _domid = jmainmenu_list[_nid].menu[_menu_id].domid;
	var _action = jmainmenu_list[_nid].menu[_menu_id].action;

	// identificador do componente a ser criado
	var _sid = 'jmm_'+_action+'_'+_menu_id+'_'+(_item.multi?stdlib.utime():'');

	//stdlib.logit(_item);

	// objeto data
	var _data = {};
	
	// objeto do componente
	var _component = {};

	// distribuir propriedades registradas em _act
	// e propriedades adicionais em .data
	for(var _kx in _item){

		// ignorar propriedades do proprio menu
		if(
			'function'==typeof(_item[_kx]) ||
			_kx=='id' ||
			_kx=='nid' ||
			_kx=='sid' ||
			_kx=='domid' ||
			_kx=='multi' ||
			_kx=='show_icon' ||
			_kx=='enabled' ||
			_kx=='parent' ||
			_kx=='order' ||
			_kx=='type' ||
			_kx=='color' ||
			_kx=='separator' ||
			_kx=='action' ||
			_kx=='onclick'
		)
		//{
		//	stdlib.logit("SKIP "+_kx+"="+_item[_kx]);
			continue;
		//}

		
		// intens duplos - no componente e nos dados
		if(
			_kx=='icon' ||
			_kx=='module' ||
			_kx=='console' ||
			_kx=='plugin' ||
			_kx=='title' ||
			_kx=='label' ||
			_kx=='width' ||
			_kx=='height' ||
			_kx=='min_width' ||
			_kx=='min_height' ||
			_kx=='style'
		){
			_component[_kx] = (_item[_kx]);
			_data[_kx] = (_item[_kx]);
			continue;
		}


		// itens propriedades de componentes
		if(
			_kx=='resizable' ||
			_kx=='closeable' ||
			_kx=='clonable'
		){
			_component[_kx] = (_item[_kx]);
			continue;
		}

		// tratar resto dos parametros como opcao adicional de dados 
		//stdlib.logit("DATA "+_kx+"="+_item[_kx]);
		_data[_kx] = (_item[_kx]);

		
		// itens para solicitacao de conteudo
		/*
		if(
			_kx=='module' ||
			_kx=='console' ||
			_kx=='plugin' ||
			_kx=='title' ||
			_kx=='label' ||
			_kx=='style'
		){
			_data[_kx] = (_item[_kx]);
			continue;
		}
		// copiar propriedade hospedada no menu
		// stdlib.logit("COMPONENT "+_kx+"="+_item[_kx]);
		//_component[_kx] = (_item[_kx]);
		*/
		//
		
	}

	// criticas de ausencias
	// - metodo http
	if('undefined'==typeof(_component['method']) || _component['method']=='')
		_component['method'] = ('object'==typeof(admin)?admin['method']:'GET');
	// - url
	if('undefined'==typeof(_component['url']) || _component['url']=='')
		if('object'==typeof(admin)) switch(_action){
			case 'jrpc': _component.url = admin['jrpc']; break;
			case 'jtable': _component.url = admin['datasource']; break;
			case 'uajax': _component.url = admin['datasource']; break;
			case 'wide':
			case 'jstab':
				_component.url = admin['winparts'];
				break;
		}

	// propriedades para janela
	if(_action=='wide'){
		if('undefined'==typeof(_component['width'])) _component.width = 500;
		if('undefined'==typeof(_component['height'])) _component.height = 400;
	}

	// metodo de carregamento
	if('undefined'==typeof(_component['loadmethod']) || _component['loadmethod'] == '')
		_component.loadmethod = 'xhr';
	//-

	// garantir label/title/name
	var _l='';
	if( _component.label ) _l = (_component.label);
	if( _component.title ) _l = (_component.title);
	if(_l=='') _l = _menu_id;
	// preencher propriedades vazias com string presente
	if(!_component.label) _component.label = (_l);
	if(!_component.title) _component.title = (_l);
	
	// anexar dados ao componente
	_component.data = _data;
	
	// EXECUTAR
	var _sub_nid = 0;
	switch(_action){
		// WIDE
		case 'wide':
			_sub_nid = wide(_act.sid, _component);
			break;

		// JRPC
		case 'jrpc':
			// criar objeto para requisicao
			_component.tdata = {
				label: _component.label,
				title: _component.title,
				icon: _component.icon
			};
			jrpc(_component);

			break;

		// Nova janela no navegador
		case 'url':
			window.open (_act.url, _act.sid);
			break;
	}
	
	// hospedar resultado no menu (analise/debug)
	jmainmenu_list[_nid].menu[_menu_id]._sub_nid = (_sub_nid);
	jmainmenu_list[_nid].menu[_menu_id]._component = (_component);

	return(_component);

}








