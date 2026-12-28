// componente para criar lista de checkbox gerenciavel
// construção de checkbox

	// constroi objeto check
	function uform_checklist(sid, input_options){

		// importar objeto: propriedades
		var _checklist = uform_checklist_properties(sid, input_options);
		var _nid = _checklist.nid;

		// limpar caso atual esteja em uso
		uform_checklist_destroy(_nid);

		// caso objeto DOM seja informado, ele precisa existir!
		if(_checklist.domid=='') return(-1);
		if(!stdlib.getdom(_checklist.domid)) return(-2);

		// exportar objeto
		uform_checklist_list[_nid]=_checklist; _checklist = false;

		// construir checkbox
		uform_checklist_build(_nid);
		
		// sincronizar valor com componentes
		uform_checklist_set(_nid, uform_checklist_list[_nid].value);

		// exportar
		uform_checklist_export(_nid);

		return(_nid);
	}
	
	// recarregar checklist
	function uform_checklist_reload(_xid, _obj){
		var _nid = stdlib.importxid(_xid);
		var _sid = '';
		if('object'!=typeof(uform_checklist_list[_nid])) return false;
		if('object'!=typeof(_obj)) return false;
		_sid = (uform_checklist_list[_nid].sid);

		// unir objeto atual com objeto novo
		var _old_obj = (uform_checklist_list[_nid]);
		var _new_obj = (_old_obj);
		// adicionar novas propriedades as anteriores
		for(var _idx in _obj) _new_obj[_idx] = _obj[_idx];

		// importar objeto: propriedades
		var _checklist = uform_checklist_properties(sid, _new_obj);

		// limpar caso atual esteja em uso
		uform_checklist_destroy(_nid);

		// exportar objeto
		uform_checklist_list[_nid]=_checklist; _checklist = false;

		// construir checkbox
		uform_checklist_build(_nid);
		
		// sincronizar valor com componentes
		uform_checklist_set(_nid, uform_checklist_list[_nid].value);

		// exportar
		uform_checklist_export(_nid);

		return(_nid);

	}

	// construir check
	function uform_checklist_build(_nid){
		var html = '';
		var _sid = uform_checklist_list[_nid].sid;
		var _html = '<div class="uform_checklist">';	
		uform_checklist_prepare(_nid);

		// criar estrutura componentes checkbox
		for(var _kx in uform_checklist_list[_nid].menu){
			var _fd = uform_checklist_list[_nid].menu[_kx];
			
			_html += '<div id="'+_fd.clid+'" class="uform_checklist_'+(_fd.parent==''?'noparent':'member')+'">';
			_html += _kx;
			_html += '</div>';
		}
		_html += '</div>';

		// criar componentes html
		stdlib.set_html(uform_checklist_list[_nid].domid, _html);

		// instalar todos so componentes
		for(var _kx in uform_checklist_list[_nid].menu){
			var _fd = uform_checklist_list[_nid].menu[_kx];
			uform_checklist_list[_nid].menu[_kx].cnid = uform_check(_fd.clid, _fd);
		}
		
		// percorrer todos os itens e sincronizar exibicao com valor do mestre
		if(uform_checklist_list[_nid].autohide)
			for(var _kx in uform_checklist_list[_nid].menu)
				uform_checklist_member_change(_nid, uform_checklist_list[_nid].menu[_kx].cnid);
		
	
	}

	// propriedades de um objeto checklist
	function uform_checklist_properties(_sid, _input){
		var obj = {

			// estilo de repasse para os check - me,web,xp,vista
			style: 'me',
			
			// icone padrao para repassar aos checks filhos
			icon: '',
		
			// objeto com checkbox da lista
			// 		chave: nome de identificacao da checkbox (qualquer)
			// 		valor: string para label ou objeto do checkbox
			//
			menu: {},
	
			// valores concatenados separados por virgula para boot via string
			// 
			value: '',

			// objeto com lista de valores para boot via objeto
			// chave: 
			// 
			values: {},
	
			// dom de instalacao
			domid: false,					// domid onde os domids dos checkboxs serao craidos
			setid: false,					// id do objeto INPUT onde o valor será armazenado
		
			// numero de membros
			count: 0,
			autohide: true,					// ocultar automaticamente membros de grupos desmarcados?
			reflect: true,					// refletir marcacoes de filh

			// captura de eventos
			onchange: false,				// alterar o valor de um dos checks
			onformchange: false,			// alterar o valor do check box, invoca change do form mestre
			
			// modo de exportacao
			att: '=',						// caracter divisor entre nome de entidade e seu valor (vmode=1)
			div: ',',						// caracter separador entre entidades


			// modo de exportacao padrao de valores
			//		0=objeto
			//		1=string com identificador e status dos checkboxs marcados
			//		2=objeto com nome dos marcados dos checkboxs marcados
			//		3=string com identificador e statos NAO-MARCADOS
			//		4=objeto com nome dos itens NAO-MARCADOS,
			//		5=string com todos os itens
			//		6=objeto com todos os itens,
			//		7=string com identificador dos checkbox marcados, apenas identificadores
			vmode: 7
		

		};

		// importar propriedades do parametro
		if('object'==typeof(_input)) for(var _kx in _input) obj[_kx]=_input[_kx];

		obj.sid = _sid;
		obj.nid = stdlib.str2number(obj.sid);
		if(!obj.domid) obj.domid = _sid;

		// estilo
		switch(obj.style){
			case 'me': case 'web': case 'vista': case 'xp': case 'toolbar':
				break;
			default:
				obj.style = 'me';	
		}
		// garantir sanidade de objetos internos
		if('object'!=typeof(obj.menu)) obj.menu = {};
		if('object'!=typeof(obj.values)) obj.values = {};
		if('object'==typeof(obj.value)) obj.values = obj.value;

		return(obj);
	}

	// tratar o objeto menu
	function uform_checklist_prepare(_nid){
		var _menu = {};
		var _c = 0;
		var _oldmenu = uform_checklist_list[_nid].menu;
		for(var _kx in _oldmenu){
			var _obj = _oldmenu[_kx];
			if('string'!=typeof(_kx)) continue;
			if('object'!=typeof(_obj)) _obj = {'label': stdlib.trim(_obj)};

			// estilo
			if('undefined'==typeof(_obj.style) || _obj.style == '') _obj.style = uform_checklist_list[_nid].style;

			// identificacao de agrupamento
			if('undefined'==typeof(_obj.group)) _obj.group = '';
			if('undefined'==typeof(_obj.parent)) _obj.parent = '';

			// icone
			if(uform_checklist_list[_nid].icon && ('undefined'==typeof(_obj.icon) || _obj.icon == ''))
				_obj.icon = uform_checklist_list[_nid].icon;
			//-

			// domid de instalacao e identificador do checkbox filho
			_obj.clid = 'chl_'+_nid+ '_' + _kx;
			_obj.cnid = 0;
			if('undefined'==typeof(_obj.domid) || _obj.domid=='') _obj.domid = (_obj.clid);

			// escravizar!
			_obj.checklist = _nid;

			// informar ao checkbox qual o id dele na lista principal
			_obj.checklist_index = _kx;
			
			// numero de filhos
			_obj.ccount = 0;

			// exportar sanatizado
			_menu[_kx] = _obj;
			_c++;
		}
		uform_checklist_list[_nid].count = _c;

		// sincronizar numero de filhos no item mestre
		for(var _kx in _menu)
			if(_menu[_kx].parent) _menu[_menu[_kx].parent].ccount++;
		//-

		// usar menu sanatizado
		uform_checklist_list[_nid].menu = _menu;
	}

	// interpretar valor string e retornar objeto
	// entrada: x=1, y=0, w,
	// saida: {x:1, y:0, w:1}
	function uform_checklist_str2value(_value){
		var _values = {};
		if('string'==typeof(_value)){
			_value = stdlib.trim(_value);
			if(_value!=''){
				var _c = 0;
				// implodir lista
				var _l = stdlib.explode(',', _value);
				for(var _k in _l){
					var _it = stdlib.trim(_l[_k]);
					if(_it=='') continue;
					var _vk = _it; var _vv = 1;
					// analisar se ha divisor entre valor e variavel ou
					// se e apenas a presenca da variavel determinando ativo/desativo
					var _div = '=';
					var _tmp = stdlib.strpos(_vk, _div);
					if(_tmp===false){ _div = ':'; _tmp = stdlib.strpos(_vk, _div); }
					if(_tmp!==false){
						// divisor encontrador, quebrar em duas partes
						_tmp = stdlib.explode(_div, _vk);
						if(stdlib.objcount(_tmp)==2){
							_vk = stdlib.trim(_tmp[0]); _vv = stdlib.trim(_tmp[1]); if(_vv=='') _vv = 0;
						}else{ _vk = stdlib.trim(_tmp[0]); _vv = 0; }
					}
					// problemas apos interpretacao
					if(_vk=='') continue;
					// garantir valor em 0/1
					if(stdlib.test(_vv, '1') || stdlib.test(_vv, 'true') || stdlib.test(_vv, 'yes') || stdlib.test(_vv, 'y') || stdlib.toint(_vv))
						_vv = 1; else _vv = 0;
					//-
					_values[_vk] = _vv;
				}
			}
		}
		return _values;
	}

	// exportar valor
	function uform_checklist_export(_nid){
		// salvar valor em input do usuario
		if(uform_checklist_list[_nid].setid && stdlib.getdom(uform_checklist_list[_nid].setid))
			stdlib.setvalue(uform_checklist_list[_nid].setid,uform_checklist_list[_nid].value);
		//-

	}

	// obter valor exportavel da lista, string separada por virgula
	// type: 0=objeto, 1=string com identificador e status, 2=string com nome dos marcados
	function uform_checklist_get(_xid, _vmode){
		var _nid = stdlib.importxid(_xid);
		if('undefined'==typeof(_vmode)) _vmode = uform_checklist_list[_nid].vmode;
		var _values = {};

		// percorrer itens e encontra filhos, aplicando exibir/ocultar
		for(var _cid in uform_checklist_list[_nid].menu){
			_chk = uform_checklist_list[_nid].menu[_cid];
			_chk_nid = _chk.cnid;
			// obter valor do checkbox
			_values[_cid] = uform_check_list[_chk_nid].status;
		}

		// vmode
		// modo de exportacao padrao de valores
		//		0=objeto
		//		1=string com identificador e status dos checkboxs marcados
		//		2=string com nome dos marcados dos checkboxs marcados
		//		3=string com identificador e statos NAO-MARCADOS
		//		4=string com nome dos itens NAO-MARCADOS
		var _c = 0;
		var _ret;
		switch(_vmode){
			// 6=objeto com todos os itens (igual o zero!)
			default:
			case 0:
				// todos!
				return _values;
				break;
			
			// 2=objeto com nome dos marcados dos checkboxs marcados
			// 4=objeto com nome dos itens NAO-MARCADOS

			case 2:
			case 4:
				_ret = {};
				for(var _x in _values)
					if((_values[_x] && _vmode==2) || (!_values[_x] && _vmode==4))
						_ret[_x] = (_values[_x]);
					//-
				//-
				return _ret;
				break;

			// 1=string com identificador e status dos checkboxs marcados
			// 3=string com identificador e statos NAO-MARCADOS
			// 5=string com todos os itens
			case 1:
			case 3:
			case 5:
			case 7:
				_ret = '';
				for(var _x in _values)
					if(_vmode==5 || (_values[_x] && (_vmode==1 || _vmode==7)) || (!_values[_x] && _vmode==3))
						_ret+=(_c++?uform_checklist_list[_nid].div:'')+_x+(_vmode==7?'':uform_checklist_list[_nid].att+_values[_x]);
					//-
				//-
				return _ret;
				break;
		}
	}

	// definir valores de entrada nos itens da lista:
	// entrada: a=1,b=1,c=0
	// coloca checkbox a em marcado, b em marcado, c em desmarcado, o resto em desmarcado
	function uform_checklist_set(_xid, _value){
		var _nid = stdlib.importxid(_xid);
		var _values = {};

		if('string'==typeof(_value))
			_values = uform_checklist_str2value(_value);
		else
			if('object'==typeof(_value)) _values = _value;
		//-

		// setar na lista
		// percorrer itens e encontra filhos, desmarcando ou marcando (caso esteja em values)
		for(var _cid in uform_checklist_list[_nid].menu){
			var _chk = uform_checklist_list[_nid].menu[_cid];
			var _chk_nid = _chk.cnid;
			var _v = 0;
			if('undefined'!=typeof(_values[_cid])) _v = stdlib.toint(_values[_cid]);
			uform_check_setvalue(_chk_nid, _v, false);
		}
	}

	// funcao que recebe aviso quando um membro da checklist é alterado
	function uform_checklist_member_change(_nid, _member_nid){
		// obter valor do filho
		var _checked = uform_check_list[_member_nid].status;
		//var _parent = uform_check_list[_member_nid].parent;
		//var _clid = uform_check_list[_member_nid].clid;
		//var _csid = uform_check_list[_member_nid].sid;
		var _index = uform_check_list[_member_nid].checklist_index;

		// reflexo - marcar/desmarcar grupo ou filhos baseado no checkbox envolvido
		if(uform_checklist_list[_nid].reflect)
			uform_checklist_reflex(_nid, _index);
		//-

		// executar ocultacao de membros caso haja filhos dependentes
		if(uform_checklist_list[_nid].autohide && uform_checklist_list[_nid].menu[_index].ccount)
			uform_checklist_hsg(_nid, _index);
		//-
	}

	// ocultar todos os membros de um checkbox mestre
	// hsg = hide_show_group
	function uform_checklist_hsg(_nid, _member_name){
		
		// obter identificado do componente checkbox
		// do item de menu
		var _master_nid = uform_checklist_list[_nid].menu[_member_name].cnid;
		//stdlib.logit("HSG master_name=["+_member_name+"] master_nid=["+_master_nid+"]");
		
		// exibir ou ocultar?
		var _show = uform_check_list[_master_nid].status;
		
		// percorrer itens e encontra filhos, aplicando exibir/ocultar
		for(var _cid in uform_checklist_list[_nid].menu){
			_chk = uform_checklist_list[_nid].menu[_cid];
			if(_member_name==_chk.parent){
				// filho encontrado
				stdlib.hideshow(_chk.clid, _show);
			}
		}
		
	}

	// quando um checkbox for marcado/desmarcado,
	// refletir essa acao nos demais checkbox filhos
	// ou sincronizar os irmaos com o pai
	function uform_checklist_reflex(_nid, _index){
	
		// descobrir se o item envolvido 'e o pai ou filho
		var _parent = uform_checklist_list[_nid].menu[_index].parent;
		var _c = 0;
		var _m = 0;

		if(_parent){		
			// contar itens filhos do mesmo pai marcados
			for(var _cid in uform_checklist_list[_nid].menu){
				var _chk_nid = uform_checklist_list[_nid].menu[_cid].cnid;
				var _chk_parent = uform_checklist_list[_nid].menu[_cid].parent;
				if(_parent == _chk_parent){
					_c++;
					if(uform_check_list[_chk_nid].status) _m++;
				}
			}
			//stdlib.logit("CHILD Reflect nid="+_nid+" index="+_index+" parent="+_parent+" simblins="+_c+" markeds="+_m);
	
			// setar no pai
			var _m_nid = uform_checklist_list[_nid].menu[_parent].cnid;
			uform_check_setquiet(_m_nid, _m?1:0);
			//uform_check_setvalue(_m_nid, _m?1:0, false);

		}else{
			//stdlib.logit("MASTER Reflect nid="+_nid+" index="+_index);
			
			// obter valor atual
			var _m_nid = uform_checklist_list[_nid].menu[_index].cnid;
			var _status = uform_check_list[_m_nid].status;
		
			// marcar todos os filhos
			for(var _cid in uform_checklist_list[_nid].menu){
				var _chk_nid = uform_checklist_list[_nid].menu[_cid].cnid;
				var _chk_parent = uform_checklist_list[_nid].menu[_cid].parent;
				if(_index == _chk_parent){
					// setar valor sem disparar eventos subsequentes
					uform_check_setquiet(_chk_nid, _status);
					_status
					_c++;
					if(_status) _m++;
				}
			}
		}
	}

	// manutençao, destruir slots inutilizados
	function uform_checklist_clean(){
		var _e = 0; // contador de componentes ativos
		for(var _nid in uform_checklist_list){
			if('object'!=typeof(uform_checklist_list[_nid])) continue;
			// componente com domid inexistente
			if(!stdlib.getdom(uform_checklist_list[_nid].domid)){
				uform_checklist_list[_nid] = false;
				continue;
			}
			_e++;
		}
		// nenhum componente valido na lista, reseta-la
		if(!_e) uform_checklist_list = {};
	}

	// destruir input
	function uform_checklist_destroy(_xid){
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(uform_checklist_list[_nid])){ uform_checklist_clean(); return false; }
		if(stdlib.getdom(uform_checklist_list[_nid].domid)){
			// destruir
			stdlib.domdelete(uform_checklist_list[_nid].control_id);
			stdlib.set_html(uform_checklist_list[_nid].domid, '');
		}
		uform_checklist_list[_nid] = false;
		uform_checklist_clean();
		return true;
	}

