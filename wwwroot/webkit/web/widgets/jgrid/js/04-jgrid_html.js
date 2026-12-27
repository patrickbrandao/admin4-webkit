// geradores de HTML para partes do grid


	/* html de loading */
	function jgrid_html_loading(){
		return("<div class='jgrid_loader sm-load-content'></div>");
	}

	// construir colunas do grid
	function jgrid_build_schema(_nid){
		var _jhtml = '<div class="jgrid_'+jgrid_list[_nid].style+'" id="'+jgrid_list[_nid].grid_id+'">';

		stdlib.set_html(jgrid_list[_nid].domid,_jhtml);
	}

	/* ativar/desativar gif de loading */
	function jgrid_gloading(_nid, _load_status){
		//stdlib.logit("Put loading");
		if(_load_status){
			// adicionar smui-loader ao selector
			stdlib.css(jgrid_list[_nid].selector_id, 'jgrid_selector smui-loader');
		}else{
			// remover smui-loader ao selector
			stdlib.css(jgrid_list[_nid].selector_id, 'jgrid_selector');
		}
	}

