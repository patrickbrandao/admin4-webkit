/*

	modulo de montagem de menu principal


*/

	function jmainmenu(_sid, _options){
	
		/* importar objeto: propriedades */
		var _jmm_obj = jmainmenu_properties(_sid, _options);
		var _nid = _jmm_obj.nid;
	
		// limpar caso atual esteja em uso
		jmainmenu_destroy(_nid);

		// exportar objeto
		jmainmenu_list[_nid]=_jmm_obj; _jmm_obj=false;

		// criar tag do menu em BODY
		if(!stdlib.getdom(jmainmenu_list[_nid].domid)){
			// criar div do menu
			var _body = document.getElementsByTagName('body')[0];
			var _xdiv = document.createElement('div');
	
			// preencher atributos
			_xdiv.setAttribute('id', jmainmenu_list[_nid].domid);
			_xdiv.setAttribute('style', 'padding-top: '+jmainmenu_list[_nid].top+'px; padding-left: '+jmainmenu_list[_nid].left+'px;');
			//position: absolute;display:block;top:0px;left:0px;
			_xdiv.setAttribute('class', 'jmm_like');
			//_xdiv.innerHTML = jmm_create_xwindow(_nid);

			// afiliar janela a DOM jmm
			_body.appendChild(_xdiv);
		}else{
			stdlib.css(jmainmenu_list[_nid].domid, 'jmm_like');
		}
		
		// caso metodo de carregamento seja json
		if(jmainmenu_list[_nid].loadmethod=='json'){
			// colocar loadin
			stdlib.css(jmainmenu_list[_nid].domid, 'jmm_like jmm_loading');

			// invocar motor
			jmainmenu_remote_up(_nid);
		}else{
			// carregar staticamenteo
			jmainmenu_mount(_nid);
		}
		return(_nid);
	}


	// Reiniciar lista vazia na ausencia de componentes
	function jmainmenu_cleanup(_nid){
		if(!stdlib.objcountobj(jmainmenu_list)) jmainmenu_list = {};
	}

	// Limpar registro do componente
	function jmainmenu_clean(_nid){
		if('undefined'!=typeof(jmainmenu_list[_nid])) jmainmenu_list[_nid] = false;
	}

	// Obter objeto do componente
	function jmainmenu_component_get(_nid){
		if('object'==typeof(jmainmenu_list[_nid])) return jmainmenu_list[_nid];
		return false;
	}

	
	// propriedade .menu foi preenchida, montar menu
	function jmainmenu_mount(_nid){
		
		// css
		stdlib.css(jmainmenu_list[_nid].domid, 'jmm_like');
		
		// HTML basico
		stdlib.set_html(jmainmenu_list[_nid].domid, '<div class="jmm_main" id="'+jmainmenu_list[_nid]._main_id+'"><div class="jmm_options jmm_bar" id="'+jmainmenu_list[_nid]._options_id+'" style="z-index: '+jmainmenu_list[_nid].z+';"></div></div>');

		// sanatizar menu
		jmainmenu_sync_menu(_nid);

		// processar menu e construir conteudo
		jmainmenu_build(_nid);
	}

	// destruir menu
	function jmainmenu_destroy(_xid){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.str2number(_xid);
		if('object'!=typeof(jmainmenu_list[_nid])) return false;

		// parar motor
		cm_engine_stop(_nid, 'jmainmenu');

		// destruir
		stdlib.domdelete(jmainmenu_list[_nid]._options_id);
		stdlib.domdelete(jmainmenu_list[_nid]._main_id);
		stdlib.domdelete(jmainmenu_list[_nid].domid);

		// zerar
		jmainmenu_list[_nid].menu = {};
		jmainmenu_list[_nid] = false;

		return true;
	}

