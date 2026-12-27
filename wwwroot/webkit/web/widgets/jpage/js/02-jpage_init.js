// funções de startup

	// função construtora do paginador
	function jpage(_sid, _input_config){

		// efetuar manutenção dos grids abandonados antes de registrar o novo grid
		//jpage_cleanup();
		cm_cleanup('jpage');

		// importar objeto: propriedades
		var _jpage = jpage_properties(_sid, _input_config);
		var _nid = _jpage.nid;

		// limpar caso atual esteja em uso e exportar como GLOBAL
		//jpage_clean(_nid);
		cm_clean(_nid, 'jpage', false);

		jpage_list[_nid] = _jpage; _jpage = false;

		// css do grid - DOM SUPERIOR
		stdlib.css(jpage_list[_nid].domid,'jpage jpage_'+jpage_list[_nid].style);
		
		// aplicar estilos disfacados
		stdlib.style(jpage_list[_nid].domid, jpage_list[_nid]);

		// preencher alvo com html de loading
		stdlib.set_html(jpage_list[_nid].domid, jpage_html_loading(_nid) );

		// preenchimento baseado no tipo
		//stdlib.logit("jpage method="+jpage_list[_nid].loadmethod);
		switch(jpage_list[_nid].loadmethod){
			case 'list':
				// construir grid
				//stdlib.logit("PLAY["+_nid+"] Build static");
				jpage_update(_nid);
				break;
			case 'json':
				// iniciar motor remoto
				//stdlib.logit("PLAY["+_nid+"] Build REMOTE");
				jpage_remote_up(_nid);
				break;
		}
	}

	// Obter objeto do componente
	function jpage_component_get(_nid){
		if('object'==typeof(jpage_list[_nid])) return jpage_list[_nid];
		return false;
	}


	// calcular e garantir sanidade de numeros relacionados a total de registro, numero de paginas e limite por pagina
	function jpage_calc(_nid){
		
		// FALTA FAZER OS CALCULOS
		// E SANATIZAR PROPRIEDADES PRINCIPAIS

	}


	// atualizar conteudo da tabela baseado no tipo
	function jpage_refresh(_xid, _input){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);

//stdlib.logit("REFRESH["+_nid+"] Call, method="+jpage_list[_nid].loadmethod);

		if('object'!=typeof(jpage_list[_nid])) return(false);
		switch(jpage_list[_nid].loadmethod){
			case 'list':
				// construir grid
				jpage_update(_nid, _input);
				break;
			case 'json':
				// caso _input esteja definido, mesclarar propriedades
				if('object'==typeof(_input))
					for(var _kx in _input)
						jpage_list[_nid][_kx] = (_input[_kx]);
					//-
				//-

				// iniciar motor remoto
				jpage_remote_up(_nid);
				break;

		}
		return(true);
	}





	// preenher conteudo da tabela com a lista interna
	function jpage_update(_xid, _pagination){
		var _nid = _xid;
		var _pagcalc;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jpage_list[_nid])) return(false);

		// stdlib.logit("UPDATE START Call, pagination="+stdlib.debugobj(jpage_list[_nid]));

		if('object'==typeof(_pagination)){
			// conteudo procedendo de parametro da funcao ou fornecimento remoto
			// sanatizar formato do objeto
			_pagcalc = jpage_pagination_properties(_pagination);
			// copiar para componente
			for(var _idx in _pagcalc) jpage_list[_nid][_idx] = stdlib.unlink(_pagcalc[_idx]);
			
			// stdlib.logit("UPDATE RXOBJ Call, pagination="+stdlib.debugobj(jpage_list[_nid]));
		}else{
			// stdlib.logit("UPDATE STATIC Call, pagination="+stdlib.debugobj(jpage_list[_nid]));
		}

		// sincronizar propriedades principais
		jpage_calc(_nid);

		// isolar propriedade no objeto local para montagem do botoes
		// copiar para propriedades principais
		_pagcalc = {
			total: (jpage_list[_nid].total),
			page: (jpage_list[_nid].page),
			pages: (jpage_list[_nid].pages),
			type: (jpage_list[_nid].type),
			list: (jpage_list[_nid].list),
			inline: (jpage_list[_nid].inline)
		}


		// stdlib.logit("UPDATE PAGINATION!!! =- "+stdlib.debugobj(_pagcalc));

		// construir esquema de colunas
		jpage_build_schema(_nid);

		// calculo de paginas visiveis
		var _start = 1;
		var _stop = _pagcalc.pages;
		var _half = 0;
		// Calcular start/stop de paginas visiveis em caso de limitacao de numero de botoes para paginas
		if(_pagcalc.inline > 0){
			var _used = 0; // numero de slots usados
			
			// calcular metade de itens para cada lado
			_half = Math.ceil(_pagcalc.inline/2);
			if(!_half) _half = 1;
			
			// calcular base inicial - numero de elementos entre pagina atual e o primeiro elemento
			_start = _pagcalc.page - _half;
			if(_start < 1) _start = 1;
			
			// total de paginas a percorrer
			_stop = _start + _pagcalc.inline;
			if(_stop > _pagcalc.pages) _stop = (_pagcalc.pages);
		}
		// stdlib.logit("START="+_start+" STOP="+_stop+" HALF="+_half);
		
		// percorrer paginas
		var _thtml = '';
		var _tpage;


		// colocar botoes de recuo rapido
		// primeiro
		_thtml += '<div class="jpage_btn jpage_first" onclick="jpage_click('+_nid+', 1);">|&lt;</div>';

		// anterior
		var _prev = _pagcalc.page-1;
		if(_prev < 1) _prev = 1;
		_thtml += '<div class="jpage_btn jpage_first" onclick="jpage_click('+_nid+', '+(_prev)+');">&lt;</div>';
		

		for(_tpage=_start; _tpage <= _stop; _tpage++){
			var _class = 'jpage_btn';
			if(_tpage==_pagcalc.page) _class = 'jpage_btn jpage_selected';
			_thtml += '<div class="'+_class+'" onclick="jpage_click('+_nid+', '+_tpage+');">'+_tpage+'</div>';
		}

		// posterior
		var _next = _pagcalc.page+1;
		if(_next>_pagcalc.pages) _next = _pagcalc.pages;
		_thtml += '<div class="jpage_btn jpage_first" onclick="jpage_click('+_nid+', '+(_next)+');">&gt;</div>';

		// ultimo
		_thtml += '<div class="jpage_btn jpage_first" onclick="jpage_click('+_nid+', '+_pagcalc.pages+');">&gt;|</div>';

		// preencher na tela
		stdlib.set_html(jpage_list[_nid].ul_id, _thtml);		



	}

