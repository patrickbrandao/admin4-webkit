/*
	funcoes para manipulacao da queue
	
*/

	// funcoes para formatar propriedades padroes da queue
	function unotify_queue_properties(_nid, _qidx, _qobj){
		// retorna objeto de fila formatado no padrao
		// para exibicao de mensagens

		if('object'!=typeof(unotify_list[_nid])) return(false);

		var _qconfig = {

			/* --------------------------------- PROPRIEDADES --------------------------------- */
			/* identificacao do item */
			id: 0,						/* identificador da chave do item */
			nid: 0,						/* nid do componente unotify onde esse item esta hospedado */
	
			domid: '',					/* identificador da DIV desse item na lista */
	
	
			/* detalhes de exibicao */
			title: '',					/* titulo do item */
			icon: '',						/* identificador css do icone */
			text: '',						/* texto de mensagem do item */
	
			// tempo em que o item será exibido
			timeout: 0,					// 0=infinito, tempo em que o item ficará na fila apos ser adicionado, em segundos
		
			/* eventos de click */
			onclick: false,
	
	
			// flag interna para determinar se o item ja foi exibido / se é novo
			_new: true

		};

/* ============================================================================================================ */

		/* importar propriedades do parametro */
		if(typeof(_qobj)=='object')
			for(var _mdx in _qconfig)
				if(typeof(_qobj[_mdx])!='undefined') _qconfig[_mdx] = _qobj[_mdx];

/* ============================================================================================================ */

		// identificador do componente
		_qconfig.nid = _nid;
		_qconfig.id = _qidx;
		
		// sanatizar propriedades gerais
		_qconfig.domid = 'unotify_'+_nid+'_'+_qidx;

		// garantir icone padrao
		if('string'!=typeof(_qconfig.icon) || _qconfig.icon == '') _qconfig.icon = unotify_list[_nid].icon;

		// funcoes
		if('function'!=typeof(_qconfig.onclick)) _qconfig.onclick = false;

		if('string'==typeof(_qconfig.title) && _qconfig.title != ''){
			_qconfig.title = jlang_detect(_qconfig.title);
		}else _qconfig.title = '';

		return(_qconfig);

	}

	// preparar lista armazenada no componente
	function unotify_queue_format(_xid){
		var _nid = _xid;
		if( typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		// componente morreu!!!
		if('object'!=typeof(unotify_list[_nid])) return(false);

		// nao pode formatar lista
		if(unotify_list[_nid].queue_ignore) return(false);

		// lista nao é objeto
		if('object'!=typeof(unotify_list[_nid].queue)) return(false);

		// preparar lista
		var _queue = {};
		for(var _idx in unotify_list[_nid].queue){
			var _qitem = unotify_list[_nid].queue[_idx];

			// valor nao-objeto hospedado
			if('object'!=typeof(_qitem)) continue;

			// padronizar propriedades
			_qitem = unotify_queue_properties(_nid, _idx, _qitem);
			
			// falha na padronizacao
			if('object'!=typeof(_qitem)) continue;
			
			// armazenar na lista padronizada
			_queue[_idx] = _qitem;
		}
		// jogar lista padronizada no lugar da original
		unotify_list[_nid].queue = _queue;
	
		return(true);
	}

	// funcao responsavel por colocar numero de itens da fila
	// no icone da barra
	function unotify_queue_counter(_xid){
		var _nid = _xid;
		if( typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		// componente morreu!!!
		if('object'!=typeof(unotify_list[_nid])) return(-1);
	
		// ignorar contador
		if(!unotify_list[_nid].counter_show){
			unotify_counter_set(_nid, 0);
			return(-2);
		}

		// nao tem fila
		if('object'!=typeof(unotify_list[_nid].queue)) unotify_list[_nid].queue = {};

		var _total = 0;
		var _news = 0;
		var _qcount = 0;

		// contar itens
		for(var _idx in unotify_list[_nid].queue){
			if('object'!=typeof(unotify_list[_nid].queue[_idx])) continue;
			_total++;
			if(unotify_list[_nid].queue_ignore) continue;
			// contador de novos
			if(unotify_list[_nid].queue[_idx]._new) _news++;
		}
		_qcount = (unotify_list[_nid].counter_news ? _news : _total );
		
		// atualizar contador de itens
		unotify_list[_nid].queue_count = _total;
		
		// sincronizar status do icone
		if(!unotify_hideshow(_nid)) return(-7);

		// instalar numero de itens
		unotify_counter_set(_nid, _qcount);
		
		return(_qcount);
	}
	
	// setar numero de contagem
	function unotify_counter_set(_xid, _n){
		var _nid = _xid;
		if( typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if('object'!=typeof(unotify_list[_nid])) return(false);
		var _xdiv = stdlib.getdom(unotify_list[_nid].domid);
		if(!_xdiv) return;

		// contador de itens temporario
		_xdiv.innerHTML = (_n?'<span class="unotify_counter"><span>'+(_n)+'</span></span>':'');
		return(true);
	}
	
	// adicionar item na fila
	function unotify_queue_add(_xid, _queue_idx, _queue_obj){
		var _nid = _xid;
		if( typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		// componente morreu!!!
		if('object'!=typeof(unotify_list[_nid])) return(false);

		// lista nao é objeto
		if('object'!=typeof(unotify_list[_nid].queue)) {};

		// chave automatica
		if('boolean'==typeof(_queue_idx)) _queue_idx = stdlib.utime();

		if(unotify_list[_nid].queue_ignore){
			// adicionar as cegas
			stdlib.logit("DIRECT INSERT!");
			unotify_list[_nid].queue[_queue_idx] = _queue_obj;

		}else{
			// criticar
			var _qobj = unotify_queue_properties(_nid, _queue_idx, _queue_obj);
			if('object'!=typeof(_qobj)){
				stdlib.logit("ITEM OBJ FAILURE");
				return(false);
			}
			// adicionar objeto seguro
			unotify_list[_nid].queue[_queue_idx] = _queue_obj;

		}
	
		// formatar lista, retirar itens deletados
		unotify_queue_format(_nid);

		// sincronizar contador
		return(unotify_queue_counter(_nid));
	}
	// apelido de funcao
	unotify_add = unotify_queue_add;
	
	// remover item da fila
	function unotify_queue_delete(_xid, _queue_idx){
		var _nid = _xid;
		if( typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		// componente morreu!!!
		if('object'!=typeof(unotify_list[_nid])) return(false);
		// lista nao é objeto
		if('object'!=typeof(unotify_list[_nid].queue)) return(false);

		// FALTA
		
		switch(typeof(unotify_list[_nid].queue[_queue_idx])){
			case 'undefined':
				// ja foi removido
				return(false);
				break;

			// item existe, remover
			default:
				// remover
				unotify_list[_nid].queue[_queue_idx] = false;

				// formatar lista, retirar itens deletados
				unotify_queue_format(_nid);
		}	

		// sincronizar contador
		unotify_queue_counter(_nid);
	
		return(true);	
	}
	// apelido da funcao
	unotify_delete = unotify_queue_delete;
	unotify_del = unotify_queue_delete;





/* --------------------------------- manutencao do icone na barra ---------------------------- */




