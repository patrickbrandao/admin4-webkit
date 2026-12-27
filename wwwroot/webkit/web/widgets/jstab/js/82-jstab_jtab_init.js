


// ----------------------------------------------------------- JTAB - Aplicativos em tab unica


	function jtab(_tab_id, _tab_config){
		var _install = false;	// flag de criacao da jstab principal
		var _added = false;		// flag de criacao da tab desejada

		// analisar se o dom da tab mestre esta criado
		var _mtab = stdlib.getdom(jtabopt.domid);
		if(!_mtab){
			// nao existe, criar a tab
			var _ctn = document.createElement('div');
			var _style = '';
			_ctn.setAttribute('id', jtabopt.domid);
			_ctn.innerHTML =  '<div id="'+jtabopt.domid_inside+'"></div>';

			_style += 'position: absolute;';
			_style += 'top:'+jtabopt.top+'px;';
			_style += 'right:'+jtabopt.right+'px;';
			_style += 'bottom:'+jtabopt.bottom+'px;';
			_style += 'left:'+jtabopt.left+'px;';
			_style += 'z-index:'+jtabopt.z+'px;';
			_style += 'display:block;';
			_ctn.setAttribute('style', _style);

			var _body = document.getElementsByTagName('body')[0];
			_body.appendChild(_ctn);
			_install = true;
		}

		// analisar se o componente foi criado e existe
		if( (!_install || jtabopt.nid) && 'object'!=typeof(jstab_list[jtabopt.nid])) _install = true;
	
		// instalar
		if(_install){
			var _tabs = {};
			var _c = 0;
			// stdlib.logit('3-start jstab');
			if('object'==typeof(jtabopt.hometab)){
				// stdlib.logit('3-HOME TAB Exist');
				// tab inicial preenchida
				_tabs.hometab = (jtabopt.hometab);
				_c++;
			}
			// else stdlib.logit('3-HOME TAB not found');

			// tab desejada
			if(_tab_id && 'object'==typeof(_tab_config)){
				_tab_config.closeable = true;
				_tabs[_tab_id] = (_tab_config);
				_added = true;
				_c++;
				//stdlib.logit('3-add input TAB');
			}
			// else stdlib.logit('3-EMPTY input TAB');
			
			// Criar tab mestre!
			if(_c)
				jtabopt.nid = jstab(jtabopt.domid_inside, {
					style: jtabopt.style,
					selected: "menu",
					preload: false, 
					width: "100%", 
					height: '100%',
					onclosed: function(n){jtab_closed(n);},
					loadmethod: "static", 
					tabs: _tabs,
				});
			//-
			if(jtabopt.nid) _install = true;
		}

		// adicionar aba caso a tab mestre ja exista
		if(!_added && _tab_id && 'object'==typeof(_tab_config)){
			_tab_config.closeable = true;
			
			// verificar se existe
			if( jstab_tab_exist(jtabopt.nid, _tab_id) ){
				// ja existe
				// jogar no foco
				jstab_focus( jtabopt.nid, _tab_id);
			}else{
				// nao existe, criar:
				jstab_addtab(jtabopt.nid, _tab_id, _tab_config, true);
			}
		}
	}
	
	// analisar se a tab principal esta passiva a ser fechada
	function jtab_closed(_nid){
		//stdlib.logit("Closed called nid="+_nid);
		if('object'==typeof(jstab_list[_nid])){
			var _c = jstab_list[_nid].tabs_count;
			// nenhuma tab, fechar
			if(!_c){
				jtabopt.nid = 0;
				stdlib.domdelete(jtabopt.domid_inside);
				stdlib.domdelete(jtabopt.domid);
			}
		}
	}

	// Fechar uma guia da tab principal
	function jtab_close(_tab_id){
		if( jstab_tab_exist(jtabopt.nid, _tab_id) ) jstab_close(jtabopt.nid, _tab_id);
	}

	// Alterar titulo de uma jtab
	// jtab_name: nome da jtab
	// new_title: novo titulo
	// Retorno: 0=OK, 1=sem jstab, 2=guia nao existe
	function jtab_title(_jtab_name, _new_title){
		// Definir titulo
		if(!stdlib.isundef(_new_title)) jstab_set_label(jtabopt.nid, _jtab_name, _new_title);
		return false;
	}

	function jtab_icon(_jtab_name, _new_icon){
		// Definir icon
		if(!stdlib.isundef(_new_icon)) jstab_set_icon(jtabopt.nid, _jtab_name, _new_icon);
		return false;
	}



