// --------------------------------------- DAQUI PRA BAIXO FALTA ANALISAR !__________________________________________


	/* recarregar tabela */
	// função construtora do grid
	function jpage_reload(_xid, overwrite_options){
		var _nid = stdlib.importxid(_xid);
		//if(!jpage_checkup(_nid)) return(false);
		if(cm_engine_autoclean(_nid, 'jpage')) return false;

		//stdlib.logit("RELOAD["+_nid+"] overwrite:"+stdlib.debugobj(overwrite_options));

//stdlib.set_html('debug', '');
//stdlib.logit("Reloading "+_nid);

		/* efetuar manutenção dos grids abandonados antes de registrar o novo grid */
		//jpage_cleanup();
		cm_cleanup('jpage');

		/* importar objeto: propriedades */
		if(typeof(overwrite_options)=='object')
			/* subscrever */
			for(var _widx in overwrite_options) jpage_list[_nid][_widx] = (overwrite_options[_widx]);

		/* css do grid - DOM SUPERIOR */
		stdlib.css(jpage_list[_nid].domid, 'jpage jpage_'+jpage_list[_nid].style);
		stdlib.style(jpage_list[_nid].domid, jpage_list[_nid]);

		/* preencher alvo com html de loading */
		stdlib.set_html(jpage_list[_nid].domid, jpage_html_loading(jpage_list[_nid]));

		/* construir esquema de colunas */
//stdlib.logit("Build Schema "+_nid);
		jpage_build_schema(_nid);
		
		// reload deve mostrar conteudo mesmo se ele for igual ao conteudo
		// ja mostrado

		// registrar propriedade modified original
		jpage_list[_nid]._modified = (jpage_list[_nid].modified);

		// alterar para forçar carregamento
		jpage_list[_nid].modified = false;

		/* preenchimento baseado no tipo */
		switch(jpage_list[_nid].loadmethod){
			case 'list':
				// construir grid
				jpage_update(_nid);
				break;
			case 'json':
				// iniciar motor remoto
				jpage_remote_up(_nid);
				break;
		}

		return(true);
	}
	
	
	// remover linha
	function jpage_deleterow(_xid, _row_id){
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jpage_list[_nid])) return(false);

		var _row_dom = 'jpage_row_'+_nid+'_'+_row_id;
		// deletar linha do xhtml
		var _f=document.getElementById(_row_dom);
		if(_f){
			_f.parentNode.removeChild(_f);
			return(true);
		}
		return(false);
	}
	
	
