
	/* funcoes para integrar com palco principal do navegador */


	// atualiza dimensoes da tela do navegador nas variaveis globais de jitem
	function jitem_getscenario(){
		/* obter dimensao do espaço total */
		var _idx;
		var _screen = getscenario();
		jitem_global.scenario = (_screen);
		//for(_idx in _screen) jitem_global[_idx] = _screen[_idx];

		/* calcular centro da janela */
		jitem_global._left = stdlib.toint(_screen.width/2);
		jitem_global._top = stdlib.toint(_screen.height/2);

		return(_screen);
	}

	/* iniciar arrasto ao apertar o mouse */
	function jitem_start_drag(_xid){
		var _nid = stdlib.importxid(_xid);
		if(!_nid) return;
		if(typeof(jitem_list[_nid])!='object') return;
		var _sid = jitem_list[_nid].sid;
		//stdlib.logit("jitem_start_drag("+_xid+") _nid="+_nid+" _sid="+_sid);
		var _target = stdlib.getdom(_sid);
		//jitem_mousedown(false);

		var _classes = stdlib.explode(' ',_target.className);
		var _dragable = (/dragable/.test(_target.className));
		var _jitem = (/jitem/.test(_target.className));
		var _nid = 0;
		var _x = _target.offsetTop;
		var _y = _target.offsetLeft;
		var _mouse_x = stdlib_mouse.x;
		var _mouse_y = stdlib_mouse.y;

		// offset

		var _classes = stdlib.explode(' ',_target.className);

		//stdlib.logit("jitem_start_drag() event on NID="+_nid+" classe="+_classes+" x="+_x+ "y="+_y+" _mouse_x="+_mouse_x+" _mouse_y="+_mouse_y);

		/* desativar selecao de texto no documento */
		stdlib_document.selectable(false);

		/* obter nid dos nomes de classe */
		var _classes = stdlib.explode(' ',_target.className);
		for(_x in _classes) if(stdlib.is_numeric(_classes[_x])) _nid = stdlib.toint(_classes[_x]);

		/* abortar se nid nao for identificada */
		if('object' != typeof(jitem_list[_nid])) return;

		/* abortar quando dragable desativado para dada açao */
		if( (_dragable && !jitem_list[_nid].drag) ) return;

		// atualizar medidas do navegador
		jitem_getscenario();

		// puxar foco para frente
		jitem_setfocus(_nid);

		/* modo drag-and-drop */
		if(_dragable){

			// ativar camada de bloqueio
			if(_nid) stdlib.style(jitem_list[_nid].blocklayerid, {display:'block'});

			jitem_global.drag_element = stdlib.getdom(jitem_list[_nid].sid);
			if(!jitem_global.drag_element) return;

			/* iniciar drag nessa janela */
			jitem_global.drag_x = _mouse_x - jitem_global.drag_element.offsetLeft;
			jitem_global.drag_y = _mouse_y - jitem_global.drag_element.offsetTop;
			jitem_global.__dragging = true;
			jitem_global.__resizing = false;
			jitem_global.drag_nid = _nid;

			return;
		}

	}

	/* captura do evento mousedown do navegador */
	function jitem_mousedown(e) {
		e = e ? e : window.event;
		
		/* procurar por elemento com nid='nnn' e classe 'dragable'*/
		var _target = document.all ? e.srcElement : e.target;
		if(!_target) return;

		var _dragable = (/dragable/.test(_target.className));
		var _jitem = (/jitem/.test(_target.className));
		var _nid = 0;
		var _x;

		var _classes = stdlib.explode(' ',_target.className);
		//stdlib.logit("jitem_mousedown() event on NID="+_nid+" classe="+_classes);

		// nao e' jitem ou nao e' movivel
		if(!_jitem || !_dragable) return;

		/* desativar selecao de texto no documento */
		stdlib_document.selectable(false);

		/* obter nid dos nomes de classe */
		var _classes = stdlib.explode(' ',_target.className);
		for(_x in _classes) if(stdlib.is_numeric(_classes[_x])) _nid = stdlib.toint(_classes[_x]);

		/* abortar se nid nao for identificada */
		if('object' != typeof(jitem_list[_nid])) return;

		/* abortar quando dragable desativado para dada açao */
		//stdlib.logit("jitem mousedown event on NID="+_nid+" classe="+_classes);
		if( (_dragable && !jitem_list[_nid].drag) ) return;

		// atualizar medidas do navegador
		jitem_getscenario();

		// puxar foco para frente
		jitem_setfocus(_nid);

		/* modo drag-and-drop */
		if(_dragable){

			// ativar camada de bloqueio
			if(_nid) stdlib.style(jitem_list[_nid].blocklayerid, {display:'block'});

			jitem_global.drag_element = stdlib.getdom(jitem_list[_nid].sid);
			if(!jitem_global.drag_element) return;

			/* iniciar drag nessa janela */
			jitem_global.drag_x = e.clientX - jitem_global.drag_element.offsetLeft;
			jitem_global.drag_y = e.clientY - jitem_global.drag_element.offsetTop;
			jitem_global.__dragging = true;
			jitem_global.__resizing = false;
			jitem_global.drag_nid = _nid;

			return;
		}

	}

	/* captura do evento mousemove do navegador */
	function jitem_mousemove(e){

		var _x = 0;
		var _y = 0;
		if(!jitem_global.__dragging && !jitem_global.__resizing) return;

		/* carregar propriedades da janela */
		var _nid = (jitem_global.__dragging? jitem_global.drag_nid: 0 );
		if(!_nid || 'object' != typeof(jitem_list[_nid])) return;
		/* movimentacao do modo drag-and-drop */
		e = e ? e : window.event;
		_x = (e.clientX - jitem_global.drag_x);
		_y = (e.clientY - jitem_global.drag_y);
		if(jitem_global.__dragging){
			/* mover e armazenar posicao na janela em jitem_list */
			/*
			if(_x >= 0 && (!jitem_global.scenario.width || _x < jitem_global.scenario.width)){
				jitem_global.drag_element.style.left = _x + 'px';
				jitem_list[_nid]._left = stdlib.toint(_x);
				jitem_list[_nid].x = (_x);
				if('boolean'==typeof(jitem_list[_nid].pm_x)) jitem_list[_nid].pm_x = (_x);
			}
			if(_y >= 0 && (!jitem_global.scenario.height||_y < jitem_global.scenario.height)){
				jitem_global.drag_element.style.top = _y + 'px';
				jitem_list[_nid]._top = stdlib.toint(_y);
				jitem_list[_nid].y = (_y);
				if('boolean'==typeof(jitem_list[_nid].pm_y)) jitem_list[_nid].pm_y = (_y);
			}
			*/
			if( !jitem_global.scenario.width || _x < jitem_global.scenario.width ){
				// limite minimo em zero
				if(_x < 1) _x = 0;

				jitem_global.drag_element.style.left = _x + 'px';
				jitem_list[_nid]._left = stdlib.toint(_x);
				jitem_list[_nid].x = (_x);
				if('boolean'==typeof(jitem_list[_nid].pm_x)) jitem_list[_nid].pm_x = (_x);
			}

			if( !jitem_global.scenario.height||_y < jitem_global.scenario.height ){
				// limite minimo em zero
				if(_y < 1) _y = 0;

				jitem_global.drag_element.style.top = _y + 'px';
				jitem_list[_nid]._top = stdlib.toint(_y);
				jitem_list[_nid].y = (_y);
				if('boolean'==typeof(jitem_list[_nid].pm_y)) jitem_list[_nid].pm_y = (_y);
			}
			// disparar evento onmove continuo
			// disparar onmove (evento continuo)
			if('function'==typeof(jitem_list[_nid].onmove)){
				jitem_list[_nid].onmove(_nid, jitem_list[_nid].x, jitem_list[_nid].y);
			}
		}

	}

	/* captura do evento mouseup do navegador */
	function jitem_mouseup(e){
		var _nid = 0;
		/* desativar selecao de texto no documento */
		stdlib_document.selectable(true);

		// stdlib.logit('jitem_mouseup called'+_nid+' - jitem_global.__resizing='+jitem_global.__resizing+' jitem_global.__dragging='+jitem_global.__dragging+' jitem_global.resize_nid='+jitem_global.resize_nid+' jitem_global.drag_nid='+jitem_global.drag_nid);

		// evento de move
		if(jitem_global.__dragging && jitem_global.drag_nid){
			_nid = jitem_global.drag_nid;

			if(jitem_list[_nid].pm_x != jitem_list[_nid].x || jitem_list[_nid].pm_y != jitem_list[_nid].y)
				// disparar evento onmoved (ato finado)
				if('function'==typeof(jitem_list[_nid].onmoved)) 
					jitem_list[_nid].onmoved(_nid, jitem_list[_nid].x, jitem_list[_nid].y);
				//-
			//-
			
			// resetar posicoes iniciais de deteccao de alteracao
			jitem_list[_nid].pm_x = false;
			jitem_list[_nid].pm_y = false;

		}

		// Desativar camada de bloqueio
		if(_nid) stdlib.style(jitem_list[_nid].blocklayerid, {display:'none'});


		/* destruir todos os ponteiros de movimentacao de janelas jitem */
		jitem_global.__dragging=false;
		jitem_global.drag_nid=0;
		jitem_global.drag_id=0;
	}






