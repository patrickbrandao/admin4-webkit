// geradores de HTML para partes do tab

	/* esquema de tags dentro da div que contera o tab e seu conteudo */
	function jstab_schema(_nid){
		var _html;
		if('object'!=typeof(jstab_list[_nid])) return;

		// preencher DOM mestre
		_html  = '<div class="jstab_nav jstab_navpos_'+jstab_list[_nid].position+'" id="'+jstab_list[_nid].nav_id+'"></div>';
		_html += '<div class="jstab_inside jstab_inpos_'+jstab_list[_nid].position+'" id="'+jstab_list[_nid].console_id+'"></div>';

		stdlib.set_html(jstab_list[_nid].domid, _html);
	}

	// carrega html basico de estrutura das guias (apenas guias, nao mexe em conteudo, ver jstab_load_consoles)
	function jstab_load_tabs(_nid){
		if('object'!=typeof(jstab_list[_nid])) return;

		var _html = '';
		var _count=0;
		var _tabtag = 'li';
		//_tabtag = 'a';
		//_tabtag = 'li';
		//_tabtag = 'button';
		for(var _idx in jstab_list[_nid].tabs){

			// saltar tab invalida
			if(!jstab_tab_checkup(_nid, _idx)) continue;

			// Nao exibir tab invisivel
			var _visible = jstab_list[_nid].tabs[_idx].visible;
			var _style = '';
			if(!_visible) _style = 'display: none;';

			// suporte a aba especial, para chamar atencao do usuario a ela
			var _css = jstab_list[_nid].tabs[_idx].special ? 'jstab_special_normal' : 'jstab_normal';

			// detectar primeira e ultima tab
			if(!_count){
				_css+=' jstab_tab_first';
			}else if((_count+1)==jstab_list[_nid].tabs_count){
				_css+=' jstab_tab_last';
			}

			// tab mestre
			_html+='<'+_tabtag+' class="jstab_tab '+_css+'" style="'+_style+'" id="'+jstab_list[_nid].tabs[_idx].tabid+'" onclick="jstab_tab_click('+_nid+', '+"'"+_idx+"'"+');">';

			// icone
			//_html += '<div class="jstab_tabctn">';

			var _icon_html = '';
			if(jstab_list[_nid].tabs[_idx].show_icon || jstab_list[_nid].show_tab_icons>=1)
				_icon_html+='<span id="' + jstab_list[_nid].tabs[_idx].tabicon_id + '" class="jstab_icon '+jstab_icon_class(_nid, jstab_list[_nid].tabs[_idx].icon)+'"></span>';

			if(jstab_list[_nid].style!='yoo') _html += _icon_html;

			// Titulo da guia
			if(jstab_list[_nid].show_tab_icons < 2) {
				_html+='<span class="jstab_label" id="'+jstab_list[_nid].tabs[_idx].tablabel_id+'">';
				if(jstab_list[_nid].style=='yoo') _html += _icon_html;
				_html+= jlang_detect(jstab_list[_nid].tabs[_idx].label);
				_html+= '</span>';
				
			}else if(jstab_list[_nid].style=='yoo'){
				// yoo: o destaque da guia fica no label, somente icones usa um label sem texto
				_html+='<span class="jstab_label jstab_label_icon">'+_icon_html+'</span>';
			}

			// close
			if(jstab_list[_nid].tabs[_idx].closeable)
				_html+='<div class="jstab_close" onmousedown="jstab_close('+_nid+', '+"'"+_idx+"'"+');"></div>';
			//-
			
			_html+='</'+_tabtag+'>';
			_count++;
		}
		/* preencher DOM nav */
		stdlib.set_html(jstab_list[_nid].nav_id, _html);

	}

	// carrega html dos consoles (.html) e ajustar .scrol e associar dom do conteudo
	// a guia associada
	function jstab_load_consoles(_nid){
		var _idx;
		for(_idx in jstab_list[_nid].tabs){
			var _comid = jstab_list[_nid].tabs[_idx].comid;

			// dar append no dom caso ele nao exista
			if(!stdlib.getdom(_comid)){
				var _dom = document.createElement('div');
				var _tabctn_style = '';

				// id
				_dom.setAttribute('id', _comid);

				// parametros e atributos
				if(jstab_list[_nid].tabs[_idx].html) _dom.innerHTML =  jstab_list[_nid].tabs[_idx].html;

				_dom.setAttribute('class', 'jstab_container_hide');

				if(jstab_list[_nid].tabs[_idx].scroll==2){
					_tabctn_style = 'overflow: hidden;';
				}else if(jstab_list[_nid].tabs[_idx].scroll){
					_tabctn_style = 'overflow: auto;';
				}
				// Estilo personalizado
				if(jstab_list[_nid].tabs[_idx].style!='')
					_tabctn_style += jstab_list[_nid].tabs[_idx].style;
				//-

				// Colocar style no container de conteudo da tab
				_dom.setAttribute('style', _tabctn_style);

				// inserir na tag mae
				var _cm = stdlib.getdom(jstab_list[_nid].console_id);
				if(_cm) _cm.appendChild(_dom);
			}
		}
	}


	// Alterar titulo da guia ja construida
	function jstab_set_label(_xid, _tab_id, _new_title){
		// verificar se a tab existe e se a guia existe
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jstab_list[_nid]) || 'object'!=typeof(jstab_list[_nid].tabs[_tab_id])) return false;
		// Ok, encontrado, salvar no objeto e alterar label com jlang
		// - salvar
		jstab_list[_nid].tabs[_tab_id].label = _new_title;
		// - alterar
		stdlib.set_html(jstab_list[_nid].tabs[_tab_id].tablabel_id, jlang_detect(_new_title) );
	}


	// Alterar icone da guia ja construida
	function jstab_set_icon(_xid, _tab_id, _new_icon){
		// verificar se a tab existe e se a guia existe
		var _nid = stdlib.importxid(_xid);
		if('object'!=typeof(jstab_list[_nid]) || 'object'!=typeof(jstab_list[_nid].tabs[_tab_id])) return false;
		// Ok, encontrado, salvar no objeto e alterar icon
		// - salvar
		jstab_list[_nid].tabs[_tab_id].icon = _new_icon;
		// - alterar
		stdlib.css(jstab_list[_nid].tabs[_tab_id].tabicon_id, 'jstab_icon ' + jstab_icon_class(_nid, _new_icon) );
	}


















