/*
	Eventos
	
	onrowclick: ao clicar na linha (qualquer celula)
	oncellclick: ao clicar na celula
	onselclick: ao clicar no selector principal
	onselrowclick: ao clicar no selector da linha
	onheaderclick: ao clicar no cabeçalho

	ordem dos eventos:
		oncellclick
		onrowclick

		onselrowclick
		onrowclick
			
	se oncellclick ou onselrowclick retornar false, isso cancelará a execuçao de onrowclick

*/

	// API para clicar em linha (acionar onclick e selecionar/deselecionar)
	function jtable_row_click(_xid, _row_idx_value){
		// Obter NID da tabela
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);
		
		var _index = jtable_list[_nid].index;
		var _row_id = -1;
		var _k;
		// Procurar na lista ordenada qual o ID da linha que esta com o valor indexado
		for(_k in jtable_list[_nid].list){
			if(jtable_list[_nid].list[_k][_index]==_row_idx_value){
				// achei
				_row_id = _k;
				break;
			}
		}
		// acionar click
		if(_row_id) jtable_onrowclick(_nid, _row_id);
	}

	/* ao clicar na linha */
	function jtable_onrowclick(_nid, _row_id){
		if('object'!=typeof(jtable_list[_nid])) return;

		// caso evento de click linha nao esteja desligada pelo evento de click na celula
		if(jtable_list[_nid].cell_click_return){
			// capturar copia do registro
			var _row_obj = {};
			if(typeof(jtable_list[_nid].list[_row_id])=='object'){
				_row_obj = jtable_list[_nid].list[_row_id];
			}else{
				return false;
			}		
			// invocar evento no click da linha
			var _ret = true;
			if(typeof(jtable_list[_nid].onrowclick)=='function'){
				_ret = jtable_list[_nid].onrowclick(_nid, _row_id, _row_obj);
				if('boolean'!=typeof(_ret)) _ret = true;
			}
			// selecionar (se onrowclick permitir claro!)
			if(_ret && jtable_list[_nid].selmode) jtable_select(_nid, _row_id, _row_obj);

		}
		// destravar click na linha para proxima vez
		jtable_list[_nid].cell_click_return = true;
	}

	/* ao passar o mouse na linha */
	function jtable_onrowmouseover(_nid, _row_id){
		if('object'!=typeof(jtable_list[_nid])) return;
		if(typeof(jtable_list[_nid].onrowmouseover)!='function') return;

		// capturar copia do registro
		var _row_obj = {};
		if(typeof(jtable_list[_nid].list[_row_id])!='object') return;
		// invocar evento de mouse over na linha
		_row_obj = jtable_list[_nid].list[_row_id];
		jtable_list[_nid].onrowmouseover(_nid, _row_id, _row_obj);
	}

	/* ao clicar na linha */
	function jtable_onrowdblclick(_nid, _row_id){
		if('object'!=typeof(jtable_list[_nid])) return;

		// invocar evento no click duplo da linha
		if(typeof(jtable_list[_nid].onrowdblclick)=='function'){
			var _row_obj = {};
			// obter objeto com linha inteira
			if(typeof(jtable_list[_nid].list[_row_id])=='object') _row_obj = jtable_list[_nid].list[_row_id];
			var _r = jtable_list[_nid].onrowdblclick(_nid, _row_id, _row_obj);
		}
	}

	/* ao clicar na celula */
	function jtable_oncellclick(_nid, _row_id, _cel_id){
		if('object'!=typeof(jtable_list[_nid])) return;

		jtable_list[_nid].cell_click_return = true;
		// invocar evento no click da celula
		if(typeof(jtable_list[_nid].oncellclick)=='function'){
			var _row_obj = {};
			var _cel_value = '';
			// obter objeto com linha inteira
			if(typeof(jtable_list[_nid].list[_row_id])=='object'){
				_row_obj = jtable_list[_nid].list[_row_id];
				_cel_value = _row_obj[_cel_id];
			}
			var _r = jtable_list[_nid].oncellclick(_nid, _row_id, _row_obj, _cel_id, _cel_value);
			if(typeof(_r)=='boolean') jtable_list[_nid].cell_click_return = _r;
		}

	}
	function jtable_oncelldblclick(_nid, _row_id, _cel_id){
		if('object'!=typeof(jtable_list[_nid])) return;

		jtable_list[_nid].cell_click_return = true;
		// invocar evento no click da celula
		if(typeof(jtable_list[_nid].oncelldblclick)=='function'){
			var _row_obj = {};
			var _cel_value = '';
			// obter objeto com linha inteira
			if(typeof(jtable_list[_nid].list[_row_id])=='object'){
				_row_obj = jtable_list[_nid].list[_row_id];
				_cel_value = _row_obj[_cel_id];
			}
			var _r = jtable_list[_nid].oncelldblclick(_nid, _row_id, _row_obj, _cel_id, _cel_value);
			if(typeof(_r)=='boolean') jtable_list[_nid].cell_click_return = _r;
		}
	}


	/* ao clicar no seletor da linha (ou marcar a linha) */
	function jtable_onselrowclick(_nid, _row_id){
		if('object'!=typeof(jtable_list[_nid])) return;

		jtable_list[_nid].cell_click_return = true;
		// invocar evento no selector click da linha
		if(typeof(jtable_list[_nid].onselrowclick)=='function'){
			var _row_obj = {};
			// obter objeto com linha inteira
			if(typeof(jtable_list[_nid].list[_row_id])=='object') _row_obj = jtable_list[_nid].list[_row_id];
			var _r = jtable_list[_nid].onselrowclick(_nid, _row_id, _row_obj);
			if(typeof(_r)=='boolean') jtable_list[_nid].cell_click_return = _r;
		}
	}

	/* ao clicar no selector principal */
	function jtable_onselclick(_nid){
		if('object'!=typeof(jtable_list[_nid])) return;
		if(typeof(jtable_list[_nid].onselclick)=='function') jtable_list[_nid].onselclick(_nid);
	}

	/* ao clicar sobre o cabecalho */
	function jtable_onheaderclick(_nid, _col_id){
		if('object'!=typeof(jtable_list[_nid])) return;

		//stdlib.logit("HEADER_CLICK["+_nid+"] Call");

		var _do_order = true;
		if(typeof(jtable_list[_nid].onheaderclick)=='function') _do_order=jtable_list[_nid].onheaderclick(_nid, _col_id);
		if(typeof(_do_order)!='boolean') _do_order = true;
		if(_do_order && jtable_list[_nid].ordenable ){
			// ativar ordenamento nesse coluna
			jtable_list[_nid].ordenable = true;
			// clique em coluna setada como indice de ordenamento, inverter ordem de ascendente para descendente
			if(_col_id==jtable_list[_nid].orderby){
				jtable_list[_nid].asc = !jtable_list[_nid].asc;
			}else{
				// clique em coluna diferente da usada para ordenamento, mudar para ela
				jtable_list[_nid].asc = true;
				jtable_list[_nid].orderby = _col_id;
			}
			// destacar cor da coluna selecionada
			jtable_col_style_sync(_nid);

			// atualizar listagem off-line
			jtable_update(_nid);
		}
	}


