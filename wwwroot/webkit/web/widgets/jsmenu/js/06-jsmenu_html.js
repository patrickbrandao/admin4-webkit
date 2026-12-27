// geradores de HTML para partes do menu


	// carrega html das menu
	function jsmenu_load_menu(_nid){
		var html = '';
		var c=0;
		for(var idx in jsmenu_list[_nid].menu){

			// saltar menu invalida
			var icon = '';
			if(!jsmenu_menu_checkup(_nid, idx)) continue;
			
			// pular menu desativado
			if(!jsmenu_list[_nid].menu[idx].enabled) continue;
			
			
			// icone
			var _jst = jsmenu_list[_nid].style;
			var _is_minui = (_jst=='minui' || _jst=='minui-light' || _jst=='minui-dark');
			if(jsmenu_list[_nid].menu[idx].show_icon || jsmenu_list[_nid].show_menu_icons){
				var _use_mask = false;
				if(_is_minui){
					var _ip = stdlib.icon_parse(jsmenu_list[_nid].menu[idx].icon, jsmenu_list[_nid].icon_prefix);
					if(_ip && _ip.fam == 'lu') _use_mask = true;
				}
				icon = ' '+stdlib.icon_class(jsmenu_list[_nid].menu[idx].icon, jsmenu_list[_nid].icon_prefix, _use_mask);
			}
			
			// separador
			var _sep = jsmenu_list[_nid].menu[idx].separator;
			// separador antes
			if(_sep==1||_sep==3) html+=jsmenu_get_separator(_nid);
			
			html+='<div class="jsmenu_item" onmousedown="jsmenu_mousedown('+_nid+', '+"'"+idx+"'"+')" onclick="jsmenu_click('+_nid+', '+"'"+idx+"'"+')">';
			html+='<div class="jsmenu_icon'+icon+'"></div>';
			html+='<div class="jsmenu_label">'+jsmenu_list[_nid].menu[idx].label+'</div>';
			html+='</div>';
		
			// separador depois
			if(_sep==2||_sep==3) html+=jsmenu_get_separator(_nid);

			c++;

		}
		/* preencher DOM nav */
		stdlib.set_html(jsmenu_list[_nid].domid, html);
	}

	function jsmenu_get_separator(_nid){
		return('<div class="jsmenu_separator"></div>');
	}
