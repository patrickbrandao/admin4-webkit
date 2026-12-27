// funções de startup do frame

// gerenciamento de tarefas

	// função construtora do frame
	function jframe(sid, input_options){

		/* importar objeto: propriedades */
		if('object'!=typeof(input_options)) input_options = {};
		var _jframe = jframe_properties(sid, input_options);
		var _nid = _jframe.nid;

		/* limpar caso atual esteja em uso e exportar como GLOBAL */
		jframe_clean(_nid);
		jframe_list[_nid] = _jframe; _jframe = false;

		/* css do frame - DOM SUPERIOR */
		var stl='jframe jframe_'+jframe_list[_nid].style+' jframe_layout_'+jframe_list[_nid].layout;
		stdlib.css(jframe_list[_nid].domid, stl);

		// definir tamanho do div mestre
		jframe_sync_size(_nid);

		/* sanatizar dados dos frames */
		jframe_sync_frames(_nid);

		/* obter esquema do cenario e preencher HTML do domid */
		jframe_schema(_nid);
	
		/* definir tamanho inicial */
		switch(jframe_list[_nid].layout){
			case 'vertical':
				var _f = jframe_list[_nid].first;
				if(_f!='' && jframe_frame_checkup(_nid, _f)){
					jframe_move(_nid, 1, jframe_list[_nid].frames[_f].width);
				}
				break;

			case 'horizontal':
				var _f = jframe_list[_nid].first;
				if(_f!='' && jframe_frame_checkup(_nid, _f)){
					//stdlib.debug("Startup height: "+jframe_list[_nid].frames[_f].height, true);
					jframe_move(_nid, 1, jframe_list[_nid].frames[_f].height);
				}
				break;

		}
	
		/* fazer boot do conteudo e dos motores dos frames */
		jframe_play(_nid);

		/* efetuar manutenção dos frames abandonados */
		jframe_cleanup();

		return(_nid);
	}
	
	// Obter objeto do componente
	function jframe_component_get(_nid){
		if('object'==typeof(jframe_list[_nid])) return jframe_list[_nid];
		return false;
	}

	function jframe_reply(_nid){
		return false;
	}

	// preencher conteudo dos frames
	function jframe_play(_nid){
		if(!jframe_checkup(_nid)) return(-1);
		for(var _kx in jframe_list[_nid].frames){
			if(!stdlib.getdom(jframe_list[_nid].frames[_kx].domid)) continue;
		
			// preencher sempre com propriedade html
			if(jframe_list[_nid].frames[_kx].html!='')
			stdlib.set_html(jframe_list[_nid].frames[_kx].domid, jframe_list[_nid].frames[_kx].html);
			
			// preencher metodos remotos
			switch(jframe_list[_nid].frames[_kx].loadmethod){
				case 'iframe':
					jframe_list[_nid].frames[_kx].html='<iframe src="'+jframe_list[_nid].frames[_kx].url+'"></iframe>';
					stdlib.set_html(jframe_list[_nid].frames[_kx].domid, jframe_list[_nid].frames[_kx].html);
					break;
				case 'xhr':
					jframe_xhrframe_up(_nid, _kx);
					break;
			}
			
		}
		
		
	}
	

	// mover tamanho das partes baseado em referencias, id do seletor e novo tamanho da parte movimentada
	function jframe_move(_nid, _selid, _new_size){

		// obter variaveis
		var _first 	= jframe_list[_nid].first;
		var _second = jframe_list[_nid].second;

		if(!jframe_frame_checkup(_nid, _first) || !jframe_frame_checkup(_nid, _second)) return;

		switch(jframe_list[_nid].layout){
			case 'vertical':
				var _new_width = _new_size;
				
				// obter nome de domid das 2 primeiras frames
				var _left_domid  = jframe_list[_nid].frames[_first].domid;
				var _right_domid = jframe_list[_nid].frames[_second].domid;
				var _selec_domid = jframe_list[_nid].separator_id;
				var _inside_domid = jframe_list[_nid].inside_id;
				var _separator_size = jframe_list[_nid].separator_size;
	
				// tamanhos minimos
				var _left_min = jframe_list[_nid].frames[_first].min_width;
				var _right_min = jframe_list[_nid].frames[_second].min_width;
											
				// obter dados da parte esquerda
				// o lado direito receberá como parametro .left a largura do lado esquerdo
				var _left = stdlib.getdommetrics(_left_domid);
				var _right = stdlib.getdommetrics(_right_domid);
				var _inside = stdlib.getdommetrics(_inside_domid);
	
				// tamanhos maximos (reservar 40 pixels de seguranca
				var _total_max = stdlib.toint(_inside.width)-40;
	
				// 0 - caso o tamanho esteja em porcentagem, calcular baseado no tamanho do inside
				_new_width = stdlib.get_px_size(_new_width, _inside.width);
				_left_min = stdlib.get_px_size(_left_min, _inside.width);
				_right_min = stdlib.get_px_size(_right_min, _inside.width);
		
				var _new_width_left = _new_width;
				var _new_width_right = 0;
				var _half_separator_size = stdlib.toint(_separator_size / 2);
					
				// 1 - obedecer o tamanho minimo do lado esquerdo
				if(_new_width_left < _left_min){
					_new_width_left = _left_min;
				}
				// 2 - obededer tamanho minimo do lado direito
				_new_width_right = _inside.width - _new_width_left;
				if(_new_width_right < _right_min){
					_new_width_left = _inside.width - _right_min;
				}
				// 3 - obedecer limite maximo
				if(_new_width_left > _total_max) _new_width_left = _total_max;
	
				stdlib.style(_left_domid, {width: _new_width_left-(_half_separator_size)});
				stdlib.style(_selec_domid, {left: _new_width_left-(_half_separator_size)});
				stdlib.style(_right_domid, {left: _new_width_left+_half_separator_size});

				break;

		case 'horizontal':

				// obter nome de domid das 2 primeiras frames
				var _top_domid  = jframe_list[_nid].frames[_first].domid;
				var _bottom_domid = jframe_list[_nid].frames[_second].domid;
				var _selec_domid = jframe_list[_nid].separator_id;
				var _inside_domid = jframe_list[_nid].inside_id;
				var _separator_size = jframe_list[_nid].separator_size;
	
				// tamanhos minimos
				var _top_min = jframe_list[_nid].frames[_first].min_height;
				var _bottom_min = jframe_list[_nid].frames[_second].min_height;
											
				// obter dados da parte esquerda
				// o lado direito receberá como parametro .top a largura do lado esquerdo
				var _top = stdlib.getdommetrics(_top_domid);
				var _bottom = stdlib.getdommetrics(_bottom_domid);
				var _inside = stdlib.getdommetrics(_inside_domid);
	
				// tamanhos maximos (reservar 40 pixels de seguranca
				var _total_max = stdlib.toint(_inside.height)-40;
	
				// 0 - caso o tamanho esteja em porcentagem, calcular baseado no tamanho do inside
				var _inside_height = _inside.height;
				var _new_height = stdlib.toint(stdlib.get_px_size(_new_size, _inside_height));
				
				//var _dh = 'Total inside height: '+_inside_height+"\n";
				//_dh += 'New size: '+_new_size+"/"+_inside_height+" = "+_new_height;
				
				_top_min = stdlib.get_px_size(_top_min, _inside.height);
				_bottom_min = stdlib.get_px_size(_bottom_min, _inside.height);
		
				var _new_height_top = _new_height;
				var _new_height_bottom = 0;
				var _half_separator_size = stdlib.toint(_separator_size / 2);
					
				// 1 - obedecer o tamanho minimo do lado esquerdo
				if(_new_height_top < _top_min){
					_new_height_top = _top_min;
				}
				// 2 - obededer tamanho minimo do lado direito
				_new_height_bottom = _inside.height - _new_height_top;
				if(_new_height_bottom < _bottom_min){
					_new_height_top = _inside.height - _bottom_min;
				}
				// 3 - obedecer limite maximo
				if(_new_height_top > _total_max) _new_height_top = _total_max;
	
				//stdlib.set_html('info', "heith["+_new_height_top+"] topdomid["+_top_domid+"] bottomdomid["+_bottom_domid+"] seldomid["+_selec_domid+"]");
				//stdlib.debug("Set height["+_new_height_top+"] total_max["+_total_max+"]", true);

				var _sizes = {};
				_sizes.top_h   = _new_height_top-(_half_separator_size);
				_sizes.top_sel = _new_height_top-(_half_separator_size);
				_sizes.top_btn = _new_height_top+_half_separator_size;
				_sizes.hei_btn = _total_max - (_inside_height-_half_separator_size);
				
				// converter tudo para inteiros
				for(var  _kx in _sizes) _sizes[_kx] = stdlib.toint(_sizes[_kx]);
				
				//_dh += stdlib.debugobj(_sizes);
				
				stdlib.style(_top_domid, {height: _sizes.top_h });
				stdlib.style(_selec_domid, {top: _sizes.top_sel});
				stdlib.style(_bottom_domid, {top: _sizes.top_btn});
				stdlib.style(_bottom_domid, {height: _sizes.hei_btn });
				
				//_dh += "\n" + " sel domid: "+_selec_domid;
				//stdlib.set_html('info', _dh);

				break;
		}

	}



	// instalar WIDE nos eventos do navegador
	function jframe_install(status){
		var _do = 0;

		// instalar caso status true e nao instalado
		if(status && !jframe_global._installed) _do = 2;

		// desinstalar caso status falso e instalado
		if(!status && jframe_global._installed) _do = 3;

		switch(_do){
			case 2:
				// instalar
				jframe_global._installed=true;
				// capturar movimentos do mouse via stdlib_mouse
				stdlib_mouse.slots_move[5] = jframe_mousemove;
				stdlib_mouse.slots_up[5] = jframe_mouseup;
				break;
			case 3:
				// desinstalar
				jframe_global._installed=false;
				// capturar movimentos do mouse via stdlib_mouse
				stdlib_mouse.slots_move[5] = false;
				stdlib_mouse.slots_up[5] = false;
				break;
		}

	}