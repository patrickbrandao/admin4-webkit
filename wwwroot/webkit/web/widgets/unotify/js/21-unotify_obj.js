// formatacao de objetos do componente

	// formatar propriedades do componente de forma segura e não-associada (ponteiro javascript)
	function unotify_properties(_sid, _joinobj){

		var _uconfig = {

			// --------------------------------- PROPRIEDADES ---------------------------------
			// identificacao da janela
			nid: 0,						// identificador do item da barra - numerico
			sid: '',						// identificador do componente - string
			domid: '',					// preenche o DOM com esse id caso ele seja especificado e exista
	
			// controle mestre de exibicao
			show: -1,						// determina de forma arbitraria se o icone será exibido
													
													//-1	- nao interfere, deixar por conta de .type
													//0	- nao exibir de forma alguma
													//1	- exibir forçadamente
	
			// dica
			tips: '',						// dica ao passar mouse sobre icone
			title: '',					// titulo do item, opcional
	
			// tipo de item da barra
			//	fixed			- nunca sai da barra, caso nao tenha itens de queue ou queue desativada, exibe icon_off
			//
			//	auto			- persistente, mas so exibe se houver itens na fila .queue,
			//					exibe icon_off apenas se definido, senao desaparece (embora continue existindo)	
			//
			//	temp			- temporario, caso perca a queue ou atinga timeout, será destruida totalmente
			//
			type: '',	
	
	
			// icons
			icon: '',						// icone de exibicao normal
			icon_off: '',					// icone a exibir quando queue vazia e persistent==true
			icon_prefix: 'sm',				// familia padrao dos icones (sm, lu, bi...)
			
			blink: false,					//
													//	icone deve piscar para chamar atencao?
													//	false	 - nao
													//	0		 - eternamente
													//	>=1		 - numero de segundos a piscar
	
			// tempo em que o item será exibido
			timeout: 0,					// 0=infinito, qualquer valor positivo determina segundos
	
			// fila de itens
			queue: false,
			queue_count: 0,				// numero de itens na lista
			queue_ignore: false,			// flag para ignorar fila
													//	false - processa a queue na listagem interna
													//	true - ignora processamento da fila, nao exibe nem processa os itens
	
			counter_show: true,			// exibir numero de itens?
													//	true - exibe numero
													//	fase - nao exibe nada, nunca
	
			counter_news: true,			//
													//	true - exibe apenas numero de itens novos na fila, itens ja exibidos
													//			sao ignorados na contagem, mesmo estando na fila
													//	false - exibe numero total de itens na fila
													//
	
			// menu
			menu: false,					// objeto a ser enviado para jsmenu()
	
			// eventos
			onbuild: false,				// funcao a executar quando o item for agregado a barra
	
			// eventos de mouse
			onmouoseover: false,
			onmouosedown: false,
			onmouoseup: false,
			
			// eventos de click
			onclick: false,
			ondblclick: false,
	
			// quando componente for eliminado
			ondestroy: false
		
		};

// ============================================================================================================
		// importar propriedades globais
		if(typeof(unotify_globals)=='object')
			for(var _idx in unotify_globals)
				if(_idx!='install') _uconfig[_idx]=unotify_globals[_idx];

		// importar propriedades do parametro
		if(typeof(_joinobj)=='object')
			for(var _mdx in _uconfig)
				if(typeof(_joinobj[_mdx])!='undefined') _uconfig[_mdx] = _joinobj[_mdx];

// ============================================================================================================

		// identificador do componente
		_uconfig.sid = _sid;
		_uconfig.nid = stdlib.str2number(_uconfig.sid);
	
		// sanatizar propriedades gerais
		_uconfig.domid = 'unotify_'+_sid;
		_uconfig.show = stdlib.toint(_uconfig.show);

		// tipo
		switch(_uconfig.type){
			case 'fixed': case 'temp': break;
			default: _uconfig.type = 'auto';
		}

		// garantir icone padrao
		if('string'!=typeof(_uconfig.icon) || _uconfig.icon == '') _uconfig.icon = 'bell';
		switch(typeof(_uconfig.icon_off)){
			case 'string':
				_uconfig.icon_off = (_uconfig.icon_off==''?true:_uconfig.icon_off);
				break;
			default:
				_uconfig.icon_off = (_uconfig.icon_off?true:false);
		}

		// funcoes
		if('function'!=typeof(_uconfig.onbuild)) _uconfig.onbuild = false;
		if('function'!=typeof(_uconfig.onmouoseover)) _uconfig.onmouoseover = false;
		if('function'!=typeof(_uconfig.onmouosedown)) _uconfig.onmouosedown = false;
		if('function'!=typeof(_uconfig.onmouoseup)) _uconfig.onmouoseup = false;
		if('function'!=typeof(_uconfig.onclick)) _uconfig.onclick = false;
		if('function'!=typeof(_uconfig.ondblclick)) _uconfig.ondblclick = false;
		if('function'!=typeof(_uconfig.ondestroy)) _uconfig.ondestroy = false;

		// piscar
		_uconfig.blink = (_uconfig.blink ? true : false);		// ativar/desativar blink
		_uconfig.jstimer_blink = false;							// temporizador setTimeout
		_uconfig._alpha = 100;									// alpha para blink
	
	
		// queue
		_uconfig.queue_ignore = (_uconfig.queue_ignore?true:false);
		switch(typeof(_uconfig.queue)){
			case 'object': case 'boolean': break;
			default: _uconfig.queue = false;
		}
	
		if('string'==typeof(_uconfig.tips) && _uconfig.tips != ''){
			_uconfig.tips = jlang_detect(_uconfig.tips);
		}else _uconfig.tips = '';

		return(_uconfig);
	}















