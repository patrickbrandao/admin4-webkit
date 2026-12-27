// geradores de HTML para partes do frame


	/* html de loading */
	function jframe_html_loading(_nid){
		var html = "";
		html += "<div class='jframe_loader smui-loader'>";
		html += "</div>";
		return(html);
	}
	
	/* esquema de tags dentro da div que contera o frame e seu conteudo */
	function jframe_schema(_nid){

		// abrir inside
		var html='<div class="jframe_inside" id="'+jframe_list[_nid].inside_id+'">';

		// tipo 'vertical', 2 partes lado a lado com divisor central
		switch(jframe_list[_nid].layout){
		
			case 'vertical':
				// obter nome de domid das 2 primeiras frames
				var _first 	= jframe_list[_nid].first;
				var _second = jframe_list[_nid].second;
				var _left_domid  = jframe_list[_nid].frames[_first].domid;
				var _right_domid = jframe_list[_nid].frames[_second].domid;
				
				html+='<div id="'+_left_domid+'" class="jframe_left">'+jframe_html_loading(_nid)+'</div>';
				html+='<div id="'+jframe_list[_nid].separator_id+'" class="jframe_separator_vertical" onmousedown="jframe_start_separator('+_nid+', 1);"></div>';
				html+='<div id="'+_right_domid+'" class="jframe_right">'+jframe_html_loading(_nid)+'</div>';
				break;

			case 'horizontal':
				// obter nome de domid das 2 primeiras frames
				var _first 	= jframe_list[_nid].first;
				var _second = jframe_list[_nid].second;
				var _top_domid  = jframe_list[_nid].frames[_first].domid;
				var _bottom_domid = jframe_list[_nid].frames[_second].domid;
	
				html+='<div id="'+_top_domid+'" class="jframe_top">'+jframe_html_loading(_nid)+'</div>';
				html+='<div id="'+jframe_list[_nid].separator_id+'" class="jframe_separator_horizontal" onmousedown="jframe_start_separator('+_nid+', 1);"></div>';
				html+='<div id="'+_bottom_domid+'" class="jframe_bottom">'+jframe_html_loading(_nid)+'</div>';
				break;

			default:
				html+="Ops... unknow layout '"+jframe_list[_nid].layout+"'";
		}

		// fechar inside
		html+='</div>';
		
		/* preencher DOM mestre */
		stdlib.set_html(jframe_list[_nid].domid, html);
	}
