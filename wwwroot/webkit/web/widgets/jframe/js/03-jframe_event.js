
// eventos relacionados ao usuario

	jframe_app = {};
	// status do redimensionamento, 0=desligado, 1=em movimento (aguardando mouse up para abandonar)
	jframe_app.move_status = 0;

	// nid do componente que sera redimensionado
	jframe_app.move_nid = 0;
	
	// id do seletor envolvido, 1=primeiro, 2=segundo, ...
	jframe_app.sel_order = 0;

// quando cliar no separador, iniciar movimentacao
	function jframe_start_separator(_nid, _sel_order){
		if(!jframe_list[_nid].resize) return;
		// ativar movimentacao
		jframe_app.move_status = 1;
		jframe_app.move_nid = _nid;
		jframe_app.sel_order = _sel_order;
		var _selec_domid = jframe_list[_nid].separator_id;

		// adicionar css especial no separator durante o resize
		stdlib.addcss(_selec_domid, 'jframe_separator_'+jframe_list[_nid].layout+'_active');

		stdlib_document.selectable(false);
	}



	// controladores do tamanho



// captura do evento mousemove do navegador
	function jframe_mousemove(e) {
		// nada a fazer se nao estiver ativo o resize dos jFRAMEs
		if(!jframe_app.move_status) return;
		var _nid = jframe_app.move_nid;
		if(!jframe_checkup(_nid)) return;

		// obter posicao do mouse
		var _x = stdlib_mouse.getX();
		var _y = stdlib_mouse.getY();
		
		// analisar pelo tipo de layout
		switch(jframe_list[_nid].layout){
			case 'vertical':
				// abortar por ausencias
				var _first 	= jframe_list[_nid].first;
				var _second = jframe_list[_nid].second;
				if(!jframe_frame_checkup(_nid, _first) || !jframe_frame_checkup(_nid, _second)) return;

				// obter nome de domid das 2 primeiras frames
				var _left_domid  = jframe_list[_nid].frames[_first].domid;
				
				// tamanhos minimos
				var _left_min = jframe_list[_nid].frames[_first].min_width;
								
				// obter dados da parte esquerda
				var _left = stdlib.getdommetrics(_left_domid);
				
				var _new_width_left = 0;
				_new_width_left = _x - _left.ax;
				
				// alterar tamanho
				jframe_move(_nid, 1, _new_width_left);	
				break;


			case 'horizontal':
				// abortar por ausencias
				var _first 	= jframe_list[_nid].first;
				var _second = jframe_list[_nid].second;
				if(!jframe_frame_checkup(_nid, _first) || !jframe_frame_checkup(_nid, _second)) return;

				// obter nome de domid das 2 primeiras frames
				var _top_domid  = jframe_list[_nid].frames[_first].domid;
				
				// tamanhos minimos
				var _top_min = jframe_list[_nid].frames[_first].min_height;
								
				// obter dados da parte esquerda
				var _top = stdlib.getdommetrics(_top_domid);
				
				var _new_height_top = 0;
				_new_height_top = _y - _top.ay;
				
				// alterar tamanho
				jframe_move(_nid, 1, _new_height_top);	
				break;



		}



	}

// captura do evento mouseup do navegador
	function jframe_mouseup(e){
		// reativar selecao
		stdlib_document.selectable(true);

		// remover css temporarios
		if(jframe_app.move_status){
			var _nid = jframe_app.move_nid; 
			var _selec_domid = jframe_list[_nid].separator_id;
			stdlib.delcss(_selec_domid, 'jframe_separator_'+jframe_list[_nid].layout+'_active');
		}

		// interromper redimensionamento		
		jframe_app.move_status = 0;
		
	}







