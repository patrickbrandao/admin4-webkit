

	// construir esquema da udialog
	function udialog_build(_nid){
		var html = '';

		// config icone
		var _icon = '';
		var _is_minui = udialog_is_minui(udialog_list[_nid].style);
		if(udialog_list[_nid].icon!=''){
			if(_is_minui){
				// minui: Lucide vira mascara (cor do tipo); nome inexistente cai no icone do tipo
				var _ip = stdlib.icon_parse(udialog_list[_nid].icon, udialog_list[_nid].icon_prefix);
				_icon = stdlib.icon_class(udialog_list[_nid].icon, udialog_list[_nid].icon_prefix, (_ip && _ip.fam=='lu'), udialog_minui_icon(udialog_list[_nid].type));
			}else{
				_icon = stdlib.icon_class(udialog_list[_nid].icon, udialog_list[_nid].icon_prefix);
			}
		}
		//-

		// config title
		var _title_style = '';
		if(_icon=='')
			_title_style = ' style="left: 0px;"';
		else
			_title_style = ' style="left: 80px;"';
		//-

		// style adicionar
		var _extra_css = '';
		if(udialog_list[_nid].bgcolor!='')
			_extra_css = 'background-color: '+udialog_list[_nid].bgcolor;
		//-
			

		// pelicula
		html += '<div id="udialog_modal" class="udialog_modal_'+udialog_list[_nid].type+'" style="'+_extra_css+'"></div>';
		// inicio box
		html += '<div id="'+udialog_list[_nid].sid+'" class="udialog_box udialog_'+udialog_list[_nid].type+' noselect">';
		
			// inicio conteudo da janela
			html += '<div id="udialog_frame">';

			// inicio inside
			html += '<div id="udialog_inside"'+(_icon==''?' class="noicon"':'')+'>';
			
			// icone
			// (minui: o icone fica dentro de um "chip" colorido, por isso o elemento interno)
			if(_icon!='' && _is_minui) html += '<div id="udialog_icon"><span class="udialog_icon_img '+_icon+'"></span></div>';
			else if(_icon!='') html += '<div id="udialog_icon" class="'+_icon+'"></div>';
			
			// titulo
			html += '<h1 id="udialog_title">';
			html += udialog_list[_nid].title;
			html += '</h1>';

			// texto
			html += '<div id="udialog_text">';
			html += udialog_list[_nid].text;
			html += '</div>';

			// conteudo
			if('object'==typeof(udialog_list[_nid].content) || 'string'==typeof(udialog_list[_nid].content)||'function'==typeof(udialog_list[_nid].content)){
				html += '<div id="udialog_content">';
				html += '</div>';
			}

			// fim inside
			html += '</div>';
	
			// divisor
			html += '<div id="udialog_separator"></div>';
			// espaço para botoes
			html += '<div id="udialog_controls"><div id="udialog_controls_extra"></div><div id="udialog_controls_menu"></div></div>';

			// fim conteudo da janela
			html += '</div>';
		
		// fim box
		html += '</div>';
		
		return(html);
	}