/* funcoes de partes da item */

	/* gerenciar preferencias de foco, recebe nid da item que recebeu o foco atual */
	function jitem_focus_queue(_nid){
		var maxz=0;
		var _i;
		if(_nid!=jitem_global.focus_actual){
			jitem_global.focus_last=jitem_global.focus_actual;
			jitem_global.focus_actual=_nid;

			/* procurar item com preferencia no foco alem da atual e a ultima */
			for(_i in jitem_list){
				if(_i==_nid) continue;
				if(jitem_list[_i].z>=maxz && _i!=jitem_global.focus_last){
					jitem_global.focus_next=_i;
					maxz=jitem_list[_i].z;
				}
			}
		}
	}

	/* descobre item na preferencia de foco quando uma item é fechada */
	function jitem_focus_repair(_closed_nid){
		var _in_use = -1;
		if(_closed_nid==jitem_global.focus_actual){
			/* procurar por uma item apta a ocupar o lugar da que foi fechada no foco */	
			/* tentar item escolhida como proxima por ordem index */
			_in_use = jitem_global.focus_last;
			if(_in_use && typeof(jitem_list[_in_use])!='object'){
				/* infelizmente nao estava disponivel, tentar segunda na lista da ordem */
				_in_use = jitem_global.focus_next;
			}
			if(typeof(jitem_list[_in_use])=='object'){
				/* ok, foco nela! */
				jitem_setfocus(_in_use);
			}
		}
	}

	// funçoes de controle de itens

	// Fechar item
	function jitem_close(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		if(!_nid) return false;
		if(typeof(jitem_list[_nid])!='object') return false;

		var _sid = jitem_list[_nid].sid;
		var _domid = jitem_list[_nid].domid;

		/* procurar onclose e executar */
		var _continue = true;
		if('function'==typeof(jitem_list[_nid].onclose)){
			// capturar funcao on-close para previnir loop, caso
			// usuario chame on-close de dentro do evento on-close
			var _onclose = jitem_list[_nid].onclose;
			jitem_list[_nid].onclose = false;
			
			// executar
			_continue = _onclose(_nid);
			if('boolean'!=typeof(_continue)) _continue = true;
			
			// restaurar funcao on-close
			jitem_list[_nid].onclose = _onclose;
		}
		// funcao on-close abortou fechamento da item
		if(!_continue) return;

		/* destruir slot no jitem_list */
		jitem_list[_nid] = false;


		// destruir conteudo da item - pode deixar fade pesado
		stdlib.domdelete(_domid);

		// destruir div mestre
		if(!anim.fade(_sid, {time: 100, drop: true })){
			// deletar dom da item
			stdlib.domdelete(_sid);
		}

		/* jogar foco na item conveniente */
		jitem_focus_repair(_nid);
		
		// fixar lista de componentes jitem se nao houver nenhum ativo
		cm_cleanup('jitem');

		return true;
	}

	// Destruir item (fechar sem onclose)
	function jitem_destroy(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		if(!_nid) return false;
		if(typeof(jitem_list[_nid])!='object') return false;

		var _sid = jitem_list[_nid].sid;
		var _domid = jitem_list[_nid].domid;

		// destruir slot no jitem_list
		jitem_list[_nid] = false;

		// destruir conteudo da item - pode deixar fade pesado
		stdlib.domdelete(_domid);

		// deletar dom da item
		stdlib.domdelete(_sid);

		// jogar foco na item conveniente
		jitem_focus_repair(_nid);
		
		// fixar lista de componentes jitem se nao houver nenhum ativo
		cm_cleanup('jitem');

		return true;
	}

	// fecha item corrente
	jitem_closeme_interval = 0;
	function jitem_close_me(){
		if(jitem_closeme_interval) window.clearTimeout(jitem_closeme_interval);
		jitem_closeme_interval = 0;
		jitem_closeme_interval = window.setTimeout(function(){ jitem_close_current(); }, 10);
	}
	jitem_closeme = jitem_close_me;

	function jitem_close_current(){
		if(jitem_global.focus_actual) jitem_close(jitem_global.focus_actual);
	}

	/* fechar todas as itens */
	function jitem_close_all(){
		var _c = 0;
		var _nid;
		for(_nid in jitem_list)if(jitem_close(_nid)) _c++;
		return(_c);
	}
	jitem_closeall = jitem_close_all;

	function jitem_exist(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		if(typeof(jitem_list[_nid])!='object') return(0);
		var _sid = jitem_list[_nid].sid;
		if(document.getElementById(_sid)) return(1);
		return(0);
	}
	
	/* coloca item em classe anable e demais em disables */
	function jitem_switch_focus(_nid){
		var _this_nid;
		var _inc_z = false;

		// objter objeto da item que vai ficar com o foco
		var _me = document.getElementById(jitem_list[_nid].sid);
		if(!_me) return;

		/* obter lista de objetos filhos do palco de itens */
		for(_this_nid in jitem_list){

			// meu proprio objeto
			if(_this_nid==_nid) continue;

			// objeto nao existe mais
			if('object'!=typeof(jitem_list[_nid])) continue;

			var _newcn = 'jitem_style_'+jitem_list[_this_nid].style+' jitem_disabled';
			var _dom = document.getElementById(jitem_list[_this_nid].sid);
			if(!_dom) continue;
			 _inc_z = true;
		}

		/* incrementar Z do sistema de itens e jogar item atual por cima*/
		if(_inc_z){
			++jitem_global.z;
			_me.style.zIndex = jitem_global.z;
			jitem_list[_nid].z=jitem_global.z;
		}
		return(true);
	}

	function jitem_setfocus(_xid){
		var _nid = _xid;
		if(typeof(_xid)=='string') _nid = stdlib.importxid(_xid);

		/* ignorar evento quando item estiver com objeto morto */
		if(typeof(jitem_list[_nid])!='object') return false;

		var _sid = jitem_list[_nid].sid;
		var _me = document.getElementById(_sid);
		var _old_focus_nid = jitem_global.focus_actual;
		
		// avalizar se _nid ja possui o foco
		if(_me){
			// colocar css de item ativa na item atual e retirar das outras
			jitem_switch_focus(_nid);
			
			// ordem de foco para retornar ao fechar item atual
			jitem_focus_queue(_nid);

			// evento do usuario: onfocus
			if(_nid != _old_focus_nid && typeof(jitem_list[_nid].onfocus)=='function' && jitem_global._callonfocus){

				// impedir execucao de evento onfocus caso funcao do usuario chame
				// alguma funcao que reinvoque o onfocus fazendo entrar em loop
				jitem_global._callonfocus = false;

				// executar evento onfocus
				jitem_list[_nid].onfocus(_nid);
			}
			jitem_global._callonfocus = true;
		}
		return true;
	}