/* controle de selecao de linhas --------------------------------------------------------------------------- */


	// obter selecao
	function jtable_getselect(_xid){
		var _ret = {
			count: 0,						// numero de itens
			selmode: 0,						// modo de selecao
			selected: false,
			value:false,					// valor da coluna do indice, quando selmode=1
			selecteds: false,				// objeto com valores, quando selmode=2
			row: false 						// registro completo da linha clicada
		};
		var _nid = _xid;
		if('string'==typeof(_xid)) _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jtable_list[_nid])) return(_ret);
		
		// modo de selecao
		_ret.selmode = jtable_list[_nid].selmode;
		_ret.count = jtable_list[_nid].selcount;
		_ret.index = jtable_list[_nid].index;
		if(_ret.selmode==1){
			if(_ret.count) _ret.selected = jtable_list[_nid].selected;
			_ret.value = _ret.selected;
			_ret.row = jtable_list[_nid].selrow;
		}else{
			_ret.value = _ret.selecteds;
		}
		return(_ret);
	}

	function jtable_select(_nid, _row_idx, _row_obj){
		var _value = false;
		var _index = jtable_list[_nid].index;
		if('undefined'==typeof(_row_obj[_index])){
			return false;
		}
		// coletar valor de referencia da linha
		_value = _row_obj[_index];

		switch(jtable_list[_nid].selmode){
			case 1:
				// selecionar apenas 1 registro
				var _domid = 'jtable_row_'+_nid+'_'+_row_idx;

				// se clicar em registro ja marcado e o delesect desativado, impedir desmarcacao
				if(jtable_list[_nid].selected == _value && !jtable_list[_nid].unselect)
					return;
				//-

				// se clicar em registro ja marcado, desmarcar
				if(jtable_list[_nid].selected == _value){
					// desmarcar
					jtable_list[_nid].selected = false;
					stdlib.css(jtable_list[_nid].selected_domid, 'jtable_row');
					stdlib.css(_domid, '');
					jtable_list[_nid].selcount = 0;
					jtable_list[_nid].selrow = {};

				}else{
					// marcar
					jtable_list[_nid].selected = _value;

					// desmarcar linha anterior
					stdlib.css(jtable_list[_nid].selected_domid, 'jtable_row');
					
					// marcar linha atual
					stdlib.css(_domid, 'jtable_row '+jtable_list[_nid].selected_css);
					jtable_list[_nid].selected_domid = _domid;
					jtable_list[_nid].selcount = 1;
					jtable_list[_nid].selrow = _row_obj;
				}
				if('function'==typeof(jtable_list[_nid].onselect))
					jtable_list[_nid].onselect(_nid, jtable_list[_nid].selected, jtable_list[_nid].selcount, _row_idx, _row_obj);
				//-
				break;
			case 2:
				// selecao multipla
				//stdlib.logit("select multi "+_row_idx);
				break;
		}
		
	}









