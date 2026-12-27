


	/* html de loading */
	function jpage_html_loading(){
		return("<div class='jpage_loader sm-load-content'></div>");
	}


	// construir estrutura html da paginacao
	function jpage_build_schema(_nid){
		var _jhtml = '';

		// cabecalho
		//_jhtml+='<nav id="'+jpage_list[_nid].nav_id+'">';
		_jhtml+='<div class="jpage_title" id="'+jpage_list[_nid].title_id+'"></div>';
		_jhtml+='<div class="jpage_pages" id="'+jpage_list[_nid].ul_id+'">';
		_jhtml+='</div>';
		//_jhtml+='</nav>';
		stdlib.set_html(jpage_list[_nid].domid,_jhtml);
	}




