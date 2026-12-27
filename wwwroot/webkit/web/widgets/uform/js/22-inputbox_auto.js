// funcoes de autocomplete e selecao para inputbox

	/*
	// analise de evento e tecla digitada no input
	_evid:
		0: onblur,
		1: onchange,
		2: onclick,
		3: ondblclick,
		4: onfocus,
		5: onkeydown,
		6: onkeypress,
		7: onkeyup,
		8: onmousedown,
		9: onmousemove,
		10: onmouseout,
		11: onmouseover,
		12: onmouseup,
		13: onselect

	Retornos
		0 - nao executar autoselect
		1 - executar auto select
		2 - nao executar autoselect e abortar digitacao da chave no input
		3 - executar auto select e abortar digitacao da chave no input

	*/
	function uform_input_autokey(_nid, _evid, _code){
		// stdlib.logit('auto key evid='+_evid+' code='+_code);
		// avalizar tecla
		if(_evid==5){ // onkeydown
			var _dir = -1; // direcao: 1=baixo : -1=cima
			switch(_code){
				// baixo
				case 40:
					_dir = 1;
				// cima
				case 38:
					uform_input_automenu(_nid, _dir);
					return 2;
					break;
			}
		}

		// captura geral de teclas
		if(_evid==7 && _code == 13){ // 7=onkeyup, code=13=ENTER 
			//stdlib.logit("ENTER KEY EV("+_evid+"): "+_code);
			
			// selecionar opcao
			var _list = uform_input_list[_nid].autocomplete.list;
			var _nav = uform_input_list[_nid].autocomplete._nav;
			if('object'==typeof(_list) && 'object'==typeof(_list[_nav])){
				// fechar menu
				uform_input_autoboxshow(_nid, 0);

				// preencher texto
				uform_input_autoclick(_nid, _nav);
				return 2;
			}			
		}
		// desativar menu de navegacao caso o usuario continue digitando outras teclas
		 if(_code !=13 && _code != 38 && _code != 40)
		 	uform_input_list[_nid].autocomplete._nav = false;
		//-
		return 1;
	}

	// navegar no menu
	// dir: 1=baixo : -1=cima
	function uform_input_automenu(_nid, _dir){
		// menu nao esta aberto
		if(!uform_input_list[_nid].autocomplete._open) return;
		var _aid = (uform_input_list[_nid].auto_id);
		var _count = (uform_input_list[_nid].autocomplete._count);
		var _nav = (uform_input_list[_nid].autocomplete._nav);
		var _backup = (uform_input_list[_nid].autocomplete._backup);
		var _list = (uform_input_list[_nid].autocomplete.list);
		
		// menu aberto, navegar	
		if('boolean'==typeof(_nav)){
			// primeira execucao de menu

			// mover para slot zero
			if(_dir < 0){
				// para cima, ir para ultimo elemento
				_nav = _count;
			}else{
				// para baixo, ir para primeiro elemento
				_nav = 0;
			}

			// fazer backup do texto ja digitado
			uform_input_list[_nid].autocomplete._backup = uform_input_get(_nid);
			
			//stdlib.logit(_nid+" MENU START DIR="+_dir+" NAV="+_nav);
		}else{
			var _end = 0;

			// navegacao ja esta acontecendo
			if(_dir>0){
				// decrecer indice - subir
				//stdlib.logit(_nid+" MENU ADD NAV before("+_nav+")");
				_nav++;
			}else{
				// subir indice - descer
				//stdlib.logit(_nid+" MENU SUB NAV before("+_nav+")");
				_nav--;
			}

			// desceu abaixo da primeira opcao ou acima da ultima
			if(_nav < 0) _end = 1;
			if(_nav >= _count) _end = 2;
			if(_end){
				// recuperar backup e interromper navegacao
				_nav = false;
				uform_input_set(_nid, _backup);
				// remover selecao
				//stdlib.logit(_nid+" MENU END("+_end+") DIR="+_dir+" NAV="+_nav+" BACKUP="+_backup);
			//}else{
			//	stdlib.logit(_nid+" MENU MOVE DIR="+_dir+" NAV="+_nav);
			}else{
				// nova posicao assumada, preencher imput com valor
				if('object' == typeof(_list[_nav])){
					stdlib.setvalue(uform_input_list[_nid].control_id,_list[_nav].text);
					//uform_input_set(_nid, _list[_nav].text);
				}
				//-
			}
			
			// aplicar selecao
			
		}
		uform_input_list[_nid].autocomplete._nav = (_nav);
	
		//stdlib.logit(_nid+" MENU DIR="+_dir+" SELECT NAV="+_nav);
		// remover selecao de todos
		for(var _i=0;_i<_count;_i++)
			stdlib.css(_aid+'_'+_i, '');
		//-
		
		// aplicar selecao apenas em item do indice nav
		if('number'==typeof(_nav) && _nav >= 0)
			stdlib.css(_aid+'_'+_nav, 'selected');
		//-			
	}

	// analisar possibilidade de iniciar autocomplete
	function uform_input_autocomplete(_xid){
		var _nid = stdlib.importxid(_xid);
		//stdlib.logit("Called autocomplete xid="+_xid+" nid="+_nid); return;
		if('object'!=typeof(uform_input_list[_nid])) return;	
		if('object'!=typeof(uform_input_list[_nid].autocomplete)) return;

		// obter valor
		var _actual = uform_input_get(_nid);
		// obter valor em processamento
		var _sended = (uform_input_list[_nid].autocomplete.text);

		// abortar caso o menu esteja interagindo
		if(uform_input_list[_nid].autocomplete._open && 'number'==typeof(uform_input_list[_nid].autocomplete._nav)){
			//stdlib.logit("ABORT with nav enabled");
			return;
		}
		
		//stdlib.logit("AUTO("+_nid+") sended["+_sended+"] actual["+_actual+"]");
		
		// texto dirente dentro do input, invocar preenchimento via datasource
		if(_sended!=_actual){
			// 1 - procurar no cache
			if('object'==typeof(uform_input_list[_nid].autocomplete.cache[_actual])){
				var _cached = (uform_input_list[_nid].autocomplete.cache[_actual]);
				uform_input_autofill(_nid, _cached);
				
				// atualizar local
				uform_input_list[_nid].autocomplete.text = _actual;
			}
			else{
			// 2 - invocar motor remoto
				// zerar lista
				uform_input_autoboxload(_nid, true);
				//stdlib.addcss(uform_input_list[_nid].auto_id, 'loading');
				//stdlib.set_html(uform_input_list[_nid].auto_id, 'Loading...');
				uform_input_autoboxshow(_nid, 1);

				// atualizar local
				uform_input_list[_nid].autocomplete.text = _actual;

				// enviar word via tdata
				uform_input_list[_nid].tdata = {
					word: _actual,
					limit: (uform_input_list[_nid].autocomplete.limit)
				};
				// invocar motor
				uform_input_remote_up(_nid);
			}
		}
	}


	// preenche campo de autocomplete com lista
	function uform_input_autofill(_xid, _auto_list){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_input_list[_nid])) return;	
		if('object'!=typeof(uform_input_list[_nid].autocomplete)) return;

		// obter texto do input
		var _actual = uform_input_get(_nid);
		if(_actual==''){
			// nada a fazer quando estiver vazio
			uform_input_autoboxshow(_nid, 0);
			return;
		}

		// limpar lista
		var _ad = document.getElementById(uform_input_list[_nid].auto_id);
		if(!_ad) return;
		_ad.innerHTML='';

		// remover loading
		uform_input_autoboxload(_nid, false);

		// lista interna
		var _list = {};
		var _i = -1;
		var _c = 0;
		var _kx;

		// copiar lista recebida para nova lista interna indexada na ordem numerica iniciando em zero
		for(_kx in _auto_list){
			var _reg = stdlib.objjoin(_auto_list[_kx], {id:0,text:'', icon: ''});
			// registro bugado, sem sugestao
			if(_reg.text=='') continue;
			// catalogar registro oficial
			_list[_c] = _reg;
			_c++;
		}
		// -
		
		// preencher lista no menu de selecao
		if(_c)
			for(_kx in _list){
				var _reg = _list[_kx];
				var _did = uform_input_list[_nid].auto_id+'_'+_kx;

				// criar objeto LINHA TR
				var _div = document.createElement('div');
				_div.setAttribute("id", _did);

				// classe
				// x

				// click na linha
				_div.onclick = (function(_n, _k){ return function(){ uform_input_autoclick(_n, _k); }; })(_nid, _kx);

				// texto - destacar parte
				_div.innerHTML = _reg.text;

				// colocar na lista
				_ad.appendChild(_div);

				if(_kx+1==uform_input_list[_nid].autocomplete.limit) break;
			}
		//-
		// registro numero de registros e zerar menu de navegacao
		uform_input_list[_nid].autocomplete._count = (_c);
		uform_input_list[_nid].autocomplete._nav = false;

		// registrar lista internamente
		uform_input_list[_nid].autocomplete.list = (_list);

		// exibir lista
		uform_input_autoboxshow(_nid, _c);
	}

	// selecionar item da lista interna de autoselecao
	function uform_input_autoclick(_nid, _auto_id){
		// validacao de existencia do componente
		if('object'!=typeof(uform_input_list[_nid])) return;
		if('object'!=typeof(uform_input_list[_nid].autocomplete)) return;
		if('object'!=typeof(uform_input_list[_nid].autocomplete['list'])) return;

		// procurar slot selecionado
		if('object'!=typeof(uform_input_list[_nid].autocomplete.list[_auto_id])) return;

		// destruir motor para impedir preenchimendo caso cliente desista
		// ?

		// obter slot
		var _slot = uform_input_list[_nid].autocomplete.list[_auto_id];

		// evento de autoselecao
		var _fill = true;
		if('function'==typeof(uform_input_list[_nid].onautocomplete)){
			_fill = uform_input_list[_nid].onautocomplete(_nid, _slot.id, _slot.text);
			if('boolean'!=typeof(_fill)) _fill = true;
		}
		if(_fill){
			// preencher imput
			uform_input_set(_nid, _slot.text);

			// executar onchange
			uform_input_event(_nid, 1, false, false);
		}
		// -

		// ocultar caso nao seja lista fixa de opcoes
		uform_input_autoboxshow(_nid, 0);
		
		// setar tempo de anti-reabertura
		uform_input_list[_nid].autocomplete._closetime = stdlib.utime();
		
		//if(uform_input_list[_nid].autocomplete.static) return;
		//stdlib.style(uform_input_list[_nid].auto_id, {display:'none'});	
	}

	// colocar/remover modo loading no box de autocomplete
	function uform_input_autoboxload(_nid, _cmd){
		var _ldg = uform_input_list[_nid].auto_id+'_ldg';
		//_cmd= false;
		if(_cmd){
			stdlib.style(uform_input_list[_nid].auto_id, {display:'block'});
			stdlib.addcss(uform_input_list[_nid].auto_id, 'loading');
			stdlib.set_html(uform_input_list[_nid].auto_id, '<span id="'+_ldg+'">'+jlang('loading')+'</span>');
		}else{
			stdlib.delcss(uform_input_list[_nid].auto_id, 'loading');
			stdlib.domdelete(_ldg);
		}
	}
	
	// exibir/ocultar box de opcoes
	function uform_input_autoboxshow(_nid, _count){
		var _show = false;
		var _tof = typeof(_count);

		// padrao true em caso de menu estatico sempre visivel
		if(uform_input_list[_nid].autocomplete.static) _show = true;


		// boleano: false=forcar ocultar, true=mostrar loading, numero: itens a exibir
		switch(_tof){
			case 'boolean':
				_show = (_count);
				break;
			case 'number':
				if(_count) _show=true;
				break;
			default:
				_count = 0;
		}
		uform_input_list[_nid].autocomplete._open = (_show);
		if(_show)
			stdlib.style(uform_input_list[_nid].auto_id, {display:'block'});
		else
			stdlib.style(uform_input_list[_nid].auto_id, {display:'none'});
		//-

	}


	// usuario teclou ENTER enquanto digitava, analisar se enterfirst esta ativo para autocompletar
	// e fechar a lista de opcoes
	function uform_input_auto_enter(_nid){
		if('object'!=typeof(uform_input_list[_nid])) return;
		if('object'!=typeof(uform_input_list[_nid].autocomplete)) return;
		
		// fechar lista de opcoes
		uform_input_autoboxshow(_nid, 0);
		
		// analisar enterfirst
		if(uform_input_list[_nid].autocomplete.enterfirst)uform_input_autoclick(_nid, 0);

	}










