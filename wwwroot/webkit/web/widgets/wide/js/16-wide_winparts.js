/* funcoes de partes da janela */

	/* gerenciar preferencias de foco, recebe nid da janela que recebeu o foco atual */
	function wide_focus_queue(_nid){
		var maxz=0;
		var _i;
		if(_nid!=wide_global.focus_actual){
			wide_global.focus_last=wide_global.focus_actual;
			wide_global.focus_actual=_nid;

			/* procurar janela com preferencia no foco alem da atual e a ultima */
			for(_i in wide_list){
				if(_i==_nid) continue;
				if(wide_list[_i].z>=maxz && _i!=wide_global.focus_last){
					wide_global.focus_next=_i;
					maxz=wide_list[_i].z;
				}
			}
		}
	}

	/* descobre janela na preferencia de foco quando uma janela é fechada */
	function wide_focus_repair(_closed_nid){
		var _in_use = -1;
		if(_closed_nid==wide_global.focus_actual){
			/* procurar por uma janela apta a ocupar o lugar da que foi fechada no foco */	
			/* tentar janela escolhida como proxima por ordem index */
			_in_use = wide_global.focus_last;
			if(_in_use && typeof(wide_list[_in_use])!='object'){
				/* infelizmente nao estava disponivel, tentar segunda na lista da ordem */
				_in_use = wide_global.focus_next;
			}
			if(typeof(wide_list[_in_use])=='object'){
				/* ok, foco nela! */
				wide_setfocus(_in_use);
			}
		}
	}

	// clique no icone
	function wide_icon_click(_nid){
		var _ret = true;
		if('object'!=typeof(wide_list[_nid])) return false;
		if('function' != typeof(wide_list[_nid].oniconclick)) return false;
		
		// evento oniconclick
		_ret = wide_list[_nid].oniconclick(_nid);
		if('boolean'!=typeof(_ret)) _ret = true;
		
		return(_ret);
	}
	// duplo clique no icone
	function wide_icon_dblclick(_nid){
		var _ret = true;
		if('object'!=typeof(wide_list[_nid])) return false;
		
		// evendo de duplo clique
		if('function' == typeof(wide_list[_nid].onicondblclick)){	
			// evento oniconclick
			_ret = wide_list[_nid].onicondblclick(_nid);
			if('boolean'!=typeof(_ret)) _ret = false;
		}
		
		// fechar
		if(_ret) wide_close(_nid);
		
		return(_ret);

	}

	// funçoes de controle de janelas

	// Fechar janela
	function wide_close(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		if(!_nid) return false;
		if(typeof(wide_list[_nid])!='object') return false;

		var _sid = wide_list[_nid].sid;
		var _domid = wide_list[_nid].domid;

		/* procurar onclose e executar */
		var _continue = true;
		if('function'==typeof(wide_list[_nid].onclose)){
			// capturar funcao on-close para previnir loop, caso
			// usuario chame on-close de dentro do evento on-close
			var _onclose = wide_list[_nid].onclose;
			wide_list[_nid].onclose = false;
			
			// executar
			_continue = _onclose(_nid);
			if('boolean'!=typeof(_continue)) _continue = true;
			
			// restaurar funcao on-close
			wide_list[_nid].onclose = _onclose;
		}
		// funcao on-close abortou fechamento da janela
		if(!_continue) return;

		/* destruir slot no wide_list */
		wide_list[_nid] = false;


		// destruir conteudo da janela - pode deixar fade pesado
		stdlib.domdelete(_domid);

		// destruir div mestre
		if(!anim.fade(_sid, {time: 100, drop: true })){
			// deletar dom da janela
			stdlib.domdelete(_sid);
		}

		/* jogar foco na janela conveniente */
		wide_focus_repair(_nid);
		
		// fixar lista de componentes wide se nao houver nenhum ativo
		cm_cleanup('wide');

		return true;
	}

	// Destruir janela (fechar sem onclose)
	function wide_destroy(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		if(!_nid) return false;
		if(typeof(wide_list[_nid])!='object') return false;

		var _sid = wide_list[_nid].sid;
		var _domid = wide_list[_nid].domid;

		// destruir slot no wide_list
		wide_list[_nid] = false;

		// destruir conteudo da janela - pode deixar fade pesado
		stdlib.domdelete(_domid);

		// deletar dom da janela
		stdlib.domdelete(_sid);

		// jogar foco na janela conveniente
		wide_focus_repair(_nid);
		
		// fixar lista de componentes wide se nao houver nenhum ativo
		cm_cleanup('wide');

		return true;
	}


	// fecha janela corrente
	wide_closeme_interval = 0;
	function wide_close_me(){
		if(wide_closeme_interval) window.clearTimeout(wide_closeme_interval);
		wide_closeme_interval = 0;
		wide_closeme_interval = window.setTimeout(function(){ wide_close_current(); }, 10);
	}
	wide_closeme = wide_close_me;

	function wide_close_current(){
		if(wide_global.focus_actual) wide_close(wide_global.focus_actual);
	}

	/* fechar todas as janelas */
	function wide_close_all(){
		var _c = 0;
		var _nid;
		for(_nid in wide_list)if(wide_close(_nid)) _c++;
		return(_c);
	}
	wide_closeall = wide_close_all;

	function wide_exist(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		if(typeof(wide_list[_nid])!='object') return(0);
		var _sid = wide_list[_nid].sid;
		if(document.getElementById(_sid)) return(1);
		return(0);
	}
	
	/* coloca janela em classe anable e demais em disables */
	function wide_switch_focus(_nid){
		var _this_nid;
		var _inc_z = false;

		// objter objeto da janela que vai ficar com o foco
		var _me = document.getElementById(wide_list[_nid].sid);
		if(!_me) return;

		/* obter lista de objetos filhos do palco de janelas */
		for(_this_nid in wide_list){
			if(_this_nid==_nid) continue;
			if('object'!=typeof(wide_list[_nid])) continue;

			var _newcn = wide_style_class(_this_nid, 0);
			var _dom = document.getElementById(wide_list[_this_nid].sid);
			if(!_dom) continue;

			var _cn = _dom.className;
			if(_cn==_newcn)continue;

			// janela i deve ser colocada como desativada, sem foco
			 _dom.className = _newcn;
			 _inc_z = true;
		}
		
		// jogar css ativa na janela escolhida
		// stdlib.css(wide_list[_nid].sid, 'wide_style_'+wide_list[_nid].style+' wide_enabled');
		_me.className = wide_style_class(_nid, 1);

		/* incrementar Z do sistema de janelas e jogar janela atual por cima*/
		if(_inc_z){
			++wide_global.z;
			_me.style.zIndex = wide_global.z;
			wide_list[_nid].z=wide_global.z;
		}
		
		return(true);
	}

	function wide_setfocus(_xid){
		
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		/* ignorar evento quando janela estiver com objeto morto */
		if(typeof(wide_list[_nid])!='object') return false;

		var _sid = wide_list[_nid].sid;
		var _me = document.getElementById(_sid);
		var _old_focus_nid = wide_global.focus_actual;
		
		// avalizar se _nid ja possui o foco
		if(_me){
			// colocar css de janela ativa na janela atual e retirar das outras
			wide_switch_focus(_nid);
			
			// ordem de foco para retornar ao fechar janela atual
			wide_focus_queue(_nid);

			// evento do usuario: onfocus
			//if(_nid != _old_focus_nid && typeof(wide_list[_nid].onfocus)=='function' && wide_global._callonfocus){
			if( _nid != _old_focus_nid && typeof(wide_list[_nid].onfocus)=='function' ){
				// Obter funcao
				var _fnc = wide_list[_nid].onfocus;

				// Retirar funcao para evitar loop
				wide_list[_nid].onfocus = false;

				// impedir execucao de evento onfocus caso funcao do usuario chame
				// alguma funcao que reinvoque o onfocus fazendo entrar em loop
				//@wide_global._callonfocus = false;

				// Executar evento onfocus
				_fnc(_nid);

				// Recuperar funcao
				wide_list[_nid].onfocus = _fnc;

			}
			//wide_global._callonfocus = true;
		}
		return true;
	}


	/* alterar titulo (e subtitulo opcional) em tempo de execucao */
	function wide_title(_xid, _title, _subtitle){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(!_nid) return(-1);
		if(typeof(wide_list[_nid])!='object') return(-2);

		// obtem dom da tag de titulo
		var _dt = document.getElementById(wide_list[_nid]._title_id);
		if(!_dt) return(-4);
		wide_list[_nid].title = _title;
		if('string'==typeof(_subtitle)) wide_list[_nid].subtitle = _subtitle;
		_dt.innerHTML = wide_title_html(_nid);

		return(true);
	}


	/* controle de restaurar e maximizar */
	function wide_minimize_or_restore(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(!_nid) return(-1);
		if(typeof(wide_list[_nid])!='object') return(-2);

		// maximizar ou minimizar?
		if(wide_list[_nid]._minimized){ wide_restore(_nid); }else{ wide_minimize(_nid); }
			
		// dar foco?
		
	}

	// minimizar
	function wide_minimize(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(!_nid) return(-1);
		if(typeof(wide_list[_nid])!='object') return(-2);

		// colocar classe para botao minizado
		stdlib.css(wide_list[_nid]._mr_id, 'wide_restore_btn');

		// setar janela como status minimizado
		wide_list[_nid]._minimized = true;
		
		// apagar partes de conteudo
		for(var _i = 1; _i <= 4; _i++) stdlib.style('wide_trow_'+_nid+'_'+_i, {'display':'none'});
		
		stdlib.style(wide_list[_nid].sid, {'height':''});
		stdlib.style('wide_table_'+wide_list[_nid].sid, {'height':''});
	}

	// restaurar tamanho em exibicao
	function wide_restore(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);
		if(!_nid) return(-1);
		if(typeof(wide_list[_nid])!='object') return(-2);
		var _sid = wide_list[_nid].sid;
		var _width = wide_list[_nid].width;
		var _height = wide_list[_nid].height;


		// colocar classe para botao minizado
		stdlib.css(wide_list[_nid]._mr_id, 'wide_minimize_btn');

		// setar janela como status minimizado
		wide_list[_nid]._minimized = false;

		// apagar partes de conteudo
		for(var _i = 1; _i <= 4; _i++) stdlib.style('wide_trow_'+_nid+'_'+_i, {'display':''});

		// ajustar tamanho
		wide_sync_size(_nid);
		//stdlib.setdomsize(_sid, _width, _height);
		//stdlib.setdomsize('wide_table_' + _sid, _width, _height);
		
		//stdlib.style(wide_list[_nid].sid, {'height':wide_list[_nid].height});
		//stdlib.style('wide_table_'+wide_list[_nid].sid, {'height':wide_list[_nid].height});
	}







